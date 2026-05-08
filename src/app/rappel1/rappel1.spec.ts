import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rappel1 } from './rappel1';

describe('Rappel1', () => {
  let component: Rappel1;
  let fixture: ComponentFixture<Rappel1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Rappel1],
    }).compileComponents();

    fixture = TestBed.createComponent(Rappel1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
