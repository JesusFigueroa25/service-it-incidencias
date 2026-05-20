import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicalNew } from './technical-new';

describe('TechnicalNew', () => {
  let component: TechnicalNew;
  let fixture: ComponentFixture<TechnicalNew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TechnicalNew],
    }).compileComponents();

    fixture = TestBed.createComponent(TechnicalNew);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
