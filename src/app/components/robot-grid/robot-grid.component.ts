import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type ObstacleType = 'Rock' | 'Hole' | 'Spinner';

interface Obstacle {
  x: number;
  y: number;
  type: ObstacleType;
  exit?: { x: number; y: number };
  rotation?: number;
}

@Component({
  selector: 'app-robot-grid',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './robot-grid.component.html',
  styleUrls: ['./robot-grid.component.css']
})
export class RobotGridComponent {
  gridSize = 10;

  robotX = 0;
  robotY = 0;
  directionIndex = 0;
  directions = ['North', 'East', 'South', 'West'];

  commands = '';
  path: { x: number; y: number }[] = [];
  obstacles: Obstacle[] = [];

  constructor() {
    this.reset();
  }

  /* ---------------- RESET ---------------- */
  reset() {
    this.robotX = 0;
    this.robotY = 0;
    this.directionIndex = 0;
    this.commands = '';
    this.path = [{ x: 0, y: 0 }];

    this.generateRandomObstacles();
  }

  /* ---------------- RANDOM OBSTACLES ---------------- */
  generateRandomObstacles() {
    this.obstacles = [];

    const rockCount = this.random(2, 5);
    const holeCount = this.random(1, 3);
    const spinnerCount = this.random(1, 3);

    this.addObstacles('Rock', rockCount);
    this.addObstacles('Hole', holeCount);
    this.addObstacles('Spinner', spinnerCount);
  }

  addObstacles(type: ObstacleType, count: number) {
    let added = 0;

    while (added < count) {
      const x = this.random(0, this.gridSize - 1);
      const y = this.random(0, this.gridSize - 1);

      // Avoid robot start & duplicates
      if ((x === 0 && y === 0) || this.getObstacle(x, y)) continue;

      const obstacle: Obstacle = { x, y, type };

      if (type === 'Hole') {
        obstacle.exit = this.randomExit(x, y);
      }

      if (type === 'Spinner') {
        obstacle.rotation = [90, 180, 270][this.random(0, 2)];
      }

      this.obstacles.push(obstacle);
      added++;
    }
  }

  randomExit(excludeX: number, excludeY: number) {
    let x = 0, y = 0;
    do {
      x = this.random(0, this.gridSize - 1);
      y = this.random(0, this.gridSize - 1);
    } while (x === excludeX && y === excludeY);
    return { x, y };
  }

  random(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /* ---------------- ROBOT EXECUTION ---------------- */
  run() {
    const input = this.commands.toUpperCase().trim();

    for (const cmd of input) {
      if (cmd === 'L') this.turnLeft();
      if (cmd === 'R') this.turnRight();
      if (cmd === 'F') this.moveForward();
    }
  }

  turnLeft() {
    this.directionIndex = (this.directionIndex + 3) % 4;
  }

  turnRight() {
    this.directionIndex = (this.directionIndex + 1) % 4;
  }

  moveForward() {
    let x = this.robotX;
    let y = this.robotY;

    if (this.direction === 'North') y++;
    if (this.direction === 'South') y--;
    if (this.direction === 'East') x++;
    if (this.direction === 'West') x--;

    if (x < 0 || y < 0 || x >= this.gridSize || y >= this.gridSize) return;

    const obstacle = this.getObstacle(x, y);
    if (obstacle?.type === 'Rock') return;

    this.robotX = x;
    this.robotY = y;

    if (obstacle?.type === 'Hole' && obstacle.exit) {
      this.robotX = obstacle.exit.x;
      this.robotY = obstacle.exit.y;
    }

    if (obstacle?.type === 'Spinner' && obstacle.rotation) {
      this.directionIndex =
        (this.directionIndex + obstacle.rotation / 90) % 4;
    }

    this.path.push({ x: this.robotX, y: this.robotY });
  }

  /* ---------------- HELPERS ---------------- */
  getObstacle(x: number, y: number) {
    return this.obstacles.find(o => o.x === x && o.y === y);
  }

  get direction() {
    return this.directions[this.directionIndex];
  }

  isRobot(x: number, y: number) {
    return this.robotX === x && this.robotY === y;
  }

  isPath(x: number, y: number) {
    return this.path.some(p => p.x === x && p.y === y);
  }
}
