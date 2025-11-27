import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-flex-making-request',
  templateUrl: './flex-making-request.component.html',
  styleUrls: ['./flex-making-request.component.scss']
})
export class FlexMakingRequestComponent {
  public FlexFrameDataArray: any[] = [];
  // public FlexMaking_ID: any ;
    constructor(private fb: FormBuilder, private router: Router  , private dbservice: DbserviceService, route:ActivatedRoute) { 
      // route.paramMap.subscribe((params:ParamMap)=>{
        // this.FlexMaking_ID = params.get('id');
        
      // console.log(this.FlexFrameOwner_ID)
  
      }
       
      // }
    
  
    ngOnInit(): void {
      // this.dbservice.FlexFrameVerification().then((data: any) => {
      //   this.FlexFrameDataArray = data;
      //   console.log(data);
      const Login_ID = localStorage.getItem('Login_ID');
      console.log(Login_ID)
      this.dbservice.getFlexMakingRequest({ Login_ID }).then((data: any) => {
        this.FlexFrameDataArray = data;
        console.log(this.FlexFrameDataArray)
      });
    }
  OnReject(FlexMaking_ID: string) {
    // const Login_ID = this.Login_ID;
    this.dbservice.MakingReject({ FlexMaking_ID }).then((confirmation: any) => {
      if (confirmation.message == "Success") {
        alert('Registered Successfully')
        this.router.navigate(['flexmakingmaster/flexmakingrequest'])
      }
      else {
        alert('Data do not insert,please check')
      }
    })
  }
}