import type { Product, Order, Customer, Employee } from './definitions';

export const products: Product[] = [
  { id: 'PROD001', name: 'Wireless Headphones', category: 'Electronics', price: 99.99, stock: 150, imageUrl: 'https://picsum.photos/seed/product1/400/400', imageHint: "wireless headphones", description: 'High-fidelity wireless headphones with noise-cancellation.' },
  { id: 'PROD002', name: 'Smart Watch', category: 'Wearables', price: 199.99, stock: 80, imageUrl: 'https://picsum.photos/seed/product2/400/400', imageHint: "smart watch", description: 'A modern smart watch with health tracking features.'},
  { id: 'PROD003', name: 'Sleek Laptop', category: 'Computers', price: 1299.99, stock: 30, imageUrl: 'https://picsum.photos/seed/product3/400/400', imageHint: "modern laptop", description: 'A sleek and powerful laptop for professionals on the go.' },
  { id: 'PROD004', name: 'Ergonomic Keyboard', category: 'Accessories', price: 79.99, stock: 200, imageUrl: 'https://picsum.photos/seed/product4/400/400', imageHint: "ergonomic keyboard", description: 'A comfortable keyboard designed for long hours of typing.' },
  { id: 'PROD005', name: '4K Monitor', category: 'Computers', price: 499.99, stock: 60, imageUrl: 'https://picsum.photos/seed/product5/400/400', imageHint: "computer monitor", description: 'A high-resolution monitor with vibrant colors.' },
  { id: 'PROD006', name: 'Bluetooth Speaker', category: 'Electronics', price: 49.99, stock: 300, imageUrl: 'https://picsum.photos/seed/product6/400/400', imageHint: "bluetooth speaker", description: 'A portable and waterproof bluetooth speaker.' },
];

export const orders: Order[] = [
  { id: 'ORD1001', customerName: 'Alice Johnson', customerEmail: 'alice@example.com', date: '2023-10-26', status: 'Delivered', total: 299.98, itemCount: 2 },
  { id: 'ORD1002', customerName: 'Bob Williams', customerEmail: 'bob@example.com', date: '2023-10-25', status: 'Shipped', total: 79.99, itemCount: 1 },
  { id: 'ORD1003', customerName: 'Charlie Brown', customerEmail: 'charlie@example.com', date: '2023-10-25', status: 'Processing', total: 1399.98, itemCount: 2 },
  { id: 'ORD1004', customerName: 'Diana Prince', customerEmail: 'diana@example.com', date: '2023-10-24', status: 'Pending', total: 49.99, itemCount: 1 },
  { id: 'ORD1005', customerName: 'Ethan Hunt', customerEmail: 'ethan@example.com', date: '2023-10-23', status: 'Cancelled', total: 199.99, itemCount: 1 },
  { id: 'ORD1006', customerName: 'Fiona Glenanne', customerEmail: 'fiona@example.com', date: '2023-10-22', status: 'Delivered', total: 579.98, itemCount: 2 },
];

export const customers: Customer[] = [
  { id: 'CUST01', name: 'Alice Johnson', email: 'alice@example.com', avatarUrl: 'https://picsum.photos/seed/avatar1/100/100', totalSpent: 2999.50, orderCount: 5, joinDate: '2023-01-15' },
  { id: 'CUST02', name: 'Bob Williams', email: 'bob@example.com', avatarUrl: 'https://picsum.photos/seed/avatar2/100/100', totalSpent: 1500.75, orderCount: 3, joinDate: '2023-02-20' },
  { id: 'CUST03', name: 'Charlie Brown', email: 'charlie@example.com', avatarUrl: 'https://picsum.photos/seed/avatar3/100/100', totalSpent: 850.00, orderCount: 8, joinDate: '2023-03-10' },
  { id: 'CUST04', name: 'Diana Prince', email: 'diana@example.com', avatarUrl: 'https://picsum.photos/seed/avatar4/100/100', totalSpent: 4500.00, orderCount: 12, joinDate: '2022-12-05' },
  { id: 'CUST05', name: 'Ethan Hunt', email: 'ethan@example.com', avatarUrl: 'https://picsum.photos/seed/avatar5/100/100', totalSpent: 500.25, orderCount: 2, joinDate: '2023-05-01' },
];

export const employees: Employee[] = [
  { id: 'EMP01', name: 'Admin User', email: 'admin@nexus.com', role: 'Admin', avatarUrl: 'https://picsum.photos/seed/emp1/100/100', lastLogin: '2023-10-26T10:00:00Z' },
  { id: 'EMP02', name: 'John Manager', email: 'john@nexus.com', role: 'Manager', avatarUrl: 'https://picsum.photos/seed/emp2/100/100', lastLogin: '2023-10-26T09:00:00Z' },
  { id: 'EMP03', name: 'Jane Support', email: 'jane@nexus.com', role: 'Support', avatarUrl: 'https://picsum.photos/seed/emp3/100/100', lastLogin: '2023-10-25T15:30:00Z' },
];

export const revenueData = [
  { month: 'Jan', revenue: 4000 },
  { month: 'Feb', revenue: 3000 },
  { month: 'Mar', revenue: 5000 },
  { month: 'Apr', revenue: 4500 },
  { month: 'May', revenue: 6000 },
  { month: 'Jun', revenue: 5500 },
  { month: 'Jul', revenue: 7000 },
  { month: 'Aug', revenue: 6500 },
  { month: 'Sep', revenue: 7500 },
  { month: 'Oct', revenue: 8000 },
  { month: 'Nov', revenue: 9000 },
  { month: 'Dec', revenue: 8500 },
];
