import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { SupportingDocument, SupportingDocumentType } from '../models/supporting-document.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SupportingDocumentService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = '/api/supporting-documents';

  getSupportingDocuments(
    documentType?: SupportingDocumentType
  ): Observable<SupportingDocument[]> {
    let params = new HttpParams();

    if (documentType) {
      params = params.set('documentType', documentType);
    }

    return this.http.get<SupportingDocument[]>(
      this.endpoint,
      { params }
    );
  }

  getFileUrl(publicId: string): string {
    return `${this.endpoint}/${publicId}/file`;
  }
}
