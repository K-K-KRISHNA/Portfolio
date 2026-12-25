// All the words on the site live here. Edit this file to update your portfolio.

export const person = {
  firstName: 'Krishna',
  fullName: 'Kanaka Krishna Keerti',
  experience: '3.5+ years', // keep this the same as the resume
  email: 'kanakakrishnakeerthi@gmail.com',
  phone: '+91 77310 24709',
  whatsapp: 'https://wa.me/917731024709',
  linkedin: 'https://www.linkedin.com/in/krishna-k-k/',
  github: 'https://github.com/K-K-KRISHNA',
  resume: '/resume.pdf',
}

export const about = [
  'I’m a full stack developer based in Hyderabad, India. I build features end to end, from reusable components and role-based dashboards in React and Next.js to REST APIs in NestJS and Express.',
  'I package apps with Docker, automate builds with Jenkins and deploy on AWS. I also built my own CI/CD lab on EC2 to learn how the whole pipeline fits together.',
  'I use Claude, ChatGPT and GitHub Copilot to work faster, and I review and test every change myself before it ships.',
  'Before software, I taught Mathematics to degree students. I have a master’s degree in it from Andhra University.',
]

export const highlights = [
  { value: '99.8 percentile', label: 'in the coding section of TCS NQT 2023' },
  { value: '1st rank', label: 'in AKNU CET 2017, Mathematics' },
]

export const skills = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'Context API', 'Material UI', 'Bootstrap', 'HTML', 'CSS'] },
  { group: 'AI tools', items: ['Claude', 'ChatGPT', 'GitHub Copilot'] },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'REST APIs'] },
  { group: 'Databases', items: ['MongoDB', 'PostgreSQL', 'Firebase'] },
  { group: 'Cloud and DevOps', items: ['AWS EC2', 'CloudFront', 'Docker', 'Jenkins', 'CI/CD pipelines', 'SonarQube', 'Linux', 'Shell scripting'] },
  { group: 'Testing and tools', items: ['Jest', 'React Testing Library', 'Git', 'GitHub', 'Postman'] },
]

export const projects = [
  {
    title: 'Africa Fintech Network',
    company: 'Contenterra',
    summary: 'A website and member platform for a network that brings together fintech associations and companies across Africa. Visitors use it to find organisations and research, members use it to talk to each other, and the network’s own team runs everything from an admin area.',
    features: [
      'Public directories of national fintech associations and fintech companies.',
      'A resource centre for reports, articles and videos, with search and filters by region, country and type.',
      'A member community with groups and discussions, moderated by the network’s team.',
      'An admin area for approving content, managing users and roles, and following activity on the platform.',
      'Available in English and French.',
    ],
    built: [
      'Owned the Resources, Community and User Management modules.',
      'Moving content from the client’s existing website to the new platform, one module at a time.',
    ],
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Jest', 'React Testing Library'],
  },
  {
    title: 'KAI Insure',
    company: 'Contenterra',
    summary: 'An all-in-one system for insurance companies to manage their daily work. Staff create insurance products, sell and renew policies and handle claims in one place, while customers can securely see their own policies.',
    features: [
      'Setting up health, life and vehicle insurance products, each with its own fields, pricing and rules.',
      'The full life of a policy: issuing it, correcting it, renewing it and handling claims.',
      'Commissions, reinsurance and accounting, so the finance side stays in the same system.',
      'Dashboards that show premiums, policies sold and commissions.',
      'Custom roles, so each person sees only what their job needs.',
    ],
    built: [
      'Product creation with custom fields, so admins can set up new insurance products themselves.',
      'Product versioning, so a product can change without breaking the records of policies already sold.',
      'Role-based dashboards at several levels, where super admins create their own roles.',
      'A customised version of the platform for one client.',
    ],
    tags: ['Next.js', 'NestJS', 'MongoDB', 'TypeScript', 'Material UI', 'Context API', 'Razorpay'],
  },
  {
    title: 'Asset Management System',
    company: 'Extended Web App Tech',
    summary: 'An internal tool that helps a company keep track of its equipment, such as laptops, desktops and mobiles. It shows what the company owns, who has each item, and what is due for renewal or return.',
    features: [
      'Employees request the equipment they need and follow the status of each request.',
      'IT staff and managers handle requests, allocations, renewals and returns.',
      'Automatic reminders when an item is due for renewal or return.',
      'Separate views for admins, IT staff, managers and general users.',
    ],
    built: [
      'The request, allocation, renewal and return process.',
      'Role-based access for all four types of user.',
      'Real-time status tracking and automatic notifications, which reduced manual follow-up.',
    ],
    tags: ['React', 'Redux Toolkit', 'TypeScript', 'Material UI', 'Firebase', 'Jest', 'React Testing Library'],
  },
]

export const jobs = [
  {
    company: 'Contenterra Software',
    link: 'https://contenterra.com/',
    role: 'Software Developer',
    dates: 'January 2025 to present',
    points: [
      'Build full stack features for client platforms with Next.js, NestJS, PostgreSQL and MongoDB.',
      'Improve load times and SEO with server rendering, image optimisation and code splitting.',
      'Write Dockerfiles and Jenkins pipelines that deploy to AWS EC2 with CloudFront.',
      'Review pull requests and mentor 3 junior developers.',
    ],
  },
  {
    company: 'Extended Web App Tech',
    link: 'https://www.extwebtech.com/',
    role: 'Junior Software Engineer',
    dates: 'April 2023 to January 2025',
    points: [
      'Built web apps with React, Redux, TypeScript and Firebase, and worked on Node.js and Express services.',
      'Added role-based access so each type of user gets their own features and views.',
      'Integrated Razorpay payments and Google Maps.',
    ],
  },
  {
    company: 'Aditya Degree College and Srinivas Academy, Tuni',
    role: 'Mathematics Lecturer and Technical Trainer',
    dates: '2019 to 2023',
    points: ['Taught Mathematics to degree students, and trained students in MS Office, C and Java.'],
  },
]

export const education = [
  { degree: 'Master of Science, Mathematics', school: 'Andhra University, Visakhapatnam' },
  { degree: 'Bachelor of Science, Mathematics', school: 'Adikavi Nannaya University, Rajamahendravaram' },
]
