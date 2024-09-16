import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinalContestComponent } from './final-contest.component';

describe('FinalContestComponent', () => {
  let component: FinalContestComponent;
  let fixture: ComponentFixture<FinalContestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinalContestComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FinalContestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
