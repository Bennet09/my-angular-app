import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrizePage } from './prize-page';

describe('PrizePage', () => {
  let component: PrizePage;
  let fixture: ComponentFixture<PrizePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrizePage],
    }).compileComponents();

    fixture = TestBed.createComponent(PrizePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
