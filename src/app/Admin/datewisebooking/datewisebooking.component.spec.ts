import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatewisebookingComponent } from './datewisebooking.component';

describe('DatewisebookingComponent', () => {
  let component: DatewisebookingComponent;
  let fixture: ComponentFixture<DatewisebookingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DatewisebookingComponent]
    });
    fixture = TestBed.createComponent(DatewisebookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
