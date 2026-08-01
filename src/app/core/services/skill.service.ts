import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Skill } from '../models/skill.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SkillService {
  private readonly http = inject(HttpClient);

  getSkills(): Observable<Skill[]> {
    return this.http.get<Skill[]>('/api/skills');
  }
}
