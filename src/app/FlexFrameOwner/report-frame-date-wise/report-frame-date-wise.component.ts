import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { DbserviceService } from 'src/app/dbservice.service';
import * as XLSX from 'xlsx';


@Component({
  selector: 'app-report-frame-date-wise',
  templateUrl: './report-frame-date-wise.component.html',
  styleUrls: ['./report-frame-date-wise.component.scss']
})
export class ReportFrameDateWiseComponent {

//   @ViewChild('TABLE', { static: false }) TABLE!: ElementRef;
// title = 'Excel';
  reportdetails: any;

 

public currentDate = new Date().toISOString().split('T')[0];

  // ExportTOExcel() {
  //   const ws: XLSX.WorkSheet = 
  //   XLSX.utils.table_to_sheet(this.TABLE.nativeElement);
  //   const wb: XLSX.WorkBook = XLSX.utils.book_new();
  //   XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
  //   XLSX.writeFile(wb, 'frameownerreport.xlsx');
  //   }
constructor(private fb:FormBuilder,private router:Router,private db:DbserviceService){}



ngOnInit(): void {

  
}

// ExportTOExcel() {
//   const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(this.TABLE.nativeElement);
//   const wb: XLSX.WorkBook = XLSX.utils.book_new();
//   XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
//   XLSX.writeFile(wb, 'frameownerreport.xlsx');
// }





reportformgroup=this.fb.group({
startdate:[''],
enddate:[''],
Login_ID:localStorage.getItem('Login_ID')
})
OnSubmit(){
this.db.frameownerreport(this.reportformgroup.value).then((data:any)=>{
this.reportdetails=data;
console.log(data)
})
}
}


