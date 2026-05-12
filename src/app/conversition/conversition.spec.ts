import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Conversition } from './conversition';

describe('Conversition', () => {
  let component: Conversition;
  let fixture: ComponentFixture<Conversition>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Conversition]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Conversition);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
