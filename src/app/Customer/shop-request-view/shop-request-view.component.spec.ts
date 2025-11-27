import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopRequestViewComponent } from './shop-request-view.component';

describe('ShopRequestViewComponent', () => {
  let component: ShopRequestViewComponent;
  let fixture: ComponentFixture<ShopRequestViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ShopRequestViewComponent]
    });
    fixture = TestBed.createComponent(ShopRequestViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
