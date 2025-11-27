import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-customer-profile',
  templateUrl: './customer-profile.component.html',
  styleUrls: ['./customer-profile.component.scss']
})
export class CustomerProfileComponent {
  public LocationDataArray: any[] = [];
  public DistrictDataArray: any[] = [];
  public CustomerDataArray: any[] = [];
  savestatus = false;
  CustomerRegistrationFormGroup!: FormGroup;
  Login_ID = localStorage.getItem('Login_ID');
  
  constructor(private fb: FormBuilder, private router: Router, private dbservice: DbserviceService) {}
  
  ngOnInit(): void {
    // Load Districts
    this.dbservice.DistrictView().then((data: any) => {
      this.DistrictDataArray = data;
      console.log('Districts Loaded:', data);
    });
  
    // Initialize Form
    this.CustomerRegistrationFormGroup = this.fb.group({
      Login_ID: [this.Login_ID], 
      Customer_Name: [''],
      slt_DistrictID: [''],
      slt_LocationID: [''],
      txt_PinCode: [''],
      txt_Email: [''],
      txt_PhoneNo: [''],
      txt_Username: [''],
      txt_Password: [''],
    });
  
    // Load Customer Data
    this.dbservice.getCustomer({ Login_ID: this.Login_ID }).then((data: any) => {
      if (data.length > 0) {
        this.CustomerDataArray = data;
        console.log('Customer Data Loaded:', data);
  
        this.CustomerRegistrationFormGroup.patchValue({
          Login_ID: data[0].Login_ID,
          Customer_Name: data[0].Customer_Name,
          slt_DistrictID: data[0].District_ID,
          slt_LocationID: data[0].Location_ID,
          txt_PinCode: data[0].Customer_PinCode,
          txt_Email: data[0].Customer_Email,
          txt_PhoneNo: data[0].Customer_PhNo,
          txt_Username: data[0].Username,
          txt_Password: data[0].Password
        });
  
        // Load Locations based on the saved district
        this.getLocation(data[0].District_ID);
      }
    });
  }
  
  // Fetch Locations Based on Selected District
  getLocation(districtID?: string) {
    const selectedDistrictID = districtID || this.CustomerRegistrationFormGroup.value.slt_DistrictID;
    
    if (selectedDistrictID) {
      console.log('Selected District ID:', selectedDistrictID);
      this.dbservice.getLocation({ slt_DistrictID: selectedDistrictID }).then((data: any) => {
        this.LocationDataArray = data;
        console.log('Locations Loaded:', this.LocationDataArray);
  
        // If there's a saved location ID, ensure it's selected in the dropdown
        if (districtID) {
          this.CustomerRegistrationFormGroup.patchValue({
            slt_LocationID: this.CustomerDataArray[0].Location_ID
          });
        }
      });
    } else {
      this.LocationDataArray = [];
    }
  }
  

  // OnSubmit() {
  //   this.savestatus = true;
  //   if (this.CustomerRegistrationFormGroup.invalid) {
  //     alert('Please fill all required fields correctly.');
  //     return;
  //   }

  //   console.log('Submitting Form Data:', this.CustomerRegistrationFormGroup.value);

  //   this.dbservice.RegistrationCustomer(this.CustomerRegistrationFormGroup.value).then((confirmation: any) => {
  //     if (confirmation.message === 'Success') {
  //       alert('Registered Successfully');
  //       this.router.navigate(['guestmaster/guesthome']);
  //     } else {
  //       alert('Data could not be inserted. Please check your input.');
  //     }
  //   });
  // }
}