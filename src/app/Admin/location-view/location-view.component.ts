import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-location-view',
  templateUrl: './location-view.component.html',
  styleUrls: ['./location-view.component.scss']
})
export class LocationViewComponent {
  public LocationDataArray: any[] = [];
  public DistrictDataArray: any[] = [];
  LocationViewFormGroup!: FormGroup;
  constructor(private fb: FormBuilder, private router: Router  , private dbservice: DbserviceService) { }
  
  ngOnInit(): void {
    this.LocationViewFormGroup = this.fb.group({
      slt_DistrictID: [''],
    })
    this.dbservice.DistrictView().then((data: any) => {
      this.DistrictDataArray = data;
      console.log(data);
    });
  }
  getLocation() {
    const slt_DistrictID = this.LocationViewFormGroup.value.slt_DistrictID;
    console.log(slt_DistrictID)
    this.dbservice.getLocation({ slt_DistrictID }).then((data: any) => {
      this.LocationDataArray = data;
      console.log(this.LocationDataArray)
    });
  }

}