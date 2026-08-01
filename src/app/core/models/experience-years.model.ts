export interface ExperienceYears {
     yearsOfExperience: number;
}

export interface Experience {
  publicId: string;
  jobTitle: string;
  companyName: string;
  location: string | null;
  startYear: number;
  startMonth: number | null;
  endYear: number | null;
  endMonth: number | null;
  currentPosition: boolean;
  description: string;
  displayOrder: number;
}
