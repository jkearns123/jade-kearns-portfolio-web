import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TagModule } from 'primeng/tag';
import { EducationService } from '../../core/services/education.service';
import { Education } from '../../core/models/education.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [
    ButtonModule,
    MessageModule,
    ProgressSpinnerModule,
    TagModule
  ],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
})
export class EducationComponent {
  private readonly educationService = inject(EducationService);
  private readonly destroyRef = inject(DestroyRef);

  readonly educationEntries = signal<Education[]>([]);
  readonly loading = signal(true);
  readonly errorMessage = signal<string | null>(null);

  constructor() {
    this.loadEducation();
  }

  loadEducation(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.educationService
      .getEducation()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (entries) => {
          const sortedEntries = [...entries].sort(
            (first, second) =>
              first.displayOrder - second.displayOrder
          );

          this.educationEntries.set(sortedEntries);
          this.loading.set(false);
        },
        error: () => {
          this.errorMessage.set(
            'Education information could not be loaded.'
          );
          this.loading.set(false);
        }
      });
  }

  getCompletionYear(entry: Education): string {
    if (entry.currentStudy) {
      return 'Current';
    }

    return entry.endYear?.toString() ?? '—';
  }
}
