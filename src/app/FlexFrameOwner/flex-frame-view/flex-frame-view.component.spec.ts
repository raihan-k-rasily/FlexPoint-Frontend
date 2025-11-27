import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexFrameViewComponent } from './flex-frame-view.component';

describe('FlexFrameViewComponent', () => {
  let component: FlexFrameViewComponent;
  let fixture: ComponentFixture<FlexFrameViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexFrameViewComponent]
    });
    fixture = TestBed.createComponent(FlexFrameViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
