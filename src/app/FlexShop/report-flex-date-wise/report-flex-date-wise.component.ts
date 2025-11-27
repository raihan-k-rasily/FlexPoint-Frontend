import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-report-flex-date-wise',
  templateUrl: './report-flex-date-wise.component.html',
  styleUrls: ['./report-flex-date-wise.component.scss']
})
export class ReportFlexDateWiseComponent {

  reportdetails: any;
constructor(private fb:FormBuilder,private router:Router,private db:DbserviceService){}

public currentDate = new Date().toISOString().split('T')[0];

ngOnInit(): void {
}


reportformgroup=this.fb.group({
startdate:[''],
enddate:[''],
Login_ID:localStorage.getItem('Login_ID')
})
OnSubmit(){
this.db.FlexShopReport(this.reportformgroup.value).then((data:any)=>{
this.reportdetails=data;
console.log(data)
})
}
}