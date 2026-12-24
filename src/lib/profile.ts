import { TEXTS_GENERAL } from '@/lib/texts.ts';
import type { ProfessionalExperience, Skill } from '@/lib/types/profile.ts';

export const EXPERIENCE_START = new Date('2023-11-01T00:00:00Z');

export const SKILLS: Skill[] = [
    { id: 'firewall', name: TEXTS_GENERAL.skills.firewall.name },
    { id: 'waf-seg', name: TEXTS_GENERAL.skills.wafSeg.name },
    { id: 'linux', name: TEXTS_GENERAL.skills.linux.name },
    { id: 'windows', name: TEXTS_GENERAL.skills.windows.name },
    { id: 'endpoint', name: TEXTS_GENERAL.skills.endpoint.name },
    { id: 'pentesting', name: TEXTS_GENERAL.skills.pentesting.name },
    { id: 'siem', name: TEXTS_GENERAL.skills.siem.name },
    { id: 'wireshark', name: TEXTS_GENERAL.skills.wireshark.name },
    { id: 'forensics', name: TEXTS_GENERAL.skills.forensics.name },
    { id: 'bash', name: TEXTS_GENERAL.skills.bash.name },
    { id: 'powershell', name: TEXTS_GENERAL.skills.powershell.name },
];

export const PROFESSIONAL_EXPERIENCE: ProfessionalExperience = [
    TEXTS_GENERAL.experience.gobierno,
    TEXTS_GENERAL.experience.coordinacion,
    { ...TEXTS_GENERAL.experience.rooms31, href: 'https://31rooms.com/' },
    { ...TEXTS_GENERAL.experience.conexionesTI, href: 'https://www.conexionesti.com/' },
];
