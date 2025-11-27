import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-location-registration',
  templateUrl: './location-registration.component.html',
  styleUrls: ['./location-registration.component.scss']
})
export class LocationRegistrationComponent implements OnInit {
  
  public DistrictDataArray: any[] = [];
  LocationRegistrationFormGroup: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private dbservice: DbserviceService
  ) {
    // ✅ Initialize form with required validators
    this.LocationRegistrationFormGroup = this.fb.group({
      txt_LocationName: ['', Validators.required],
      slt_DistrictID: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.dbservice.DistrictView().then((data: any) => {
      this.DistrictDataArray = data;
      console.log(data);
    });
  }

  OnSubmit() {
    if (this.LocationRegistrationFormGroup.invalid) {
      alert('Please fill in all required fields');
      return;
    }

    console.log(this.LocationRegistrationFormGroup.value);
    
    this.dbservice.LocationRegistration(this.LocationRegistrationFormGroup.value).then((confirmation: any) => {
      if (confirmation.message === "Success") {
        alert('Registered Successfully');
        this.router.navigate(['adminmaster/locationview']);
      } else {
        alert('Data not inserted, please check');
      }
    });
  }
}
