import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-shop-single',
  templateUrl: './shop-single.component.html',
  styleUrls: ['./shop-single.component.scss']
})
export class ShopSingleComponent {
public FlexShopDataArray: any[] = [];
public FlexShop_ID: any ;
  constructor(private fb: FormBuilder, private router: Router  , private dbservice: DbserviceService, route:ActivatedRoute) { 
    route.paramMap.subscribe((params:ParamMap)=>{
      this.FlexShop_ID = params.get('id');
      
    // console.log(this.FlexFrameOwner_ID)

    })
     
    }
  

  ngOnInit(): void {
    // this.dbservice.FlexFrameVerification().then((data: any) => {
    //   this.FlexFrameDataArray = data;
    //   console.log(data);
    const FlexShop_ID = this.FlexShop_ID;
    console.log(FlexShop_ID);
    this.dbservice.getFlexShopSingle({ FlexShop_ID }).then((data: any) => {
      this.FlexShopDataArray = data;
      console.log(this.FlexShopDataArray)
    });
  }


}
