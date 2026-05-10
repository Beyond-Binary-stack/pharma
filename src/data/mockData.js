import { addDays, subDays } from 'date-fns';

export const categories = [
  'Antibiotics',
  'Painkillers',
  'Vitamins',
  'Supplements',
  'Antiseptics',
  'Cardiovascular',
  'Dermatology'
];

export const mockMedicines = [
  {
    id: '1',
    name: 'Amoxicillin 500mg',
    category: 'Antibiotics',
    quantity: 120,
    price: 15.50,
    expiryDate: addDays(new Date(), 180).toISOString(),
    status: 'In Stock'
  },
  {
    id: '2',
    name: 'Paracetamol 500mg',
    category: 'Painkillers',
    quantity: 450,
    price: 5.25,
    expiryDate: addDays(new Date(), 400).toISOString(),
    status: 'In Stock'
  },
  {
    id: '3',
    name: 'Vitamin D3 2000IU',
    category: 'Vitamins',
    quantity: 15,
    price: 22.00,
    expiryDate: addDays(new Date(), 15).toISOString(),
    status: 'Low Stock'
  },
  {
    id: '4',
    name: 'Ibuprofen 400mg',
    category: 'Painkillers',
    quantity: 0,
    price: 8.75,
    expiryDate: subDays(new Date(), 10).toISOString(),
    status: 'Expired'
  },
  {
    id: '5',
    name: 'Omega-3 Fish Oil',
    category: 'Supplements',
    quantity: 85,
    price: 35.00,
    expiryDate: addDays(new Date(), 45).toISOString(),
    status: 'Expiring Soon'
  },
  {
    id: '6',
    name: 'Azithromycin 250mg',
    category: 'Antibiotics',
    quantity: 42,
    price: 28.50,
    expiryDate: addDays(new Date(), 220).toISOString(),
    status: 'In Stock'
  },
  {
    id: '7',
    name: 'Aspirin 81mg',
    category: 'Cardiovascular',
    quantity: 200,
    price: 4.99,
    expiryDate: addDays(new Date(), 365).toISOString(),
    status: 'In Stock'
  },
  {
    id: '8',
    name: 'Betadine Solution',
    category: 'Antiseptics',
    quantity: 5,
    price: 12.00,
    expiryDate: addDays(new Date(), 30).toISOString(),
    status: 'Low Stock'
  },
  {
    id: '9',
    name: 'Loratadine 10mg',
    category: 'Antihistamines',
    quantity: 60,
    price: 18.25,
    expiryDate: addDays(new Date(), 150).toISOString(),
    status: 'In Stock'
  },
  {
    id: '10',
    name: 'Metformin 500mg',
    category: 'Antidiabetic',
    quantity: 180,
    price: 14.00,
    expiryDate: addDays(new Date(), 250).toISOString(),
    status: 'In Stock'
  }
];

export const mockSales = [
  {
    id: 'S1',
    medicineName: 'Amoxicillin 500mg',
    quantity: 2,
    totalPrice: 31.00,
    date: subDays(new Date(), 1).toISOString(),
  },
  {
    id: 'S2',
    medicineName: 'Paracetamol 500mg',
    quantity: 5,
    totalPrice: 26.25,
    date: subDays(new Date(), 2).toISOString(),
  },
  {
    id: 'S3',
    medicineName: 'Vitamin D3 2000IU',
    quantity: 1,
    totalPrice: 22.00,
    date: subDays(new Date(), 3).toISOString(),
  }
];
