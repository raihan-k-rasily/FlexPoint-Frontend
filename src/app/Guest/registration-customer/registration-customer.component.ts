import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-registration-customer',
  templateUrl: './registration-customer.component.html',
  styleUrls: ['./registration-customer.component.scss']
})
export class RegistrationCustomerComponent {
  public LocationDataArray: any[] = [];
  public DistrictDataArray: any[] = [];
  savestatus = false;
  CustomerRegistrationFormGroup!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private dbservice: DbserviceService) {}

  ngOnInit(): void {
    this.dbservice.DistrictView().then((data: any) => {
      this.DistrictDataArray = data;
      console.log('Districts Loaded:', data);
    });

    this.CustomerRegistrationFormGroup = this.fb.group({
      txt_CustomerName:['',[Validators.required, Validators.pattern(/^[A-Z][a-zA-Z\s]*$/)]],
      slt_DistrictID: ['', Validators.required],
      slt_LocationID: ['', Validators.required],
      txt_PinCode: ['', [
        Validators.required,
        Validators.pattern(/^\d{6}$/)
      ]],
      
      email: ['', [Validators.required, Validators.email]],

      txt_PhoneNo: ['', [
        Validators.required,
        Validators.pattern(/^\d{10}$/)
      ]],
      
      txt_Username: ['', Validators.required],
      txt_Password: [
        '',
        [Validators.required, Validators.minLength(6), Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/)]
      ]
    });
  }




  getLocation() {
    const districtID = this.CustomerRegistrationFormGroup.value.slt_DistrictID;
    if (districtID) {
      console.log('Selected District ID:', districtID);
      this.dbservice.getLocation({ slt_DistrictID: districtID }).then((data: any) => {
        this.LocationDataArray = data;
        console.log('Locations Loaded:', this.LocationDataArray);
      });
    } else {
      this.LocationDataArray = [];
    }
  }

  OnSubmit() {
    this.savestatus = true;
    if (this.CustomerRegistrationFormGroup.invalid) {
      alert('Please fill all required fields correctly.');
      return;
    }

    console.log('Submitting Form Data:', this.CustomerRegistrationFormGroup.value);

    this.dbservice.RegistrationCustomer(this.CustomerRegistrationFormGroup.value).then((confirmation: any) => {
      if (confirmation.message === 'Success') {
        alert('Registered Successfully');
        this.router.navigate(['guestmaster/guesthome']);
      } else {
        alert('Data could not be inserted. Please check your input.');
      }
    });
  }
}