import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-frame-request-view',
  templateUrl: './frame-request-view.component.html',
  styleUrls: ['./frame-request-view.component.scss']
})
export class FrameRequestViewComponent {
  public FrameRequestDataArray: any[] = [];

  constructor(private router: Router, private dbservice: DbserviceService) {}

  ngOnInit(): void {
    const Login_ID = localStorage.getItem('Login_ID'); // Get Login_ID directly

    if (Login_ID) {
      this.dbservice.getFrameRequestsCust({ Login_ID }).then((data: any) => {
        this.FrameRequestDataArray = data;
      });
    }
  }
}