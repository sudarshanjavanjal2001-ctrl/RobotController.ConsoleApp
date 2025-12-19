import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RobotResult } from '../models/robot-result.model';

@Injectable({ providedIn: 'root' })
export class RobotService {
  private apiUrl = 'https://localhost:5001/api/robot/execute';

  constructor(private http: HttpClient) {}

  run(commands: string) {
    return this.http.post<RobotResult>(
      this.apiUrl,
      commands,
      { headers: { 'Content-Type': 'application/json' } }
    );
  }
}
