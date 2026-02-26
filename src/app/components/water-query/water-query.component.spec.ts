import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaterQueryComponent } from './water-query.component';

describe('WaterQueryComponent', () => {
  let component: WaterQueryComponent;
  let fixture: ComponentFixture<WaterQueryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WaterQueryComponent]
    });
    fixture = TestBed.createComponent(WaterQueryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
