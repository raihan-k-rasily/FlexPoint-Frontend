import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationFlexFrameOwnerComponent } from './registration-flex-frame-owner.component';

describe('RegistrationFlexFrameOwnerComponent', () => {
  let component: RegistrationFlexFrameOwnerComponent;
  let fixture: ComponentFixture<RegistrationFlexFrameOwnerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RegistrationFlexFrameOwnerComponent]
    });
    fixture = TestBed.createComponent(RegistrationFlexFrameOwnerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
