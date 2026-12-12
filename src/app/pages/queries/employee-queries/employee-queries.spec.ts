import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeQueries } from './employee-queries';

describe('EmployeeQueries', () => {
  let component: EmployeeQueries;
  let fixture: ComponentFixture<EmployeeQueries>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeQueries]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeQueries);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
