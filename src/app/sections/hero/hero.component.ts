import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { PortfolioProfileService } from '../../core/services/portfolio-profile.service';
import { PortfolioProfile } from '../../core/models/portfolio-profile.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-hero',
  imports: [ButtonModule, TagModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements OnInit {
  private readonly portfolioProfileService =
    inject(PortfolioProfileService);

  private readonly destroyRef = inject(DestroyRef);

  protected readonly profile =
    signal<PortfolioProfile | null>(null);

  protected readonly loading = signal(true);

  protected readonly loadError =
    signal<string | null>(null);

  protected readonly profileImageUrl =
    this.portfolioProfileService.getProfileImageUrl();

  ngOnInit(): void {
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
            'The portfolio profile could not be loaded.'
          );

          this.loading.set(false);
        },
      });
  }

  protected scrollTo(sectionId: string): void {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  openGitHub(): void {
  window.open(
    this.profile()?.githubUrl ?? '',
    '_blank',
    'noopener,noreferrer'
  );
}
}
