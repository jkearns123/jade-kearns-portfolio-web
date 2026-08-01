export interface Education {
  publicId: string;
  institution: string;
  qualification: string;
  fieldOfStudy: string;
  location: string;
  startYear: number | null;
  endYear: number | null;
  currentStudy: boolean;
  description: string;
  displayOrder: number;
}
