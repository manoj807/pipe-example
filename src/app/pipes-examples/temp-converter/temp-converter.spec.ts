import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TempConverter } from './temp-converter';

describe('TempConverter', () => {
  let component: TempConverter;
  let fixture: ComponentFixture<TempConverter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TempConverter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TempConverter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
