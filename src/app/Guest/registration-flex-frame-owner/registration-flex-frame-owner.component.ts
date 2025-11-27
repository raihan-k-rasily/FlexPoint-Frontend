import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-registration-flex-frame-owner',
  templateUrl: './registration-flex-frame-owner.component.html',
  styleUrls: ['./registration-flex-frame-owner.component.scss']
})
export class RegistrationFlexFrameOwnerComponent {
  public LocationDataArray1: any[] = [];
  public LocationDataArray2: any[] = [];
  public DistrictDataArray: any[] = [];
  selectedFiles?: FileList;
  selectedFiles1?: FileList;
  currentFile?: any;
  currentFile1?: any;
  message = '';
  fileInfos?: Observable<any>

  RegistrationFlexFrameOwnerFormGroup!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private dbservice: DbserviceService) { }

  ngOnInit(): void {
    this.dbservice.DistrictView().then((data: any) => {
      this.DistrictDataArray = data;
      console.log(data);
    });

    this.RegistrationFlexFrameOwnerFormGroup = this.fb.group({
      ownername: ['', Validators.required],
      slt_DistrictID1: ['', Validators.required],
      slt_LocationID1: ['', Validators.required],
      Email: ['', [Validators.required, Validators.email]],
      Contact_No: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      txt_Username: ['', Validators.required],
      txt_Password: ['', [Validators.required, Validators.minLength(6)]],
      File_FlexImage: ['', Validators.required],
      File_LicenseImage: ['', Validators.required],
      slt_DistrictID2: ['', Validators.required],
      slt_LocationID2: ['', Validators.required],
      txt_Route: ['', Validators.required],
      txt_Size: ['', Validators.required],
      description: ['', Validators.required],
      rentamount: ['', [Validators.required, Validators.pattern('^[0-9]+$')]]
    });
  }

  getLocation1() {
    const slt_DistrictID = this.RegistrationFlexFrameOwnerFormGroup.value.slt_DistrictID1;
    this.dbservice.getLocation({ slt_DistrictID }).then((data: any) => {
      this.LocationDataArray1 = data;
    });
  }

  getLocation2() {
    const slt_DistrictID = this.RegistrationFlexFrameOwnerFormGroup.value.slt_DistrictID2;
    this.dbservice.getLocation({ slt_DistrictID }).then((data: any) => {
      this.LocationDataArray2 = data;
    });
  }

  selectFile1(event: any): void {
    this.selectedFiles = event.target.files;
  }

  selectFile2(event: any): void {
    this.selectedFiles1 = event.target.files;
  }

  OnSubmit() {
    if (this.RegistrationFlexFrameOwnerFormGroup.invalid) {
      alert('Please fill all required fields correctly');
      return;
    }

    if (this.selectedFiles && this.selectedFiles1) {
      const file: File | null = this.selectedFiles.item(0);
      const file1: File | null = this.selectedFiles1.item(0);

      if (file && file1) {
        this.currentFile = file;
        this.currentFile1 = file1;

        this.dbservice.upload(this.currentFile).subscribe(
          (event: any) => {
            this.message = event.body.message;
          }
        );

        this.dbservice.upload(this.currentFile1).subscribe(
          (event: any) => {
            this.message = event.body.message;
          }
        );
      }

      this.RegistrationFlexFrameOwnerFormGroup.patchValue({
        File_FlexImage: this.currentFile.name,
        File_LicenseImage: this.currentFile1.name
      });

      console.log(this.RegistrationFlexFrameOwnerFormGroup.value);
      this.dbservice.RegistrationFlexFrameOwner(this.RegistrationFlexFrameOwnerFormGroup.value).then((confirmation: any) => {
        if (confirmation.message == "Success") {
          alert('Registered Successfully');
          this.router.navigate(['guestmaster/guesthome']);
        } else {
          alert('Data not inserted, please check');
        }
      });
    }
  }
}
