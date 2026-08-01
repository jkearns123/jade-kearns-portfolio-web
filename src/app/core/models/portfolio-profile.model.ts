export interface PortfolioProfile {
    publicId: string;
    firstName: string;
    lastName: string;
    fullName: string;
    professionalTitle: string;
    headline: string;
    professionalSummary: string;
    email: string | null;
    mobileNumber: string | null;
    city: string | null;
    province: string | null;
    country: string | null;
    availableForWork: boolean;
    resumeUrl: string | null;
    linkedInUrl: string | null;
    githubUrl: string | null;
}