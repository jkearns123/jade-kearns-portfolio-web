export type SupportingDocumentType =
  | 'CAREER_ENDORSEMENT'
  | 'DIPLOMA'
  | 'CERTIFICATE'
  | 'ACADEMIC_RECORD'
  | 'REFERENCE_LETTER'
  | 'AWARD'
  | 'OTHER';

export interface SupportingDocument {
  publicId: string;
  documentType: SupportingDocumentType;
  title: string;
  summary: string;
  issuerName: string;
  issuerTitle: string;
  issuerOrganization: string;
  fileName: string;
  contentType: string;
  displayOrder: number;
}