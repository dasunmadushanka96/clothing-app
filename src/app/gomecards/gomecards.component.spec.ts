import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GomecardsComponent } from './gomecards.component';

describe('GomecardsComponent', () => {
  let component: GomecardsComponent;
  let fixture: ComponentFixture<GomecardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GomecardsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GomecardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
