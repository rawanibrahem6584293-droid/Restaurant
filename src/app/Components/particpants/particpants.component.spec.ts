import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParticpantsComponent } from './particpants.component';

describe('ParticpantsComponent', () => {
  let component: ParticpantsComponent;
  let fixture: ComponentFixture<ParticpantsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParticpantsComponent]
    });
    fixture = TestBed.createComponent(ParticpantsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
