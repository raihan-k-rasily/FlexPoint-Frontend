import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrameSingleComponent } from './frame-single.component';

describe('FrameSingleComponent', () => {
  let component: FrameSingleComponent;
  let fixture: ComponentFixture<FrameSingleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FrameSingleComponent]
    });
    fixture = TestBed.createComponent(FrameSingleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
