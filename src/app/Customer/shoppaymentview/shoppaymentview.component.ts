import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-shoppaymentview',
  templateUrl: './shoppaymentview.component.html',
  styleUrls: ['./shoppaymentview.component.scss']
})
export class ShoppaymentviewComponent {
  public ShoppaymentDataArray: any[] = [];

  constructor(private router: Router, private dbservice: DbserviceService) {}

  ngOnInit(): void {
    const Login_ID = localStorage.getItem('Login_ID'); // Get Login_ID directly

    if (Login_ID) {
      this.dbservice.getShopPaymentCust({ Login_ID }).then((data: any) => {
        this.ShoppaymentDataArray = data;
      });
    }
  }
}