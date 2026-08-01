import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CardModule } from 'primeng/card';
import { PortfolioProfileService } from '../../core/services/portfolio-profile.service';
import { PortfolioProfile } from '../../core/models/portfolio-profile.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ExperienceService } from '../../core/services/experience.service';

@Component({
  selector: 'app-about',
  imports: [CardModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent implements OnInit {
  private readonly portfolioProfileService =
    inject(PortfolioProfileService);

  private readonly experienceService =
    inject(ExperienceService);

  private readonly destroyRef = inject(DestroyRef);

  protected readonly profile =
    signal<PortfolioProfile | null>(null);

  protected readonly yearsOfExperience =
    signal<number | null>(null);

  protected readonly systemAnalystYears =
    signal<number | null>(null);

  protected readonly loading = signal(true);

  protected readonly loadError =
    signal<string | null>(null);

  ngOnInit(): void {
    this.loadProfile();
    this.loadExperienceYears();
  }

  private loadProfile(): void {
    this.portfolioProfileService
      .getProfile()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (profile) => {
          this.profile.set(profile);
          this.loading.set(false);
        },
        error: (error: unknown) => {
          console.error(
            'Unable to load portfolio profile',
            error
          );

          this.loadError.set(
            'The profile information could not be loaded.'
          );

          this.loading.set(false);
        },
      });
  }

  private loadExperienceYears(): void {
    this.experienceService
      .getYearsOfExperience()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.yearsOfExperience.set(response.yearsOfExperience);
        },
        error: (error: unknown) => {
          console.error(
            'Unable to load total experience years',
            error
          );
        },
      });

    this.experienceService
      .getSystemAnalystYearsOfExperience()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.systemAnalystYears.set(response.yearsOfExperience);
        },
        error: (error: unknown) => {
          console.error(
            'Unable to load system analyst years',
            error
          );
        },
      });
  }
}
