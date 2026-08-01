import { DecimalPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { catchError, finalize, map, of } from 'rxjs';
import { SkillService } from '../../core/services/skill.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

interface SkillResponse {
  publicId: string;
  name: string;
  skillType: 'TECHNICAL' | 'SOFT';
  description: string;
  featured: boolean;
  displayOrder: number;
}

interface DisplaySkill extends SkillResponse {
  icon: string;
}

@Component({
  selector: 'app-skills',
  imports: [DecimalPipe],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent  implements OnInit{
  private readonly skillService = inject(SkillService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly skills = signal<DisplaySkill[]>([]);
  protected readonly loading = signal(true);
  protected readonly loadFailed = signal(false);

  private readonly skillIcons: Record<string, string> = {
    'Systems Analysis': 'pi pi-sitemap',
    'Requirements Engineering': 'pi pi-file-edit',
    Java: 'devicon-java-plain',
    'Spring Boot': 'devicon-spring-original',
    Angular: 'devicon-angular-plain',
    TypeScript: 'devicon-typescript-plain',
    'REST API Design': 'pi pi-code',
    PostgreSQL: 'devicon-postgresql-plain',
    Liquibase: 'pi pi-database',
    Docker: 'devicon-docker-plain',
  };

  ngOnInit(): void {
    this.loadSkills();
  }

  private loadSkills(): void {
    this.loadFailed.set(false);
    this.loading.set(true);

    this.skillService
      .getSkills()
      .pipe(
        map((skills) =>
          skills
            .filter(
              (skill) =>
                skill.skillType === 'TECHNICAL' &&
                skill.featured
            )
            .sort(
              (first, second) =>
                first.displayOrder - second.displayOrder
            )
            .map((skill): DisplaySkill => ({
              ...skill,
              icon:
                this.skillIcons[skill.name] ??
                'pi pi-cog',
            }))
        ),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe({
        next: (skills) => {
          this.skills.set(skills);
        },
        error: (error: unknown) => {
          console.error('Unable to load skills', error);
          this.loadFailed.set(true);
          this.skills.set([]);
        },
      });
  }
}
