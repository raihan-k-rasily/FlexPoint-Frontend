import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexShopVerificationComponent } from './flex-shop-verification.component';

describe('FlexShopVerificationComponent', () => {
  let component: FlexShopVerificationComponent;
  let fixture: ComponentFixture<FlexShopVerificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexShopVerificationComponent]
    });
    fixture = TestBed.createComponent(FlexShopVerificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
