import { Position } from './position.model';
import { Obstacle } from './obstacle.model';

export interface RobotResult {
  finalPosition: Position;
  finalDirection: string;
  path: Position[];
  obstacles: Obstacle[];
  gridWidth: number;
  gridHeight: number;
}
