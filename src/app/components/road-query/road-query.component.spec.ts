import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoadQueryComponent } from './road-query.component';

describe('RoadQueryComponent', () => {
  let component: RoadQueryComponent;
  let fixture: ComponentFixture<RoadQueryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RoadQueryComponent]
    });
    fixture = TestBed.createComponent(RoadQueryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
