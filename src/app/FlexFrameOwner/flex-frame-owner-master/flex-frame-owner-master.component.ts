import { Component } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-flex-frame-owner-master',
  templateUrl: './flex-frame-owner-master.component.html',
  styleUrls: ['./flex-frame-owner-master.component.scss']
})
export class FlexFrameOwnerMasterComponent {
// public FlexFrameDataArray: any[] = [];
// FrameBookingFormGroup: FormGroup = this.fb.group({
//   Login_ID: [localStorage.getItem('Login_ID')]
// })
  // constructor(private fb: FormBuilder, private router: Router  , private dbservice: DbserviceService, route:ActivatedRoute) { 
  //   route.paramMap.subscribe((params:ParamMap)=>{
  //     this.FlexFrame_ID = params.get('id');
      
  //   // console.log(this.FlexFrameOwner_ID)

  //   })
     
  // }
//   ngOnInit(): void {
//     const FlexFrame_ID = this.FlexFrame_ID;
//     console.log(FlexFrame_ID);
//     this.dbservice.getFlexFrameSingle({ FlexFrame_ID }).then((data: any) => {
//       this.FlexFrameDataArray = data;
//       console.log(this.FlexFrameDataArray)
//     });
//   }

constructor(private router: Router, private dbService: DbserviceService) { }
login_id: any;
Logout() {
  console.log('Logout button clicked');
  console.log('Before Logout:', localStorage.getItem('Login_ID'));
  localStorage.removeItem('Login_ID');
  console.log('After Logout:', localStorage.getItem('Login_ID'));
  alert('logout successfully');
  this.router.navigate(['guestmaster/login']);
}
ngOnInit(): void {
  const login_id = localStorage.getItem('Login_ID');
  if (!login_id) {
    // If loginid is not present, redirect to the login page
    this.router.navigate(['guestmaster/login']);
  }
}
}
