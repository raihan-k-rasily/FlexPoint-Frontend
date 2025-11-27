import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexFrameOwnerHomeComponent } from './flex-frame-owner-home.component';

describe('FlexFrameOwnerHomeComponent', () => {
  let component: FlexFrameOwnerHomeComponent;
  let fixture: ComponentFixture<FlexFrameOwnerHomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexFrameOwnerHomeComponent]
    });
    fixture = TestBed.createComponent(FlexFrameOwnerHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
