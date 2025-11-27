import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexFrameRequestComponent } from './flex-frame-request.component';

describe('FlexFrameRequestComponent', () => {
  let component: FlexFrameRequestComponent;
  let fixture: ComponentFixture<FlexFrameRequestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexFrameRequestComponent]
    });
    fixture = TestBed.createComponent(FlexFrameRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
