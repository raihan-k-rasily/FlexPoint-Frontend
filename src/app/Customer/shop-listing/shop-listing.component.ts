import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-shop-listing',
  templateUrl: './shop-listing.component.html',
  styleUrls: ['./shop-listing.component.scss']
})
export class ShopListingComponent {
  public LocationDataArray: any[] = [];
  public DistrictDataArray: any[] = [];
public FlexShopDataArray: any[] = [];

  ShopListingFormGroup!: FormGroup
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
    this.dbservice.DistrictView().then((data: any) => {
      this.DistrictDataArray = data;
      console.log(data);
    });
    this.ShopListingFormGroup = this.fb.group({
      slt_DistrictID:[''],
      slt_LocationID: ['']
    })
  }
getLocation() {
    const slt_DistrictID = this.ShopListingFormGroup.value.slt_DistrictID;
    console.log(slt_DistrictID)
    this.dbservice.getFlexShopbyDID({ slt_DistrictID }).then((data: any) => {
      this.FlexShopDataArray = data;
      console.log(this.FlexShopDataArray)
    });
    this.dbservice.getLocation({ slt_DistrictID }).then((data: any) => {
      this.LocationDataArray = data;
      console.log(this.LocationDataArray)
    });
  }
  getFlexShopbyLID() {
    let slt_LocationID = this.ShopListingFormGroup.value.slt_LocationID;
    console.log(slt_LocationID)
    this.dbservice.getFlexShopbyLID({ slt_LocationID }).then((data: any) => {
      this.FlexShopDataArray = data;
      console.log(this.FlexShopDataArray)
    });
  }
}