import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-frame-payment',
  templateUrl: './frame-payment.component.html',
  styleUrls: ['./frame-payment.component.scss']
})
export class FramePaymentComponent {
public FramePayDataArray: any[] = [];
// public FrameBooking_ID: any ;
Login_ID: any;
FrameBooking_ID: any;


FramePaymentFormGroup = this.fb.group({
  Login_ID: [localStorage.getItem("Login_ID")]
});
  constructor(private fb: FormBuilder, private router: Router  , private dbservice: DbserviceService, route:ActivatedRoute) { 
    route.paramMap.subscribe((params:ParamMap)=>{
      this.FrameBooking_ID = params.get('id');
      
    // console.log(this.FrameBooking_ID)

    });
    this.Login_ID = localStorage.getItem("Login_ID");
    console.log("Login_ID",this.Login_ID);

     
    }
  

  ngOnInit(): void {
    // this.dbservice.FlexFrameVerification().then((data: any) => {
    //   this.FlexFrameDataArray = data;
    //   console.log(data);
    const Login_ID = localStorage.getItem('Login_ID');
    const FrameBooking_ID = this.FrameBooking_ID;
    console.log(FrameBooking_ID);
    this.dbservice.getFramePay({ FrameBooking_ID }).then((data: any) => {
      this.FramePayDataArray = data;
      console.log(this.FramePayDataArray)
    });
  }
  Onsubmit() {
    const Login_ID=this.Login_ID;
    console.log(this.FramePaymentFormGroup.value);
    this.dbservice.FramePayment({Login_ID,FrameBooking_ID:this.FrameBooking_ID}).then((confirmation: any) => {
    if (confirmation.message == "Success") {
    alert('Payment Successfully Finished');
    this.router.navigate(['customermaster/framelisting']);
    } else {
    alert('Data do not insert, please check');
    }  
    });
  }
}