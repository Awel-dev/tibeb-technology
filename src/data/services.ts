export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export const services: Service[] = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    description:
      'End-to-end backend and platform engineering built around your exact business workflows and security standards.',
    iconName: 'Code2',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile App Development',
    description:
      'Responsive iOS and Android applications engineered for low-bandwidth reliability, local payments, and daily scale.',
    iconName: 'Smartphone',
  },
  {
    id: 'web-development',
    title: 'Web Application Development',
    description:
      'Fast, accessible web portals and customer-facing platforms with clean interfaces and modern cloud architecture.',
    iconName: 'Globe',
  },
  {
    id: 'business-systems',
    title: 'Business Management Systems',
    description:
      'Integrated ERP, inventory, HR, and financial reporting systems that unify operations across branches.',
    iconName: 'LayoutDashboard',
  },
  {
    id: 'automation',
    title: 'Business Process Automation',
    description:
      'Replace manual spreadsheets and paper approvals with automated, auditable digital workflows.',
    iconName: 'GitMerge',
  },
  {
    id: 'consulting',
    title: 'Technology Consulting',
    description:
      'Pragmatic architecture reviews, cloud migration roadmaps, and technical advisory for growing teams.',
    iconName: 'MessageSquare',
  },
];
