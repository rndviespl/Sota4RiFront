import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardWorkShiftComponent } from './card-work-shift.component';

describe('CardWorkShiftComponent', () => {
  let component: CardWorkShiftComponent;
  let fixture: ComponentFixture<CardWorkShiftComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardWorkShiftComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardWorkShiftComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
