import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-customer-home',
  templateUrl: './customer-home.component.html',
  styleUrls: ['./customer-home.component.scss']
})
export class CustomerHomeComponent {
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
 
    this.dbservice.getFlexShop().then((data: any) => {
      this.FlexShopDataArray = data;
      console.log(this.FlexShopDataArray)
    });
  }
}
