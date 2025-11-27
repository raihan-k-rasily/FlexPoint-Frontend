import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FramePaymentComponent } from './frame-payment.component';

describe('FramePaymentComponent', () => {
  let component: FramePaymentComponent;
  let fixture: ComponentFixture<FramePaymentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FramePaymentComponent]
    });
    fixture = TestBed.createComponent(FramePaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
