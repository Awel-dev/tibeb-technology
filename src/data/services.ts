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
      'Business-focused systems designed around specific workflows and operational needs.',
    iconName: 'Code2',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Application Development',
    description:
      'Mobile experiences that help customers, employees and business owners interact with services.',
    iconName: 'Smartphone',
  },
  {
    id: 'business-systems',
    title: 'Business Management Systems',
    description:
      'Tools that help organize day-to-day activities, information and business processes.',
    iconName: 'LayoutDashboard',
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'Websites and browser-based applications for business communication and operations.',
    iconName: 'Globe',
  },
  {
    id: 'automation',
    title: 'Automation & Digital Solutions',
    description:
      'Practical digital workflows that can reduce repetitive manual work and improve consistency.',
    iconName: 'Zap',
  },
];
