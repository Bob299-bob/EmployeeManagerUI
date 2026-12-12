import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QueryCreate } from './query-create';

describe('QueryCreate', () => {
  let component: QueryCreate;
  let fixture: ComponentFixture<QueryCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QueryCreate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QueryCreate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
