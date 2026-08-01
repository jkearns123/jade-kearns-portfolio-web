import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TimelineModule } from 'primeng/timeline';
import { Experience } from '../../core/models/experience-years.model';
import { ExperienceService } from '../../core/services/experience.service';

interface WorkExperience {
  publicId: string;
  jobTitle: string;
  company: string;
  location: string | null;
  startYear: string;
  endYear: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-experience',
  imports: [TimelineModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  
  private readonly experienceService = inject(ExperienceService);
  private readonly destroyRef = inject(DestroyRef);

  private readonly experiences = signal<WorkExperience[]>([]);

  protected readonly loading = signal(true);
  protected readonly loadError = signal<string | null>(null);

  protected readonly recentExperiences = computed(() =>
    this.experiences().slice(0, 4)
  );

  protected readonly earlierExperiences = computed(() =>
    this.experiences().slice(4)
  );

  ngOnInit(): void {
    this.experienceService
      .getExperience()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (experiences) => {
          const workExperiences = [...experiences]
            .sort(
              (first, second) =>
                first.displayOrder - second.displayOrder
            )
            .map((experience) =>
              this.toWorkExperience(experience)
            );

          this.experiences.set(workExperiences);
          this.loading.set(false);
        },
        error: (error: unknown) => {
          console.error(
            'Unable to load work experience',
            error
          );

          this.loadError.set(
            'The work experience could not be loaded.'
          );

          this.loading.set(false);
        },
      });
  }

  private toWorkExperience(
    experience: Experience
  ): WorkExperience {
    return {
      publicId: experience.publicId,
      jobTitle: experience.jobTitle,
      company: experience.companyName,
      location: experience.location,
      startYear: experience.startYear.toString(),
      endYear: experience.currentPosition
        ? 'Current'
        : experience.endYear?.toString() ?? '',
      description: experience.description,
      icon: 'pi pi-briefcase',
    };
  }
}
