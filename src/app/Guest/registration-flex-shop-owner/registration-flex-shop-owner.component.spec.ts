import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationFlexShopOWnerComponent } from './registration-flex-shop-owner.component';

describe('RegistrationFlexShopOWnerComponent', () => {
  let component: RegistrationFlexShopOWnerComponent;
  let fixture: ComponentFixture<RegistrationFlexShopOWnerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RegistrationFlexShopOWnerComponent]
    });
    fixture = TestBed.createComponent(RegistrationFlexShopOWnerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
