import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopBookingComponent } from './shop-booking.component';

describe('ShopBookingComponent', () => {
  let component: ShopBookingComponent;
  let fixture: ComponentFixture<ShopBookingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ShopBookingComponent]
    });
    fixture = TestBed.createComponent(ShopBookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
