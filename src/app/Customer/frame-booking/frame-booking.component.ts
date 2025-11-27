import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-frame-booking',
  templateUrl: './frame-booking.component.html',
  styleUrls: ['./frame-booking.component.scss']
})
export class FrameBookingComponent {
  
  public FlexFrame_ID: any;
  private ratePerMonth: number = 0; // Default until fetched from DB

public currentDate = new Date().toISOString().split('T')[0];

  
  FrameBookingFormGroup: FormGroup = this.fb.group({
    Login_ID: [localStorage.getItem('Login_ID')],
    date_StartDate: [''],
    date_EndDate: [''],
    txt_Months: [''],
    txt_Amount: [''],
    txt_FrameRemark: [''],
    FlexFrame_ID: ['']
  });

  constructor(
    private fb: FormBuilder, 
    private router: Router,  
    private dbservice: DbserviceService, 
    private route: ActivatedRoute
  ) { 
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.FlexFrame_ID = params.get('id'); 
      console.log("FlexFrame_ID from route:", this.FlexFrame_ID);

      if (this.FlexFrame_ID) {
        this.FrameBookingFormGroup.patchValue({ FlexFrame_ID: this.FlexFrame_ID });
        this.getRentPerMonth(this.FlexFrame_ID);
      } else {
        console.error("FlexFrame_ID is missing from route!");
      }
    });

    // ✅ Trigger calculation when either date changes
    this.FrameBookingFormGroup.get('date_StartDate')?.valueChanges.subscribe(() => {
      this.calculateMonthsAndAmount();
    });

    this.FrameBookingFormGroup.get('date_EndDate')?.valueChanges.subscribe(() => {
      this.calculateMonthsAndAmount();
    });
  }

  // Fetch RentPerMonth from the database
  getRentPerMonth(FlexFrame_ID: string) {
    console.log("Fetching rent for FlexFrame_ID:", FlexFrame_ID);
  
    this.dbservice.getFrameRentPerMonth({ FlexFrame_ID }).then((RentPerMonth: any) => {
      console.log("API Response RentPerMonth:", RentPerMonth);
  
      if (Array.isArray(RentPerMonth) && RentPerMonth.length > 0) { 
        this.ratePerMonth = RentPerMonth[0].RentPerMonth;  // ✅ Extract value
        console.log("RentPerMonth fetched successfully:", this.ratePerMonth);
    
        // Run calculation after fetching rent
        setTimeout(() => this.calculateMonthsAndAmount(), 100);
      } else {
        console.warn("RentPerMonth is missing or null.");
        this.ratePerMonth = 0;
      }
    }).catch(error => {
      console.error("Error fetching RentPerMonth:", error);
      this.ratePerMonth = 0;
    });
  }      

  // ✅ Fixed calculation function with better debugging
  calculateMonthsAndAmount() {
    console.log("calculateMonthsAndAmount() triggered");
  
    const startDate = this.FrameBookingFormGroup.get('date_StartDate')?.value;
    const endDate = this.FrameBookingFormGroup.get('date_EndDate')?.value;
  
    console.log("Start Date:", startDate, "End Date:", endDate, "Current ratePerMonth:", this.ratePerMonth);
  
    if (startDate && endDate && this.ratePerMonth > 0) {
      const start = new Date(startDate);
      const end = new Date(endDate);
  
      if (end >= start) {
        let months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  
        // ✅ Fix: Only count extra month if a full month has passed
        if (end.getDate() >= start.getDate()) {
          months += 1;
        }
  
        if (months < 1) months = 1; // Ensure minimum 1 month
  
        const amount = months * this.ratePerMonth;
  
        console.log("Calculated Months:", months, "Amount:", amount); // Debugging
  
        // ✅ Update form values
        this.FrameBookingFormGroup.patchValue({
          txt_Months: months,
          txt_Amount: amount
        });
      } else {
        console.warn("End date is before start date! Resetting values.");
        this.FrameBookingFormGroup.patchValue({
          txt_Months: '',
          txt_Amount: ''
        });
      }
    }
  }  

  OnSubmit() {
    console.log("Submitting Form Data:", this.FrameBookingFormGroup.value);

    if (!this.FrameBookingFormGroup.value.FlexFrame_ID) {
      alert("Error: FlexFrame_ID is missing.");
      return;
    }

    this.dbservice.FrameBooking(this.FrameBookingFormGroup.value).then((confirmation: any) => {
      if (confirmation.message == "Success") {
        alert('Registered Successfully');
        this.router.navigate(['customermaster/framelisting']);
      } else {
        alert('Data do not insert, please check');
      }
    }).catch(error => {
      console.error("Error during submission:", error);
      alert("Submission failed, check the console.");
    });
  }
}
