import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImportentPipes } from './importent-pipes';

describe('ImportentPipes', () => {
  let component: ImportentPipes;
  let fixture: ComponentFixture<ImportentPipes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ImportentPipes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImportentPipes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
