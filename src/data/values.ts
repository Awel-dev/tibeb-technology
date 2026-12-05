export interface Value {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export const values: Value[] = [
  {
    id: 'wisdom',
    title: 'Wisdom',
    description: 'Understand the problem before choosing the technology.',
    iconName: 'Brain',
  },
  {
    id: 'innovation',
    title: 'Innovation',
    description: 'Look for useful, thoughtful ways to improve how work gets done.',
    iconName: 'Lightbulb',
  },
  {
    id: 'partnership',
    title: 'Partnership',
    description: 'Work collaboratively with clients and understand their needs.',
    iconName: 'Handshake',
  },
  {
    id: 'growth',
    title: 'Growth',
    description: 'Create solutions that can adapt as businesses develop.',
    iconName: 'TrendingUp',
  },
  {
    id: 'ethiopian-heritage',
    title: 'Ethiopian Heritage',
    description: 'Build with pride in our roots and an open view of the future.',
    iconName: 'Star',
  },
  {
    id: 'reliability',
    title: 'Reliability',
    description: 'Value dependable, maintainable and useful software.',
    iconName: 'Shield',
  },
];
