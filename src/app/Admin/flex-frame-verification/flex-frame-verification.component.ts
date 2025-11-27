import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-flex-frame-verification',
  templateUrl: './flex-frame-verification.component.html',
  styleUrls: ['./flex-frame-verification.component.scss']
})
export class FlexFrameVerificationComponent {
public FlexFrameDataArray: any[] = [];
public Login_ID: any ;
  constructor(private fb: FormBuilder, private router: Router  , private dbservice: DbserviceService, route:ActivatedRoute) { 
    route.paramMap.subscribe((params:ParamMap)=>{
      this.Login_ID = params.get('id');
      
    // console.log(this.FlexFrameOwner_ID)

    })
     
    }
  

  ngOnInit(): void {
    // this.dbservice.FlexFrameVerification().then((data: any) => {
    //   this.FlexFrameDataArray = data;
    //   console.log(data);
    const Login_ID = this.Login_ID;
    console.log(Login_ID)
    if(this.Login_ID != 0){
    console.log(Login_ID)
    this.dbservice.getFlexFrameVerificationByFFOID({ Login_ID }).then((data: any) => {
      this.FlexFrameDataArray = data;
      console.log(this.FlexFrameDataArray)
    });
  }else{
    this.dbservice.getFlexFrameVerification().then((data: any) => {
      this.FlexFrameDataArray = data;
      console.log(this.FlexFrameDataArray)
    });
  }
  }
  OnAccept(FlexFrame_ID:string) {
    // const Login_ID = this.Login_ID;
    this.dbservice.FlexFrameOwnerAccept({FlexFrame_ID}).then((confirmation: any) => {
      console.log(FlexFrame_ID)
      if (confirmation.message == "Success") {
        alert('Updated Successfully')
        this.router.navigate(['adminmaster/flexframeownerverification'])
      }
      else {
        alert('Data do not insert,please check')
      }
    })

  }
  
  OnReject(FlexFrame_ID:string) {
    // const Login_ID = this.Login_ID;
    this.dbservice.FlexFrameOwnerReject({FlexFrame_ID}).then((confirmation: any) => {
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
