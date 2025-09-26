import type { Transaction, Appointment } from '@/lib/types';

export const transactions: Transaction[] = [
  { id: '1', type: 'revenue', category: 'Product Sale', amount: 1200, date: '2024-07-15', description: 'Sale of 10 units of Product A' },
  { id: '2', type: 'expense', category: 'Supplies', amount: 150, date: '2024-07-14', description: 'Office supplies from Staples' },
  { id: '3', type: 'revenue', category: 'Service', amount: 2500, date: '2024-07-12', description: 'Consulting services for Client B' },
  { id: '4', type: 'expense', category: 'Software', amount: 49.99, date: '2024-07-10', description: 'Monthly Adobe subscription' },
  { id: '5', type: 'revenue', category: 'Product Sale', amount: 850, date: '2024-07-08', description: 'Sale of 5 units of Product C' },
  { id: '6', type: 'expense', category: 'Utilities', amount: 220, date: '2024-07-05', description: 'Electricity bill' },
  { id: '7', type: 'expense', category: 'Rent', amount: 1500, date: '2024-07-01', description: 'Monthly office rent' },
  { id: '8', type: 'revenue', category: 'Service', amount: 1800, date: '2024-06-28', description: 'Web development for Client D' },
  { id: '9', type: 'expense', category: 'Marketing', amount: 300, date: '2024-06-25', description: 'Google Ads campaign' },
  { id: '10', type: 'revenue', category: 'Product Sale', amount: 2100, date: '2024-06-20', description: 'Bulk order for Product A' },
];


export const appointments: Appointment[] = [
    { 
        id: 'A1', 
        title: 'Project Kickoff with Acme Inc.', 
        date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0], 
        time: '10:00 AM',
        details: 'Initial meeting to discuss project scope, deliverables, and timeline for the new marketing campaign. Attendees: John Doe (BizCentral), Jane Smith (Acme Inc.). Agenda: Introductions, project overview, Q&A.'
    },
    { 
        id: 'A2', 
        title: 'Quarterly Review with Client B', 
        date: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString().split('T')[0], 
        time: '2:00 PM',
        details: 'Review Q2 performance and plan for Q3. Discuss recent service feedback and opportunities for expansion. Need to prepare performance metrics report beforehand.'
    },
    { 
        id: 'A3', 
        title: 'Team Sync-up', 
        date: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString().split('T')[0], 
        time: '9:00 AM',
        details: 'Weekly team meeting to align on priorities, discuss blockers, and share updates on ongoing tasks.'
    },
     { 
        id: 'A4', 
        title: 'Supplier Negotiation', 
        date: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString().split('T')[0], 
        time: '11:00 AM',
        details: 'Meeting with our main paper supplier to negotiate pricing for the next fiscal year. Goal is to achieve a 10% cost reduction.'
    },
];
