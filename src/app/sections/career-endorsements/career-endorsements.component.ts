import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CarouselModule } from 'primeng/carousel';
import { MessageModule } from 'primeng/message';
import { SkeletonModule } from 'primeng/skeleton';
import { TagModule } from 'primeng/tag';
import { SupportingDocumentService } from '../../core/services/supporting-document.service';
import { SupportingDocument } from '../../core/models/supporting-document.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-career-endorsements',
  imports: [
    ButtonModule,
    CarouselModule,
    MessageModule,
    SkeletonModule,
    TagModule
  ],
  templateUrl: './career-endorsements.component.html',
  styleUrl: './career-endorsements.component.scss',
})
export class CareerEndorsementsComponent {
  private readonly supportingDocumentService =
    inject(SupportingDocumentService);

  private readonly destroyRef = inject(DestroyRef);

  readonly endorsements = signal<SupportingDocument[]>([]);
  readonly loading = signal(true);
  readonly errorMessage = signal<string | null>(null);
  readonly currentIndex = signal(0);

  constructor() {
    this.loadEndorsements();
  }

  loadEndorsements(): void {
    this.loading.set(true);
    this.errorMessage.set(null);
    this.currentIndex.set(0);

    this.supportingDocumentService
      .getSupportingDocuments('CAREER_ENDORSEMENT')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (documents: SupportingDocument[]) => {
          const sortedDocuments = [...documents].sort(
            (first, second) =>
              first.displayOrder - second.displayOrder
          );

          this.endorsements.set(sortedDocuments);
          this.loading.set(false);
        },
        error: () => {
          this.errorMessage.set(
            'Career endorsements could not be loaded.'
          );
          this.loading.set(false);
        }
      });
  }

  onPageChange(event: { page?: number }): void {
    this.currentIndex.set(event.page ?? 0);
  }

  openDocument(publicId: string): void {
    const fileUrl =
      this.supportingDocumentService.getFileUrl(publicId);

    window.open(
      fileUrl,
      '_blank',
      'noopener,noreferrer'
    );
  }

  formatPosition(endorsement: SupportingDocument): string {
    return [
      endorsement.issuerTitle,
      endorsement.issuerOrganization
    ]
      .filter(Boolean)
      .join(' · ');
  }

  formatNumber(value: number): string {
    return value.toString().padStart(2, '0');
  }
}
