import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reusuable } from './reusuable';

describe('Reusuable', () => {
  let component: Reusuable;
  let fixture: ComponentFixture<Reusuable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reusuable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Reusuable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
