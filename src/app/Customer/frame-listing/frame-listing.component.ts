import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-frame-listing',
  templateUrl: './frame-listing.component.html',
  styleUrls: ['./frame-listing.component.scss']
})
export class FrameListingComponent {
  public LocationDataArray: any[] = [];
  public DistrictDataArray: any[] = [];
public FlexFrameDataArray: any[] = [];

  FrameListingFormGroup!: FormGroup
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
 
    this.dbservice.getFlexFrame().then((data: any) => {
      this.FlexFrameDataArray = data;
      console.log(this.FlexFrameDataArray)
    });
    this.dbservice.DistrictView().then((data: any) => {
      this.DistrictDataArray = data;
      console.log(data);
    });
    this.FrameListingFormGroup = this.fb.group({
      slt_DistrictID:[''],
      slt_LocationID: ['']
    })
  }
  getLocation() {
    const slt_DistrictID = this.FrameListingFormGroup.value.slt_DistrictID;
    console.log(slt_DistrictID)
    this.dbservice.getFlexFramebyDID({ slt_DistrictID }).then((data: any) => {
      this.FlexFrameDataArray = data;
      console.log(this.FlexFrameDataArray)
    });
    this.dbservice.getLocation({ slt_DistrictID }).then((data: any) => {
      this.LocationDataArray = data;
      console.log(this.LocationDataArray)
    });
  }
  getFlexFramebyLID() {
    let slt_LocationID = this.FrameListingFormGroup.value.slt_LocationID;
    console.log(slt_LocationID)
    this.dbservice.getFlexFramebyLID({ slt_LocationID }).then((data: any) => {
      this.FlexFrameDataArray = data;
      console.log(this.FlexFrameDataArray)
    });
  }
}