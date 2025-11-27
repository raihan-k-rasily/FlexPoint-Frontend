import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexMakingAcceptComponent } from './flex-making-accept.component';

describe('FlexMakingAcceptComponent', () => {
  let component: FlexMakingAcceptComponent;
  let fixture: ComponentFixture<FlexMakingAcceptComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexMakingAcceptComponent]
    });
    fixture = TestBed.createComponent(FlexMakingAcceptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
