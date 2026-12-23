export interface Skill {
    id: string;
    name: string;
    percentage: number;
}

export interface ProfessionalExperienceItem {
    occupation: string;
    description: string;
    time: string;
    company: string;
    href?: string;
}

export type ProfessionalExperience = readonly ProfessionalExperienceItem[];
