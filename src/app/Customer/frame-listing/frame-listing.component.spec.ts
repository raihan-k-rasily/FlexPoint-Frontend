import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrameListingComponent } from './frame-listing.component';

describe('FrameListingComponent', () => {
  let component: FrameListingComponent;
  let fixture: ComponentFixture<FrameListingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FrameListingComponent]
    });
    fixture = TestBed.createComponent(FrameListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
