import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexMakingRequestComponent } from './flex-making-request.component';

describe('FlexMakingRequestComponent', () => {
  let component: FlexMakingRequestComponent;
  let fixture: ComponentFixture<FlexMakingRequestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexMakingRequestComponent]
    });
    fixture = TestBed.createComponent(FlexMakingRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
