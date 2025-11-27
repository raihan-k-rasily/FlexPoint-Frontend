import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-flex-material-registration',
  templateUrl: './flex-material-registration.component.html',
  styleUrls: ['./flex-material-registration.component.scss']
})
export class FlexMaterialRegistrationComponent {

  public FlexMaterialRegistrationFormGroup: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private dbservice: DbserviceService) {
    this.FlexMaterialRegistrationFormGroup = this.fb.group({
      txt_FlexMaterialName: ['', Validators.required]
    });
  }

  OnSubmit() {
    if (this.FlexMaterialRegistrationFormGroup.invalid) {
      alert('Please fill in the required fields.');
      return;
    }

    console.log(this.FlexMaterialRegistrationFormGroup.value);
    
    this.dbservice.FlexMaterialRegistration(this.FlexMaterialRegistrationFormGroup.value).then((confirmation: any) => {
      if (confirmation.message === "Success") {
        alert('Registered Successfully');
        this.router.navigate(['adminmaster/flexmaterialview']);
      } else {
        alert('Data do not insert, please check');
      }
    });
  }
}
