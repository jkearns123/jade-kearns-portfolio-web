import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { PortfolioProfileService } from '../../core/services/portfolio-profile.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent implements OnInit {
  private readonly viewportScroller = inject(ViewportScroller);

  private readonly portfolioProfileService =
    inject(PortfolioProfileService);

  private readonly destroyRef = inject(DestroyRef);

  protected readonly currentYear = new Date().getFullYear();

  protected readonly emailAddress =
    signal<string | null>(null);

  protected readonly linkedInUrl =
    signal<string | null>(null);

  protected readonly githubUrl =
    signal<string | null>(null);

  protected readonly emailHref = computed(() => {
    const email = this.emailAddress();

    return email
      ? `mailto:${email}?subject=Portfolio%20enquiry`
      : null;
  });

  ngOnInit(): void {
    this.portfolioProfileService
      .getProfile()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (profile) => {
          this.emailAddress.set(profile.email);
          this.linkedInUrl.set(profile.linkedInUrl);
          this.githubUrl.set(profile.githubUrl);
        },
        error: (error: unknown) => {
          console.error(
            'Unable to load the footer contact details',
            error
          );
        },
      });
  }

  scrollToTop(): void {
    this.viewportScroller.scrollToPosition([0, 0]);
  }
}
