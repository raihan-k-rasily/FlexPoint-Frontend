import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-flex-frame-request',
  templateUrl: './flex-frame-request.component.html',
  styleUrls: ['./flex-frame-request.component.scss']
})
export class FlexFrameRequestComponent {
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
    this.dbservice.getFlexFrameRequest({ Login_ID }).then((data: any) => {
      this.FlexFrameDataArray = data;
      console.log(this.FlexFrameDataArray)
    });
  }
}
