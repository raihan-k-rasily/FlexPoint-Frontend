import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-flex-frame-assessment',
  templateUrl: './flex-frame-assessment.component.html',
  styleUrls: ['./flex-frame-assessment.component.scss']
})
export class FlexFrameAssessmentComponent {
  public FlexFrameDataArray: any[] = [];
  public FlexFrame_ID: any;
  constructor(private fb: FormBuilder, private router: Router, private dbservice: DbserviceService, route: ActivatedRoute) {
    route.paramMap.subscribe((params: ParamMap) => {
      this.FlexFrame_ID = params.get('id');
      // console.log(this.FlexFrameOwner_ID)
    })

  }
  ngOnInit(): void {
    //this.dbservice.FlexFrameVerification().then((data: any) => {
    //this.FlexFrameDataArray = data;
    //console.log(data);
    const FlexFrame_ID = this.FlexFrame_ID;
    console.log(FlexFrame_ID)
    // if (this.FlexFrame_ID != 0) {
      console.log(FlexFrame_ID)
      this.dbservice.getFlexFrameAssessment({ FlexFrame_ID }).then((data: any) => {
        this.FlexFrameDataArray = data;
        console.log(this.FlexFrameDataArray)
      });
    // }
  }
  OnAccept(FrameBooking_ID: string) {
    // const Login_ID = this.Login_ID;
    this.dbservice.BookingAccept({ FrameBooking_ID }).then((confirmation: any) => {
      console.log(FrameBooking_ID)
      if (confirmation.message == "Success") {
        alert('Updated Successfully')
        this.router.navigate(['adminmaster/flexframeownerverification'])
      }
      else {
        alert('Data do not insert,please check')
      }
    })

  }
  OnReject(FrameBooking_ID: string) {
    // const Login_ID = this.Login_ID;
    this.dbservice.BookingReject({ FrameBooking_ID }).then((confirmation: any) => {
      if (confirmation.message == "Success") {
        alert('Registered Successfully')
        this.router.navigate(['adminmaster/flexframeownerverification'])
      }
      else {
        alert('Data do not insert,please check')
      }
    })
  }
}