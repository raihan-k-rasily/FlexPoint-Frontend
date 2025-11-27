import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-frame-single',
  templateUrl: './frame-single.component.html',
  styleUrls: ['./frame-single.component.scss']
})
export class FrameSingleComponent {
public FlexFrameDataArray: any[] = [];
public FlexFrame_ID: any ;
  constructor(private fb: FormBuilder, private router: Router  , private dbservice: DbserviceService, route:ActivatedRoute) { 
    route.paramMap.subscribe((params:ParamMap)=>{
      this.FlexFrame_ID = params.get('id');
      
    // console.log(this.FlexFrameOwner_ID)

    })
     
    }
  

  ngOnInit(): void {
    // this.dbservice.FlexFrameVerification().then((data: any) => {
    //   this.FlexFrameDataArray = data;
    //   console.log(data);
    const FlexFrame_ID = this.FlexFrame_ID;
    console.log(FlexFrame_ID);
    this.dbservice.getFlexFrameSingle({ FlexFrame_ID }).then((data: any) => {
      this.FlexFrameDataArray = data;
      console.log(this.FlexFrameDataArray)
    });
  }
}