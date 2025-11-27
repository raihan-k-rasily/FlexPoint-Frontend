import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlexMaterialViewComponent } from './flex-material-view.component';

describe('FlexMaterialViewComponent', () => {
  let component: FlexMaterialViewComponent;
  let fixture: ComponentFixture<FlexMaterialViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FlexMaterialViewComponent]
    });
    fixture = TestBed.createComponent(FlexMaterialViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
