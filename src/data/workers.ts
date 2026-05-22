export interface WorkerTemplate {
  id: string;
  role: 'Helper' | 'Salesman' | 'Cashier' | 'Cook' | 'Driver' | 'Accountant' | 'Manager' | 'Security Guard' | 'Mechanic' | 'Electrician' | 'Farm Worker' | 'Delivery Boy' | 'Cleaner' | 'Marketing Agent' | 'Software Developer' | 'HR Manager' | 'Factory Worker' | 'Machine Operator';
  salaryPerDay: number;
  skillLevel: number;
  trustLevel: number;
  productivityBonus: number;
  suitableBusinessTypes: string[]; // e.g. ["Village", "Town", "City", "Tycoon"]
  hireCost: number;
  trainingCost: number;
  risk: number; // 0-100 base risk of theft / errors
  icon: string;
  description: string;
}

export const WORKER_TEMPLATES: WorkerTemplate[] = [
  {
    id: 'wt_helper',
    role: 'Helper',
    salaryPerDay: 150,
    skillLevel: 1,
    trustLevel: 70,
    productivityBonus: 0.05,
    suitableBusinessTypes: ['Village', 'Town'],
    hireCost: 500,
    trainingCost: 200,
    risk: 20,
    icon: 'User',
    description: 'General helping hand for cleaning, lifting, and sorting goods.'
  },
  {
    id: 'wt_cleaner',
    role: 'Cleaner',
    salaryPerDay: 120,
    skillLevel: 1,
    trustLevel: 75,
    productivityBonus: 0.04,
    suitableBusinessTypes: ['Village', 'Town', 'City'],
    hireCost: 400,
    trainingCost: 150,
    risk: 15,
    icon: 'Trash2',
    description: 'Keeps shops neat and clean. Essential for customer satisfaction.'
  },
  {
    id: 'wt_delivery',
    role: 'Delivery Boy',
    salaryPerDay: 200,
    skillLevel: 1,
    trustLevel: 65,
    productivityBonus: 0.08,
    suitableBusinessTypes: ['Village', 'Town', 'City'],
    hireCost: 800,
    trainingCost: 300,
    risk: 25,
    icon: 'Bike',
    description: 'Delivers groceries, milk, and food items directly to buyers.'
  },
  {
    id: 'wt_farm_worker',
    role: 'Farm Worker',
    salaryPerDay: 160,
    skillLevel: 1,
    trustLevel: 80,
    productivityBonus: 0.06,
    suitableBusinessTypes: ['Village'],
    hireCost: 600,
    trainingCost: 250,
    risk: 10,
    icon: 'Sprout',
    description: 'Tills soil, waters crops, and handles heavy tools on farms.'
  },
  {
    id: 'wt_cook',
    role: 'Cook',
    salaryPerDay: 350,
    skillLevel: 2,
    trustLevel: 75,
    productivityBonus: 0.15,
    suitableBusinessTypes: ['Village', 'Town', 'City', 'Tycoon'],
    hireCost: 1500,
    trainingCost: 600,
    risk: 15,
    icon: 'UtensilsCrossed',
    description: 'Prepares delicious dishes for tea stalls, restaurants, or hotel chains.'
  },
  {
    id: 'wt_salesman',
    role: 'Salesman',
    salaryPerDay: 250,
    skillLevel: 2,
    trustLevel: 60,
    productivityBonus: 0.18,
    suitableBusinessTypes: ['Town', 'City'],
    hireCost: 1000,
    trainingCost: 400,
    risk: 30,
    icon: 'BadgeCheck',
    description: 'Persuades clients, increases conversion, and expands sales.'
  },
  {
    id: 'wt_cashier',
    role: 'Cashier',
    salaryPerDay: 300,
    skillLevel: 2,
    trustLevel: 85,
    productivityBonus: 0.10,
    suitableBusinessTypes: ['Town', 'City', 'Tycoon'],
    hireCost: 1200,
    trainingCost: 500,
    risk: 8,
    icon: 'Calculator',
    description: 'Handles daily transactions. Reduces checkout billing lag and disputes.'
  },
  {
    id: 'wt_mechanic',
    role: 'Mechanic',
    salaryPerDay: 350,
    skillLevel: 2,
    trustLevel: 70,
    productivityBonus: 0.12,
    suitableBusinessTypes: ['Village', 'Town', 'City'],
    hireCost: 1500,
    trainingCost: 600,
    risk: 15,
    icon: 'Wrench',
    description: 'Fixes bikes, tractors, scooters, repairs engines, and oil links.'
  },
  {
    id: 'wt_electrician',
    role: 'Electrician',
    salaryPerDay: 320,
    skillLevel: 2,
    trustLevel: 75,
    productivityBonus: 0.11,
    suitableBusinessTypes: ['Village', 'Town', 'City'],
    hireCost: 1400,
    trainingCost: 550,
    risk: 12,
    icon: 'Zap',
    description: 'Troubleshoots wirings, power loads, fans, and electronic gadgets.'
  },
  {
    id: 'wt_marketing_agent',
    role: 'Marketing Agent',
    salaryPerDay: 400,
    skillLevel: 2,
    trustLevel: 65,
    productivityBonus: 0.20,
    suitableBusinessTypes: ['Town', 'City', 'Tycoon'],
    hireCost: 1800,
    trainingCost: 700,
    risk: 25,
    icon: 'Megaphone',
    description: 'Distributes leaflets, runs digital campaigns, and lists customers.'
  },
  {
    id: 'wt_driver',
    role: 'Driver',
    salaryPerDay: 400,
    skillLevel: 2,
    trustLevel: 70,
    productivityBonus: 0.14,
    suitableBusinessTypes: ['Village', 'Town', 'City', 'Tycoon'],
    hireCost: 1600,
    trainingCost: 600,
    risk: 22,
    icon: 'Navigation',
    description: 'Drives pickup vans, trucks, loaders, or luxury rental fleets safely.'
  },
  {
    id: 'wt_factory_worker',
    role: 'Factory Worker',
    salaryPerDay: 220,
    skillLevel: 2,
    trustLevel: 75,
    productivityBonus: 0.08,
    suitableBusinessTypes: ['City', 'Tycoon'],
    hireCost: 900,
    trainingCost: 350,
    risk: 18,
    icon: 'Hammer',
    description: 'Works assembly lines, seals packages, and performs bulk jobs.'
  },
  {
    id: 'wt_machine_operator',
    role: 'Machine Operator',
    salaryPerDay: 380,
    skillLevel: 3,
    trustLevel: 80,
    productivityBonus: 0.15,
    suitableBusinessTypes: ['Village', 'City', 'Tycoon'],
    hireCost: 1700,
    trainingCost: 600,
    risk: 12,
    icon: 'Cpu',
    description: 'Controls heavy rice mill machinery, lathe machines, and generators.'
  },
  {
    id: 'wt_accountant',
    role: 'Accountant',
    salaryPerDay: 600,
    skillLevel: 3,
    trustLevel: 90,
    productivityBonus: 0.15,
    suitableBusinessTypes: ['Town', 'City', 'Tycoon'],
    hireCost: 2500,
    trainingCost: 1000,
    risk: 5,
    icon: 'Table',
    description: 'Handles ledger sheets and taxes. Drastically cuts audit losses and costs.'
  },
  {
    id: 'wt_security_guard',
    role: 'Security Guard',
    salaryPerDay: 280,
    skillLevel: 2,
    trustLevel: 88,
    productivityBonus: 0.05,
    suitableBusinessTypes: ['Village', 'Town', 'City', 'Tycoon'],
    hireCost: 1100,
    trainingCost: 400,
    risk: 5,
    icon: 'ShieldAlert',
    description: 'Guards premises with security rods. Prevents break-ins and theft.'
  },
  {
    id: 'wt_software_developer',
    role: 'Software Developer',
    salaryPerDay: 1200,
    skillLevel: 4,
    trustLevel: 75,
    productivityBonus: 0.25,
    suitableBusinessTypes: ['City', 'Tycoon'],
    hireCost: 5000,
    trainingCost: 2000,
    risk: 15,
    icon: 'Terminal',
    description: 'Writes clean code, deploys clouds. Core developer for IT/App projects.'
  },
  {
    id: 'wt_hr_manager',
    role: 'HR Manager',
    salaryPerDay: 800,
    skillLevel: 3,
    trustLevel: 85,
    productivityBonus: 0.16,
    suitableBusinessTypes: ['City', 'Tycoon'],
    hireCost: 3500,
    trainingCost: 1200,
    risk: 8,
    icon: 'Users',
    description: 'Coordinates schedules, resolves worker disputes, and cuts training costs.'
  },
  {
    id: 'wt_manager',
    role: 'Manager',
    salaryPerDay: 1000,
    skillLevel: 4,
    trustLevel: 82,
    productivityBonus: 0.22,
    suitableBusinessTypes: ['Town', 'City', 'Tycoon'],
    hireCost: 4500,
    trainingCost: 1500,
    risk: 10,
    icon: 'Briefcase',
    description: 'Oversees whole business operations, boosts productivity, and reduces risk.'
  }
];

export const INDIAN_NAMES = [
  'Ramesh Kumar', 'Suresh Prasad', 'Rajesh Sharma', 'Amit Singh', 'Sunita Devi',
  'Priya Patel', 'Vikram Rathore', 'Sandeep Verma', 'Anil Gupta', 'Meena Kumari',
  'Dinesh Yadav', 'Sanjay Chaudhury', 'Pooja Sharma', 'Vijay Iyer', 'Siddharth Nair',
  'Neha Das', 'Alok Mishra', 'Manoj Tiwari', 'Karan Johar', 'Deepak Chawla',
  'Harish Mehta', 'Pradeep Joshi', 'Kanti Patel', 'Kiran Bedi', 'Rahul Khanna',
  'Jyoti Swarup', 'Gaurav Sen', 'Sonali Bandre', 'Rajiv Gandhi', 'Arvind Deshmukh'
];

export const getRandomIndianName = (): string => {
  const index = Math.floor(Math.random() * INDIAN_NAMES.length);
  return INDIAN_NAMES[index];
};
