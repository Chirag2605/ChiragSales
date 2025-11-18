import type { Product, Order, Customer, Employee } from './definitions';

export const products: Product[] = [
    {
      id: '1',
      name: 'Wireless Headphones',
      category: 'Electronics',
      price: 99.99,
      stock: 120,
      imageUrl: 'https://picsum.photos/seed/1/600/400',
      imageHint: 'wireless headphones',
      description:
        'Experience immersive sound with these high-fidelity wireless headphones. Features noise-cancellation and a 20-hour battery life.',
    },
    {
      id: '2',
      name: 'Smart Watch',
      category: 'Wearables',
      price: 199.99,
      stock: 75,
      imageUrl: 'https://picsum.photos/seed/2/600/400',
      imageHint: 'smart watch',
      description:
        'Stay connected and track your fitness goals with this sleek smart watch. Water-resistant with a vibrant touch display.',
    },
    {
      id: '3',
      name: 'Laptop Pro',
      category: 'Computers',
      price: 1299.99,
      stock: 30,
      imageUrl: 'https://picsum.photos/seed/3/600/400',
      imageHint: 'modern laptop',
      description:
        'A powerful and lightweight laptop for professionals on the go. Featuring a stunning 13-inch retina display and all-day battery life.',
    },
    {
      id: '4',
      name: 'Ergonomic Keyboard',
      category: 'Accessories',
      price: 129.99,
      stock: 200,
      imageUrl: 'https://picsum.photos/seed/4/600/400',
      imageHint: 'ergonomic keyboard',
      description:
        'Type in comfort for hours with this split-design ergonomic keyboard. Designed to reduce strain on your wrists and improve posture.',
    },
    {
      id: '5',
      name: '4K Monitor',
      category: 'Computers',
      price: 499.99,
      stock: 50,
      imageUrl: 'https://picsum.photos/seed/5/600/400',
      imageHint: 'computer monitor',
      description:
        'See every detail with this stunning 27-inch 4K UHD monitor. Perfect for creative professionals and gaming enthusiasts.',
    },
    {
      id: '6',
      name: 'Bluetooth Speaker',
      category: 'Electronics',
      price: 79.99,
      stock: 150,
      imageUrl: 'https://picsum.photos/seed/6/600/400',
      imageHint: 'bluetooth speaker',
      description:
        'Take your music anywhere with this portable Bluetooth speaker. Delivers rich, clear sound and is built to withstand the elements.',
    },
    {
      id: '7',
      name: 'Gaming Mouse',
      category: 'Accessories',
      price: 69.99,
      stock: 90,
      imageUrl: 'https://picsum.photos/seed/7/600/400',
      imageHint: 'gaming mouse',
      description:
        'Gain a competitive edge with this high-precision gaming mouse. Features customizable buttons and RGB lighting.',
    },
    {
      id: '8',
      name: 'Webcam HD',
      category: 'Accessories',
      price: 49.99,
      stock: 110,
      imageUrl: 'https://picsum.photos/seed/8/600/400',
      imageHint: 'HD webcam',
      description:
        'Look your best on video calls with this 1080p HD webcam. Features a built-in microphone and low-light correction.',
    },
  ];

export const orders: Order[] = [
    {
        "id": "ORD001",
        "customerName": "Liam Johnson",
        "customerEmail": "liam@example.com",
        "date": "2023-10-23",
        "status": "Delivered",
        "total": 250,
        "itemCount": 2
    },
    {
        "id": "ORD002",
        "customerName": "Olivia Smith",
        "customerEmail": "olivia@example.com",
        "date": "2023-10-22",
        "status": "Shipped",
        "total": 150.5,
        "itemCount": 1
    },
    {
        "id": "ORD003",
        "customerName": "Noah Williams",
        "customerEmail": "noah@example.com",
        "date": "2023-10-21",
        "status": "Processing",
        "total": 350.25,
        "itemCount": 3
    },
    {
        "id": "ORD004",
        "customerName": "Emma Brown",
        "customerEmail": "emma@example.com",
        "date": "2023-10-20",
        "status": "Pending",
        "total": 75,
        "itemCount": 1
    },
    {
        "id": "ORD005",
        "customerName": "Ava Jones",
        "customerEmail": "ava@example.com",
        "date": "2023-10-19",
        "status": "Cancelled",
        "total": 500,
        "itemCount": 4
    }
];

export const customers: Customer[] = [
    {
        "id": "CUST001",
        "name": "Liam Johnson",
        "email": "liam@example.com",
        "avatarUrl": "/avatars/01.png",
        "totalSpent": 1500,
        "orderCount": 5,
        "joinDate": "2023-01-15"
    },
    {
        "id": "CUST002",
        "name": "Olivia Smith",
        "email": "olivia@example.com",
        "avatarUrl": "/avatars/02.png",
        "totalSpent": 2500.50,
        "orderCount": 8,
        "joinDate": "2023-02-20"
    },
    {
        "id": "CUST003",
        "name": "Noah Williams",
        "email": "noah@example.com",
        "avatarUrl": "/avatars/03.png",
        "totalSpent": 850.75,
        "orderCount": 3,
        "joinDate": "2023-03-10"
    },
    {
        "id": "CUST004",
        "name": "Emma Brown",
        "email": "emma@example.com",
        "avatarUrl": "/avatars/04.png",
        "totalSpent": 3200,
        "orderCount": 12,
        "joinDate": "2023-04-05"
    },
    {
        "id": "CUST005",
        "name": "Ava Jones",
        "email": "ava@example.com",
        "avatarUrl": "/avatars/05.png",
        "totalSpent": 500.00,
        "orderCount": 2,
        "joinDate": "2023-05-25"
    }
];

export const employees: Employee[] = [
    {
        "id": "EMP001",
        "name": "James Miller",
        "email": "james.miller@example.com",
        "role": "Admin",
        "avatarUrl": "/avatars/06.png",
        "lastLogin": "2023-10-23T10:00:00Z"
    },
    {
        "id": "EMP002",
        "name": "Sophia Davis",
        "email": "sophia.davis@example.com",
        "role": "Manager",
        "avatarUrl": "/avatars/07.png",
        "lastLogin": "2023-10-22T14:30:00Z"
    },
    {
        "id": "EMP003",
        "name": "Benjamin Wilson",
        "email": "benjamin.wilson@example.com",
        "role": "Support",
        "avatarUrl": "/avatars/08.png",
        "lastLogin": "2023-10-23T09:15:00Z"
    }
];

export const revenueData: { month: string; revenue: number }[] = [
  { month: 'Jan', revenue: 2000 },
  { month: 'Feb', revenue: 1800 },
  { month: 'Mar', revenue: 2200 },
  { month: 'Apr', revenue: 2500 },
  { month: 'May', revenue: 2300 },
  { month: 'Jun', revenue: 3200 },
  { month: 'Jul', revenue: 3500 },
  { month: 'Aug', revenue: 3700 },
  { month: 'Sep', revenue: 2900 },
  { month: 'Oct', revenue: 3100 },
  { month: 'Nov', revenue: 4200 },
  { month: 'Dec', revenue: 4800 },
];
