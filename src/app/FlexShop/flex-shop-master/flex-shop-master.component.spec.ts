import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexShopMasterComponent } from './flex-shop-master.component';

describe('FlexShopMasterComponent', () => {
  let component: FlexShopMasterComponent;
  let fixture: ComponentFixture<FlexShopMasterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexShopMasterComponent]
    });
    fixture = TestBed.createComponent(FlexShopMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
