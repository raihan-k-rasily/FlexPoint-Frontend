import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexFramePaymentComponent } from './flex-frame-payment.component';

describe('FlexFramePaymentComponent', () => {
  let component: FlexFramePaymentComponent;
  let fixture: ComponentFixture<FlexFramePaymentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexFramePaymentComponent]
    });
    fixture = TestBed.createComponent(FlexFramePaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
