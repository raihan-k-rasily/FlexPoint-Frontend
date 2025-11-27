import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-shop-request-view',
  templateUrl: './shop-request-view.component.html',
  styleUrls: ['./shop-request-view.component.scss']
})
export class ShopRequestViewComponent {

  public FrameRequestDataArray: any[] = [];

  constructor(private router: Router, private dbservice: DbserviceService) {}

  ngOnInit(): void {
    const Login_ID = localStorage.getItem('Login_ID'); // Get Login_ID directly

    if (Login_ID) {
      this.dbservice.getShopRequestsCust({ Login_ID }).then((data: any) => {
        this.FrameRequestDataArray = data;
      });
    }
  }
  OnDeny(FlexMaking_ID:string) {
    // const Login_ID = this.Login_ID;
    this.dbservice.FlexMakingDeny({FlexMaking_ID}).then((confirmation: any) => {
      if (confirmation.message == "Success") {
        alert('Registered Successfully')
        this.router.navigate(['customermaster/shoprequestview'])
      }
      else {
        alert('Data do not insert,please check')
      }
    })

  }
}
