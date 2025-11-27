import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-registration-flex-shop-owner',
  templateUrl: './registration-flex-shop-owner.component.html',
  styleUrls: ['./registration-flex-shop-owner.component.scss']
})
export class RegistrationFlexShopOWnerComponent {  
  public LocationDataArray: any[] = [];
  public DistrictDataArray: any[] = [];
  selectedFiles1?: FileList;
  selectedFiles2?: FileList;
  currentFile1?: any;
  currentFile2?: any;
  message = '';
  fileInfos?: Observable<any>

  RegistrationFlexShopOwnerFormGroup!: FormGroup

  constructor(private fb: FormBuilder, private router: Router, private dbservice: DbserviceService) { }

  ngOnInit(): void {
    this.dbservice.DistrictView().then((data: any) => {
      this.DistrictDataArray = data;
      console.log(data);
    });
    this.RegistrationFlexShopOwnerFormGroup = this.fb.group({
      file_Logo: ['', Validators.required], // Ensure logo is uploaded
      txt_ShopName: ['', Validators.required], // Shop name should be mandatory
      slt_DistrictID: ['', Validators.required], // District selection required
      slt_LocationID: ['', Validators.required], // Location selection required
      file_LicenseImage: ['', Validators.required], // Ensure license image is uploaded
      txt_LicenseNumber: ['', [Validators.required, Validators.pattern('^[A-Za-z0-9]+$')]], // License number should contain only letters and numbers
      txt_Email: ['', [Validators.required, Validators.email]], // Email validation
      txt_Phno: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]], // Phone number should be exactly 10 digits
      txt_Username: ['', Validators.required], // Username required
      txt_Password: ['', [Validators.required, Validators.minLength(6)]], // Password should be at least 6 characters
      txt_Description: ['', Validators.required] // Description should not be empty
    });
    
  }
  getLocation() {
    const slt_DistrictID = this.RegistrationFlexShopOwnerFormGroup.value.slt_DistrictID;
    console.log(slt_DistrictID)
    this.dbservice.getLocation({ slt_DistrictID }).then((data: any) => {
      this.LocationDataArray = data;
      console.log(this.LocationDataArray)
    });
  }
  selectFile1(event: any): void {
    this.selectedFiles1 = event.target.files;
  }
  selectFile2(event: any): void {
    this.selectedFiles2 = event.target.files;
  }
  OnSubmit() {
    if (this.RegistrationFlexShopOwnerFormGroup.invalid) {
      alert('Please fill all required fields correctly.');
      return;
    }
  
    if (!this.selectedFiles1 || !this.selectedFiles2) {
      alert('Please select both files.');
      return;
    }
  
    const file1 = this.selectedFiles1.item(0);
    const file2 = this.selectedFiles2.item(0);
  
    if (!file1 || !file2) {
      alert('Invalid file selection.');
      return;
    }
  
    this.currentFile1 = file1;
    this.currentFile2 = file2;
  
    // Upload files
    this.dbservice.upload(this.currentFile1).subscribe(() => {
      this.dbservice.upload(this.currentFile2).subscribe(() => {
        // Patch form values after upload
        this.RegistrationFlexShopOwnerFormGroup.patchValue({
          file_Logo: this.currentFile1.name,
          file_LicenseImage: this.currentFile2.name
        });
  
        console.log(this.RegistrationFlexShopOwnerFormGroup.value);
  
        // Submit data
        this.dbservice.RegistrationFlexShopOwner(this.RegistrationFlexShopOwnerFormGroup.value)
          .then((confirmation: any) => {
            if (confirmation.message === "Success") {
              alert('Registered Successfully');
              this.router.navigate(['guestmaster/guesthome']);
            } else {
              alert('Data not inserted, please check');
            }
          });
      });
    });
  }
}  