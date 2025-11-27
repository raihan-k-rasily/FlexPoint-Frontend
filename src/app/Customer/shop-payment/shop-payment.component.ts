import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-shop-payment',
  templateUrl: './shop-payment.component.html',
  styleUrls: ['./shop-payment.component.scss']
})
export class ShopPaymentComponent {
  public ShopPayDataArray: any[] = [];
  // public FrameBooking_ID: any ;
  Login_ID: any;
  FlexMaking_ID: any;


  FramePaymentFormGroup = this.fb.group({
    Login_ID: [localStorage.getItem("Login_ID")]
  });
  constructor(private fb: FormBuilder, private router: Router, private dbservice: DbserviceService, route: ActivatedRoute) {
    route.paramMap.subscribe((params: ParamMap) => {
      this.FlexMaking_ID = params.get('id');

      // console.log(this.FrameBooking_ID)

    });
    this.Login_ID = localStorage.getItem("Login_ID");
    console.log("Login_ID", this.Login_ID);


  }


  ngOnInit(): void {
    // this.dbservice.FlexFrameVerification().then((data: any) => {
    //   this.FlexFrameDataArray = data;
    //   console.log(data);
    const Login_ID = localStorage.getItem('Login_ID');
    const FlexMaking_ID = this.FlexMaking_ID;
    console.log(FlexMaking_ID);
    this.dbservice.getShopPay({ FlexMaking_ID }).then((data: any) => {
      this.ShopPayDataArray = data;
      console.log(this.ShopPayDataArray)
    });
  }
  OnSubmit() {
    const Login_ID = this.Login_ID;
    console.log(this.FramePaymentFormGroup.value);
    this.dbservice.ShopPayment({ Login_ID, FlexMaking_ID: this.FlexMaking_ID }).then((confirmation: any) => {
      if (confirmation.message == "Success") {
        alert('Payment Successfully Finished');
        this.router.navigate(['customermaster/shoplisting']);
      } else {
        alert('Data do not insert, please check');
      }
    });
  }
}