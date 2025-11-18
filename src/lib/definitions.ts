export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  imageUrl?: string;
  imageHint?: string;
  description: string;
  createdAt: any; // Using 'any' for Firestore ServerTimestamp compatibility
  updatedAt: any; // Using 'any' for Firestore ServerTimestamp compatibility
};

export type Order = {
  id: string;
  customerName: string;
  customerEmail: string;
  date: string;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  total: number;
  itemCount: number;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  totalSpent: number;
  orderCount: number;
  joinDate: string;
};

export type Employee = {
  id:string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Support';
  avatarUrl: string;
  lastLogin: string;
};

export type User = {
  uid: string;
  email: string;
  role: 'admin' | 'user';
}
