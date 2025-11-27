import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-flex-shop-master',
  templateUrl: './flex-shop-master.component.html',
  styleUrls: ['./flex-shop-master.component.scss']
})
export class FlexShopMasterComponent {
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

