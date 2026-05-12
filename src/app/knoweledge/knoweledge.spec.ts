import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Knoweledge } from './knoweledge';

describe('Knoweledge', () => {
  let component: Knoweledge;
  let fixture: ComponentFixture<Knoweledge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Knoweledge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Knoweledge);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
