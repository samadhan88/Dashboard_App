import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuatationComponent } from './quatation.component';

describe('QuatationComponent', () => {
  let component: QuatationComponent;
  let fixture: ComponentFixture<QuatationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuatationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuatationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
