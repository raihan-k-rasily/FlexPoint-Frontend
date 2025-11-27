import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportFlexDateWiseComponent } from './report-flex-date-wise.component';

describe('ReportFlexDateWiseComponent', () => {
  let component: ReportFlexDateWiseComponent;
  let fixture: ComponentFixture<ReportFlexDateWiseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReportFlexDateWiseComponent]
    });
    fixture = TestBed.createComponent(ReportFlexDateWiseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
