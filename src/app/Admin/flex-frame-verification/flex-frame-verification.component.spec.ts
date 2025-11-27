import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexFrameVerificationComponent } from './flex-frame-verification.component';

describe('FlexFrameVerificationComponent', () => {
  let component: FlexFrameVerificationComponent;
  let fixture: ComponentFixture<FlexFrameVerificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexFrameVerificationComponent]
    });
    fixture = TestBed.createComponent(FlexFrameVerificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
