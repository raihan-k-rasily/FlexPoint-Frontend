import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-flex-frame-owner-verification',
  templateUrl: './flex-frame-owner-verification.component.html',
  styleUrls: ['./flex-frame-owner-verification.component.scss']
})
export class FlexFrameOwnerVerificationComponent {
public FlexFrameOwnerDataArray: any[] = [];
  constructor(private fb: FormBuilder, private router: Router  , private dbservice: DbserviceService) { }
  
  ngOnInit(): void {
    this.dbservice.getFlexFrameOwnerVerification().then((data: any) => {
      this.FlexFrameOwnerDataArray = data;
      console.log(data);
    });
  }
}
