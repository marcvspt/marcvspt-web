export interface Skill {
    id: string;
    name: string;
}

export interface ProfessionalExperienceItem {
    occupation: string;
    description: string;
    time: string;
    company: string;
    href?: string;
}

export type ProfessionalExperience = readonly ProfessionalExperienceItem[];
