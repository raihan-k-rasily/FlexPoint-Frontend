import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-flex-frame-registration',
  templateUrl: './flex-frame-registration.component.html',
  styleUrls: ['./flex-frame-registration.component.scss']
})
export class FlexFrameRegistrationComponent {
  public LocationDataArray: any[] = [];
  public DistrictDataArray: any[] = [];
  selectedFiles?: FileList;
  selectedFiles1?: FileList;
  currentFile?: any;
  currentFile1?: any;
  message = '';
  fileInfos?: Observable<any>

  FlexFrameRegistrationFormGroup!: FormGroup

  constructor(private fb: FormBuilder, private router: Router, private dbservice: DbserviceService) { }

  ngOnInit(): void {
    this.dbservice.DistrictView().then((data: any) => {
      this.DistrictDataArray = data;
      console.log(data);
    });
    this.FlexFrameRegistrationFormGroup = this.fb.group({
      Login_ID:localStorage.getItem('Login_ID'),
      file_FrameImage: [''],
      file_LicenseImage: [''],
      slt_DistrictID:[''],
      slt_LocationID: [''],
      txt_Route: [''],
      txt_Size: [''],
      description:[''],
      rentamount:['']
    })
  }
  getLocation() {
    const slt_DistrictID = this.FlexFrameRegistrationFormGroup.value.slt_DistrictID;
    console.log(slt_DistrictID)
    this.dbservice.getLocation({ slt_DistrictID }).then((data: any) => {
      this.LocationDataArray = data;
      console.log(this.LocationDataArray)
    });
  }
  selectFile1(event: any): void {
    this.selectedFiles = event.target.files;
  }
  selectFile2(event: any): void {
    this.selectedFiles1 = event.target.files;
  }
  OnSubmit() {
    if (!this.selectedFiles || !this.selectedFiles1) {
      alert("Please select both images before submitting.");
      return;
    }
  
    const file: File | null = this.selectedFiles.item(0);
    const file1: File | null = this.selectedFiles1.item(0);
  
    if (!file || !file1) {
      alert("Invalid file selection.");
      return;
    }
  
    this.currentFile = file;
    this.currentFile1 = file1;
  
    // Validate form fields before proceeding
    if (this.FlexFrameRegistrationFormGroup.invalid) {
      alert("Please fill all required fields.");
      return;
    }
  
    // Upload files
    this.dbservice.upload(this.currentFile).subscribe((event: any) => {
      if (event?.body?.message) {
        this.message = event.body.message;
      } else {
        console.warn("Upload response does not contain a message.");
      }
    });
  
    this.dbservice.upload(this.currentFile1).subscribe((event: any) => {
      if (event?.body?.message) {
        this.message = event.body.message;
      } else {
        console.warn("Upload response does not contain a message.");
      }
    });
  
    // Assign file names
    this.FlexFrameRegistrationFormGroup.value.File_FlexImage = this.currentFile.name;
    this.FlexFrameRegistrationFormGroup.value.File_LisenceImage = this.currentFile1.name;
  
    console.log(this.FlexFrameRegistrationFormGroup.value);
  
    this.dbservice.FlexFrameRegistration(this.FlexFrameRegistrationFormGroup.value)
      .then((confirmation: any) => {
        if (confirmation?.message === "Success") {
          alert("Registered Successfully");
          this.router.navigate(["flexframeownermaster/flexframeownerhome"]);
        } else {
          alert("Data insertion failed, please check.");
        }
      })
      .catch((error) => {
        console.error("Registration Error:", error);
        alert("An error occurred during registration.");
      });
  }
  
}