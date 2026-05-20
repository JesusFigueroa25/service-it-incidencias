import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatusNew } from './status-new';

describe('StatusNew', () => {
  let component: StatusNew;
  let fixture: ComponentFixture<StatusNew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StatusNew],
    }).compileComponents();

    fixture = TestBed.createComponent(StatusNew);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
