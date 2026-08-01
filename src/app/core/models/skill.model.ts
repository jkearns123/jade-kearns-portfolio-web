export type SkillType = 'TECHNICAL' | 'SOFT';

export interface Skill {
  publicId: string;
  name: string;
  skillType: SkillType;
  description: string;
  featured: boolean;
  displayOrder: number;
}

export interface DisplaySkill extends Skill {
  icon: string;
}