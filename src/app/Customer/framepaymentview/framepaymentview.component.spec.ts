import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FramepaymentviewComponent } from './framepaymentview.component';

describe('FramepaymentviewComponent', () => {
  let component: FramepaymentviewComponent;
  let fixture: ComponentFixture<FramepaymentviewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FramepaymentviewComponent]
    });
    fixture = TestBed.createComponent(FramepaymentviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
