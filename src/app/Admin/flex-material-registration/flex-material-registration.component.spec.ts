import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexMaterialRegistrationComponent } from './flex-material-registration.component';

describe('FlexMaterialRegistrationComponent', () => {
  let component: FlexMaterialRegistrationComponent;
  let fixture: ComponentFixture<FlexMaterialRegistrationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexMaterialRegistrationComponent]
    });
    fixture = TestBed.createComponent(FlexMaterialRegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
