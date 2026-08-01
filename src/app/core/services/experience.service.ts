import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Experience, ExperienceYears } from '../models/experience-years.model';

@Injectable({
  providedIn: 'root',
})
export class ExperienceService {
  private readonly http = inject(HttpClient);

  getYearsOfExperience(): Observable<ExperienceYears> {
    return this.http.get<ExperienceYears>(
      '/api/experience/years'
    );
  }

  getSystemAnalystYearsOfExperience():
    Observable<ExperienceYears> {
    return this.http.get<ExperienceYears>(
      '/api/experience/systemanalystyears'
    );
  }

  getExperience(): Observable<Experience[]> {
    return this.http.get<Experience[]>(
      '/api/experience'
    );
  }
}
