import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexFrameOwnerVerificationComponent } from './flex-frame-owner-verification.component';

describe('FlexFrameOwnerVerificationComponent', () => {
  let component: FlexFrameOwnerVerificationComponent;
  let fixture: ComponentFixture<FlexFrameOwnerVerificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexFrameOwnerVerificationComponent]
    });
    fixture = TestBed.createComponent(FlexFrameOwnerVerificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
