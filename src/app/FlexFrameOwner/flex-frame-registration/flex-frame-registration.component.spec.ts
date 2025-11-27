import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexFrameRegistrationComponent } from './flex-frame-registration.component';

describe('FlexFrameRegistrationComponent', () => {
  let component: FlexFrameRegistrationComponent;
  let fixture: ComponentFixture<FlexFrameRegistrationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexFrameRegistrationComponent]
    });
    fixture = TestBed.createComponent(FlexFrameRegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
