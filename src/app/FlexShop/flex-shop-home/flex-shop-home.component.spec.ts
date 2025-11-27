import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexShopHomeComponent } from './flex-shop-home.component';

describe('FlexShopHomeComponent', () => {
  let component: FlexShopHomeComponent;
  let fixture: ComponentFixture<FlexShopHomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexShopHomeComponent]
    });
    fixture = TestBed.createComponent(FlexShopHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
