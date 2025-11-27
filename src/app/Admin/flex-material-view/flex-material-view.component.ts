import { Component } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-flex-material-view',
  templateUrl: './flex-material-view.component.html',
  styleUrls: ['./flex-material-view.component.scss']
})
export class FlexMaterialViewComponent {
  public FlexMaterialDataArray: any[] = [];
  constructor(private fb: FormBuilder, private router: Router  , private dbservice: DbserviceService) { }
  
  ngOnInit(): void {
    this.dbservice.FlexMaterialView().then((data: any) => {
      this.FlexMaterialDataArray = data;
      console.log(data);
    });
  }
  }
