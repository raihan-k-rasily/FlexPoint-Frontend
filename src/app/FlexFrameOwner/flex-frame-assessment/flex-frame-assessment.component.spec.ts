import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexFrameAssessmentComponent } from './flex-frame-assessment.component';

describe('FlexFrameAssessmentComponent', () => {
  let component: FlexFrameAssessmentComponent;
  let fixture: ComponentFixture<FlexFrameAssessmentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexFrameAssessmentComponent]
    });
    fixture = TestBed.createComponent(FlexFrameAssessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
