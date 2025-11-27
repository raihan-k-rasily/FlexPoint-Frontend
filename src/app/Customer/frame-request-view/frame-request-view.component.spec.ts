import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrameRequestViewComponent } from './frame-request-view.component';

describe('FrameRequestViewComponent', () => {
  let component: FrameRequestViewComponent;
  let fixture: ComponentFixture<FrameRequestViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FrameRequestViewComponent]
    });
    fixture = TestBed.createComponent(FrameRequestViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
