import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppaymentviewComponent } from './shoppaymentview.component';

describe('ShoppaymentviewComponent', () => {
  let component: ShoppaymentviewComponent;
  let fixture: ComponentFixture<ShoppaymentviewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ShoppaymentviewComponent]
    });
    fixture = TestBed.createComponent(ShoppaymentviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
