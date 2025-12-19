import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RobotGridComponent } from './robot-grid.component';

describe('RobotGridComponent', () => {
  let component: RobotGridComponent;
  let fixture: ComponentFixture<RobotGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RobotGridComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RobotGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
