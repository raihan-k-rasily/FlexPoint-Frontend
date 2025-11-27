import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-flex-frame-view',
  templateUrl: './flex-frame-view.component.html',
  styleUrls: ['./flex-frame-view.component.scss']
})
export class FlexFrameViewComponent {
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
    const Login_ID = localStorage.getItem('Login_ID');
    console.log(Login_ID)
    this.dbservice.getFlexFrameVerificationByFFOID({ Login_ID }).then((data: any) => {
      this.FlexFrameDataArray = data;
      console.log(this.FlexFrameDataArray)
    });
  }
  OnAccept() {
    const Login_ID = this.Login_ID;
    this.dbservice.FlexFrameOwnerAccept({Login_ID}).then((confirmation: any) => {
      if (confirmation.message == "Success") {
        alert('Registered Successfully')
        this.router.navigate(['adminmaster/flexframeownerverification'])
      }
      else {
        alert('Data do not insert,please check')
      }
    })

  }
  
  OnReject() {
    const Login_ID = this.Login_ID;
    this.dbservice.FlexFrameOwnerReject({Login_ID}).then((confirmation: any) => {
      if (confirmation.message == "Success") {
        alert('Registered Successfully')
        this.router.navigate(['adminmaster/flexframeownerverification'])
      }
      else {
        alert('Data do not insert,please check')
      }
    })

  }
  OnReAdd(FlexFrame_ID:string) {
    // const Login_ID = this.Login_ID;
    this.dbservice.FlexFrameOwnerReAdd({FlexFrame_ID}).then((confirmation: any) => {
      if (confirmation.message == "Success") {
        alert('Registered Successfully')
        this.router.navigate(['flexframemaster/flexframeview'])
      }
      else {
        alert('Data do not insert,please check')
      }
    })

  }
}
