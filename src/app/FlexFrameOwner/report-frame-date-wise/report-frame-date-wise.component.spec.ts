import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportFrameDateWiseComponent } from './report-frame-date-wise.component';

describe('ReportFrameDateWiseComponent', () => {
  let component: ReportFrameDateWiseComponent;
  let fixture: ComponentFixture<ReportFrameDateWiseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReportFrameDateWiseComponent]
    });
    fixture = TestBed.createComponent(ReportFrameDateWiseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
