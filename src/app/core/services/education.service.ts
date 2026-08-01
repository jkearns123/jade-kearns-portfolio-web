import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Education } from '../models/education.model';

@Injectable({
  providedIn: 'root',
})
export class EducationService {
  private readonly http = inject(HttpClient);

  getEducation(): Observable<Education[]> {
    return this.http.get<Education[]>('/api/education');
  }
}
