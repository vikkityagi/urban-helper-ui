import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LightQueryComponent } from './light-query.component';

describe('LightQueryComponent', () => {
  let component: LightQueryComponent;
  let fixture: ComponentFixture<LightQueryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LightQueryComponent]
    });
    fixture = TestBed.createComponent(LightQueryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
