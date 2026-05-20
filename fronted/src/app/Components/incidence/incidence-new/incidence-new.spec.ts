import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncidenceNew } from './incidence-new';

describe('IncidenceNew', () => {
  let component: IncidenceNew;
  let fixture: ComponentFixture<IncidenceNew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IncidenceNew],
    }).compileComponents();

    fixture = TestBed.createComponent(IncidenceNew);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
