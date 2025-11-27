import { Component } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { DbserviceService } from 'src/app/dbservice.service';

@Component({
  selector: 'app-flex-making-accept',
  templateUrl: './flex-making-accept.component.html',
  styleUrls: ['./flex-making-accept.component.scss']
})
export class FlexMakingAcceptComponent {
  selectedFiles?: FileList;
  currentFile?: any;
  message = '';
  fileInfos?: Observable<any>
  FlexMakingAcceptFormGroup!: FormGroup
  public FlexMaking_ID: any;

  constructor(private fb: FormBuilder, private router: Router, private dbservice: DbserviceService, private route: ActivatedRoute) {
    route.paramMap.subscribe((params: ParamMap) => {
      this.FlexMaking_ID = params.get('id');
      console.log(this.FlexMaking_ID)

    })
  }

  ngOnInit(): void {
    this.FlexMakingAcceptFormGroup = this.fb.group({
      FlexMaking_ID: this.FlexMaking_ID,
      file_FlexImage: [''],
      txt_Amount: ['']
    })
  }
  selectFile(event: any): void {
    this.selectedFiles = event.target.files;
    // console.log(this.selectedFiles);
  }
  OnSubmit() {
    if (this.selectedFiles) {
      const file: File | null = this.selectedFiles.item(0);
      if (file) {
        this.currentFile = file;
        console.log(this.currentFile.name);
        // this.dbservice.upload(this.currentFile).subscribe((event: any) => 
        {
          this.dbservice.upload(this.currentFile).subscribe(
            (event: any) => {
              this.message = event.body.message;
            });
          // ) 
        }
        this.FlexMakingAcceptFormGroup.value.file_FlexImage = this.currentFile.name;
        console.log(this.FlexMakingAcceptFormGroup.value)
        this.dbservice.MakingAccept(this.FlexMakingAcceptFormGroup.value).then((confirmation: any) => {
          if (confirmation.message == "Success") {
            alert('Registered Successfully')
            this.router.navigate(['flexshopmaster/flexmakingrequest'])
          }
          else {
            alert('Data do not insert,please check')
          }
        })

      }
    }
  }
}