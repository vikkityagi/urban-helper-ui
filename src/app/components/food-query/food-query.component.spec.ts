import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FoodQueryComponent } from './food-query.component';

describe('FoodQueryComponent', () => {
  let component: FoodQueryComponent;
  let fixture: ComponentFixture<FoodQueryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FoodQueryComponent]
    });
    fixture = TestBed.createComponent(FoodQueryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
