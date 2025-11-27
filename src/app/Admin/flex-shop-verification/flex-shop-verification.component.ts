import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-flex-shop-verification',
  templateUrl: './flex-shop-verification.component.html',
  styleUrls: ['./flex-shop-verification.component.scss']
})
export class FlexShopVerificationComponent {
public FlexShopDataArray: any[] = [];
  constructor(private fb: FormBuilder, private router: Router  , private dbservice: DbserviceService, route:ActivatedRoute) { 
    // route.paramMap.subscribe((params:ParamMap)=>{
    //   this.Login_ID = params.get('id');
      
    // console.log(this.FlexFrameOwner_ID)

    // })
     
    }
  

  ngOnInit(): void {
    // this.dbservice.FlexFrameVerification().then((data: any) => {
    //   this.FlexFrameDataArray = data;
    //   console.log(data);
    // const Login_ID = this.Login_ID;
    // console.log(Login_ID)
 
    this.dbservice.getFlexShopVerification().then((data: any) => {
      this.FlexShopDataArray = data;
      console.log(this.FlexShopDataArray)
    });
  }
  OnAccept(Login_ID:string) {
    // const Login_ID = this.Login_ID;
    this.dbservice.FlexShopAccept({Login_ID}).then((confirmation: any) => {
      console.log(Login_ID)
      if (confirmation.message == "Success") {
        alert('Updated Successfully')
        this.router.navigate(['adminmaster/flexshopverification'])
      }
      else {
        alert('Data do not insert,please check')
      }
    })

  }
  
  OnReject(Login_ID:string) {
    // const Login_ID = this.Login_ID;
    this.dbservice.FlexShopReject({Login_ID}).then((confirmation: any) => {
      if (confirmation.message == "Success") {
        alert('Registered Successfully')
        this.router.navigate(['adminmaster/flexshopverification'])
      }
      else {
        alert('Data do not insert,please check')
      }
    })

  }
}
