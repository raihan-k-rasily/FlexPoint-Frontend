import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexFrameOwnerMasterComponent } from './flex-frame-owner-master.component';

describe('FlexFrameOwnerMasterComponent', () => {
  let component: FlexFrameOwnerMasterComponent;
  let fixture: ComponentFixture<FlexFrameOwnerMasterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexFrameOwnerMasterComponent]
    });
    fixture = TestBed.createComponent(FlexFrameOwnerMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
