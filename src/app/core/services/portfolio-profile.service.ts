import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PortfolioProfile } from '../models/portfolio-profile.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class PortfolioProfileService {

  private readonly http = inject(HttpClient);

  getProfile(): Observable<PortfolioProfile> {
    return this.http.get<PortfolioProfile>('/api/profile');
  }

  getProfileImageUrl(): string {
    return '/api/profile/image';
  }
}
