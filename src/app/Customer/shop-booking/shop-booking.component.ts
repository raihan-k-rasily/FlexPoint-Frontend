import { Component } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { Observable } from 'rxjs/internal/Observable';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-shop-booking',
  templateUrl: './shop-booking.component.html',
  styleUrls: ['./shop-booking.component.scss']
})
export class ShopBookingComponent {

  public FlexMaterialDataArray: any[] = [];
  public FlexShop_ID: any;
  selectedFiles1?: FileList;
  selectedFiles2?: FileList;
  currentFile1?: any;
  currentFile2?: any;
  message = '';
  fileInfos?: Observable<any>

public currentDate = new Date().toISOString().split('T')[0];

  FlexMakingFormGroup: FormGroup = this.fb.group({
    Login_ID: [localStorage.getItem('Login_ID')],
    slt_FlexMaterialID: [''],
    txt_Content: [''],
    num_Amount: [''],
    date_RequiredDate: [''],
    txt_Remark: [''],
    FlexShop_ID: ['']  // Initialize with an empty string
  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private dbservice: DbserviceService,
    private route: ActivatedRoute
  ) {
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.FlexShop_ID = params.get('id'); // Retrieve ID from route

      this.FlexMakingFormGroup.patchValue({
        FlexShop_ID: this.FlexShop_ID,
      });
    });
  }

  ngOnInit(): void {
    this.dbservice.FlexMaterialView().then((data: any) => {
      this.FlexMaterialDataArray = data;
      console.log(data);
    });
  }
  selectFile1(event: any): void {
    this.selectedFiles1 = event.target.files;
  }
  selectFile2(event: any): void {
    this.selectedFiles2 = event.target.files;
  }
  OnSubmit() {
    if (this.selectedFiles1 && this.selectedFiles2) {
      const file1: File | null = this.selectedFiles1.item(0);
      const file2: File | null = this.selectedFiles2.item(0);
      if (file1) {
        this.currentFile1 = file1;
        this.currentFile2 = file2;
        this.dbservice.upload(this.currentFile1).subscribe((event: any) => {
          this.dbservice.upload(this.currentFile1).subscribe(
            (event: any) => {
              this.message = event.body.message;
            });
          this.dbservice.upload(this.currentFile2).subscribe(
            (event: any) => {
              this.message = event.body.message;
            });
        })
      }
      this.FlexMakingFormGroup.value.file_FlexImage = this.currentFile1.name;
      this.FlexMakingFormGroup.value.file_Logo = this.currentFile2.name;

      console.log(this.FlexMakingFormGroup.value);  // Check if FlexFrame_ID is present
      this.dbservice.FlexShopMaking(this.FlexMakingFormGroup.value).then((confirmation: any) => {
        if (confirmation.message == "Success") {
          alert('Registered Successfully');
          this.router.navigate(['customermaster/framelisting']);
        } else {
          alert('Data do not insert, please check');
        }
      });
    }
  }

}