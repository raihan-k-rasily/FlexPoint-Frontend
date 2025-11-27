import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-framepaymentview',
  templateUrl: './framepaymentview.component.html',
  styleUrls: ['./framepaymentview.component.scss']
})
export class FramepaymentviewComponent {
  public FramePaymentDataArray: any[] = [];

  constructor(private router: Router, private dbservice: DbserviceService) {}

  ngOnInit(): void {
    const Login_ID = localStorage.getItem('Login_ID'); // Get Login_ID directly

    if (Login_ID) {
      this.dbservice.getFramePaymentCust({ Login_ID }).then((data: any) => {
        this.FramePaymentDataArray = data;
      });
    }
  }
}