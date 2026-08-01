import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { PortfolioProfileService } from '../../core/services/portfolio-profile.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-github-showcase',
  imports: [],
  templateUrl: './github-showcase.component.html',
  styleUrl: './github-showcase.component.scss',
})
export class GithubShowcaseComponent implements OnInit {
  private readonly portfolioProfileService =
    inject(PortfolioProfileService);

  private readonly destroyRef = inject(DestroyRef);

  protected readonly githubUrl =
    signal<string | null>(null);

  ngOnInit(): void {
    this.portfolioProfileService
      .getProfile()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({

        next: (profile) => {
          this.githubUrl.set(profile.githubUrl);
        },
        error: (error: unknown) => {
          console.error(
            'Unable to load the GitHub URL',
            error
          );
        },
      });
  }
}
