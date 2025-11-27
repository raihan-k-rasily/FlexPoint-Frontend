import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  public LoginArray: any[] = [];
  public LoginFormGroup!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private dbservice: DbserviceService) {}

  ngOnInit(): void {
    this.LoginFormGroup = this.fb.group({
      txt_Username: ['', Validators.required], // Username is required
      txt_Password: ['', Validators.required]  // Password is required
    });
  }

  async OnSubmit() {
    if (this.LoginFormGroup.invalid) {
      alert('Please enter both username and password.');
      return;
    }

    try {
      const data: any = await this.dbservice.Login(this.LoginFormGroup.value);

      if (!data || data.length === 0) {
        alert('Invalid username or password');
        this.router.navigate(['/Guestmaster/Login']);
        return;
      }

      this.LoginArray = data;
      const role = this.LoginArray[0].Role;
      const loginID = this.LoginArray[0].Login_ID;
      const username = this.LoginArray[0].Username;
      const status = this.LoginArray[0].status;

      // Store user details in local storage
      localStorage.setItem("Login_ID", loginID);
      localStorage.setItem("Username", username);
      localStorage.setItem("Role", role);

      // Navigate based on user role
      switch (role) {
        case "Admin":
          this.router.navigate(['/adminmaster/adminhome']);
          break;
        case "FrameOwner":
          this.router.navigate(['/flexframeownermaster/flexframeownerhome']);
          break;
        case "FlexShop":
          this.router.navigate(['/flexshopmaster/flexshophome']);
          break;
        case "Customer":
          this.router.navigate(['/customermaster/customerhome']);
          break;
        default:
          alert('You are not an authorized person.');
      }
    } catch (error) {
      console.error("Login failed", error);
      alert("An error occurred. Please try again later.");
    }
  }
}
