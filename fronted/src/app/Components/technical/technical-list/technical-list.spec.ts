import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicalList } from './technical-list';

describe('TechnicalList', () => {
  let component: TechnicalList;
  let fixture: ComponentFixture<TechnicalList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TechnicalList],
    }).compileComponents();

    fixture = TestBed.createComponent(TechnicalList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
