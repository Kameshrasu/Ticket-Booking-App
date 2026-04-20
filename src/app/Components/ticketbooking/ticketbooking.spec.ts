import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ticketbooking } from './ticketbooking';

describe('Ticketbooking', () => {
  let component: Ticketbooking;
  let fixture: ComponentFixture<Ticketbooking>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ticketbooking],
    }).compileComponents();

    fixture = TestBed.createComponent(Ticketbooking);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
