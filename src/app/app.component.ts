import { Component } from '@angular/core';
import { RobotGridComponent } from './components/robot-grid/robot-grid.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RobotGridComponent],
  template: `
    <h1 style="text-align:center">Robot Controller UI</h1>
    <app-robot-grid></app-robot-grid>
  `
})
export class AppComponent {}
