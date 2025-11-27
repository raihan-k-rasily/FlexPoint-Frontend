import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrameBookingComponent } from './frame-booking.component';

describe('FrameBookingComponent', () => {
  let component: FrameBookingComponent;
  let fixture: ComponentFixture<FrameBookingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FrameBookingComponent]
    });
    fixture = TestBed.createComponent(FrameBookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
