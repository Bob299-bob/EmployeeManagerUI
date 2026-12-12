import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagementQueries } from './management-queries';

describe('ManagementQueries', () => {
  let component: ManagementQueries;
  let fixture: ComponentFixture<ManagementQueries>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManagementQueries]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManagementQueries);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
