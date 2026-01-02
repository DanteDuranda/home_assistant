import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Asd } from './asd';

describe('Asd', () => {
  let component: Asd;
  let fixture: ComponentFixture<Asd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
