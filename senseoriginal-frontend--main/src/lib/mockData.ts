// Mock data for the admin dashboard

export const dashboardStats = {
  totalSales: 1245678,
  totalOrders: 3420,
  totalCustomers: 8934,
  totalRevenue: 2456789,
  salesGrowth: 12.5,
  ordersGrowth: 8.3,
  customersGrowth: 15.2,
  revenueGrowth: 18.7
};

export const revenueData = [
  { month: 'Jan', revenue: 145000, orders: 320 },
  { month: 'Feb', revenue: 168000, orders: 385 },
  { month: 'Mar', revenue: 192000, orders: 420 },
  { month: 'Apr', revenue: 215000, orders: 468 },
  { month: 'May', revenue: 238000, orders: 512 },
  { month: 'Jun', revenue: 265000, orders: 580 }
];

export const topProducts = [
  { id: 1, name: 'Classic Watch', sales: 1234, revenue: 246780, image: 'product watch' },
  { id: 2, name: 'Running Shoes', sales: 987, revenue: 88383, image: 'product shoes' },
  { id: 3, name: 'Wireless Earbuds', sales: 856, revenue: 85600, image: 'product earbuds' },
  { id: 4, name: 'Smart Watch', sales: 745, revenue: 148255, image: 'product smartwatch' },
  { id: 5, name: 'Camera Vintage', sales: 623, revenue: 124600, image: 'product camera' }
];

export const categoryData = [
  { name: 'Electronics', value: 4234, color: '#3b82f6' },
  { name: 'Fashion', value: 3245, color: '#8b5cf6' },
  { name: 'Beauty', value: 2156, color: '#ec4899' },
  { name: 'Home', value: 1876, color: '#14b8a6' }
  
];

export const users = Array.from({ length: 50 }, (_, i) => ({
  id: `USER${1000 + i}`,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: ['Admin', 'Manager', 'Customer', 'Vendor'][Math.floor(Math.random() * 4)],
  status: Math.random() > 0.2 ? 'Active' : 'Inactive',
  joinDate: new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)).toISOString(),
  orders: Math.floor(Math.random() * 50),
  totalSpent: Math.floor(Math.random() * 10000)
}));

export const vendors = Array.from({ length: 30 }, (_, i) => ({
  id: `VEN${1000 + i}`,
  name: `Vendor ${i + 1}`,
  email: `vendor${i + 1}@example.com`,
  status: ['Approved', 'Pending', 'Rejected'][Math.floor(Math.random() * 3)],
  products: Math.floor(Math.random() * 100),
  totalSales: Math.floor(Math.random() * 100000),
  commission: Math.floor(Math.random() * 5000),
  rating: (3 + Math.random() * 2).toFixed(1),
  joinDate: new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)).toISOString()
}));

export const products = Array.from({ length: 100 }, (_, i) => ({
  id: `PRD${1000 + i}`,
  name: `Product ${i + 1}`,
  category: ['Electronics', 'Fashion', 'Beauty', 'Home'][Math.floor(Math.random() * 4)],
  price: Math.floor(Math.random() * 1000) + 50,
  stock: Math.floor(Math.random() * 500),
  status: Math.random() > 0.2 ? 'Active' : 'Inactive',
  sku: `SKU${10000 + i}`,
  vendor: `Vendor ${Math.floor(Math.random() * 30) + 1}`,
  createdAt: new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)).toISOString(),
  sales: Math.floor(Math.random() * 1000)
}));

export const categories = [
  { id: 1, name: 'Electronics', parent: null, products: 234, status: 'Active', slug: 'electronics' },
  { id: 2, name: 'Smartphones', parent: 1, products: 89, status: 'Active', slug: 'smartphones' },
  { id: 3, name: 'Laptops', parent: 1, products: 67, status: 'Active', slug: 'laptops' },
  { id: 4, name: 'Cameras', parent: 1, products: 45, status: 'Active', slug: 'cameras' },
  { id: 5, name: 'Fashion', parent: null, products: 456, status: 'Active', slug: 'fashion' },
  { id: 6, name: 'Men', parent: 5, products: 189, status: 'Active', slug: 'men' },
  { id: 7, name: 'Women', parent: 5, products: 267, status: 'Active', slug: 'women' },
  { id: 8, name: 'Beauty', parent: null, products: 178, status: 'Active', slug: 'beauty' },
  { id: 9, name: 'Skincare', parent: 8, products: 89, status: 'Active', slug: 'skincare' },
  { id: 10, name: 'Makeup', parent: 8, products: 89, status: 'Active', slug: 'makeup' }
];

export const orders = Array.from({ length: 80 }, (_, i) => ({
  id: `#ORD${123456 + i}`,
  customer: `Customer ${Math.floor(Math.random() * 50) + 1}`,
  date: new Date(2024, Math.floor(Math.random() * 10), Math.floor(Math.random() * 28)).toISOString(),
  status: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'][Math.floor(Math.random() * 5)],
  total: Math.floor(Math.random() * 5000) + 100,
  items: Math.floor(Math.random() * 5) + 1,
  payment: ['Paid', 'Pending', 'Failed'][Math.floor(Math.random() * 3)]
}));

export const reviews = Array.from({ length: 60 }, (_, i) => ({
  id: `REV${1000 + i}`,
  product: `Product ${Math.floor(Math.random() * 100) + 1}`,
  customer: `Customer ${Math.floor(Math.random() * 50) + 1}`,
  rating: Math.floor(Math.random() * 3) + 3,
  comment: 'Great product! Highly recommended for everyone looking for quality.',
  date: new Date(2024, Math.floor(Math.random() * 10), Math.floor(Math.random() * 28)).toISOString(),
  status: ['Pending', 'Approved', 'Rejected'][Math.floor(Math.random() * 3)]
}));

export const carts = Array.from({ length: 40 }, (_, i) => ({
  id: `CART${1000 + i}`,
  customer: `Customer ${Math.floor(Math.random() * 50) + 1}`,
  items: Math.floor(Math.random() * 5) + 1,
  total: Math.floor(Math.random() * 3000) + 100,
  lastUpdated: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)).toISOString(),
  status: Math.random() > 0.5 ? 'Active' : 'Abandoned'
}));

export const wishlists = Array.from({ length: 30 }, (_, i) => ({
  id: `WISH${1000 + i}`,
  product: `Product ${Math.floor(Math.random() * 100) + 1}`,
  count: Math.floor(Math.random() * 200) + 10,
  category: ['Electronics', 'Fashion', 'Beauty', 'Home'][Math.floor(Math.random() * 4)]
}));

export const searchQueries = [
  { query: 'wireless headphones', count: 1234, results: 45 },
  { query: 'running shoes', count: 987, results: 67 },
  { query: 'laptop bag', count: 856, results: 34 },
  { query: 'smartwatch', count: 745, results: 89 },
  { query: 'camera lens', count: 623, results: 23 }
];

export const notifications = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  type: ['Info', 'Warning', 'Error', 'Success'][Math.floor(Math.random() * 4)],
  title: `Notification ${i + 1}`,
  message: 'This is a sample notification message for the admin dashboard.',
  date: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)).toISOString(),
  read: Math.random() > 0.5
}));

export const addresses = Array.from({ length: 40 }, (_, i) => ({
  id: `ADDR${1000 + i}`,
  customer: `Customer ${Math.floor(Math.random() * 50) + 1}`,
  type: ['Home', 'Work', 'Other'][Math.floor(Math.random() * 3)],
  address: `${Math.floor(Math.random() * 999) + 1} Main Street`,
  city: ['New York', 'Los Angeles', 'Chicago', 'Houston'][Math.floor(Math.random() * 4)],
  state: 'CA',
  zip: `${Math.floor(Math.random() * 90000) + 10000}`,
  country: 'USA'
}));

// Shop Products with detailed information
export const shopProducts = [
  // Electronics
  { id: 'PRD1001', name: 'Wireless Bluetooth Headphones', price: 79.99, originalPrice: 99.99, image: 'https://images.unsplash.com/photo-1606400082777-ef05f3c5cde2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBibGFja3xlbnwxfHx8fDE3NjEwODQxODZ8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Electronics', rating: 4.5, reviews: 234, badge: 'Best Seller', description: 'Premium sound quality with active noise cancellation. 30-hour battery life and comfortable fit.', stock: 45 },
  { id: 'PRD1002', name: 'Smart Watch Pro', price: 299.99, originalPrice: 399.99, image: 'https://images.unsplash.com/photo-1615834569398-4cc6036929f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHdhdGNoJTIwbW9kZXJufGVufDF8fHx8MTc2MTA1MjM0Nnww&ixlib=rb-4.1.0&q=80&w=1080', category: 'Electronics', rating: 4.7, reviews: 189, badge: 'New', description: 'Track your fitness goals with advanced health monitoring features and sleek design.', stock: 23 },
  { id: 'PRD1003', name: 'Wireless Mouse', price: 29.99, image: 'https://images.unsplash.com/photo-1721800419598-67f296c67b79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMG1vdXNlJTIwd2lyZWxlc3N8ZW58MXx8fHwxNzYxMTA5MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Electronics', rating: 4.3, reviews: 456, description: 'Ergonomic design with precision tracking and long battery life.', stock: 156 },
  { id: 'PRD1004', name: '4K Webcam', price: 89.99, originalPrice: 129.99, image: 'https://images.unsplash.com/photo-1758874572744-26aa02a8f5c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJjYW0lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYxMTA5MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Electronics', rating: 4.6, reviews: 178, description: 'Crystal clear video calls with auto-focus and low-light correction.', stock: 67 },
  { id: 'PRD1005', name: 'Portable Speaker', price: 49.99, image: 'https://images.unsplash.com/photo-1674303324806-7018a739ed11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBzcGVha2VyJTIwcG9ydGFibGV8ZW58MXx8fHwxNzYxMDk2NTA3fDA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Electronics', rating: 4.4, reviews: 312, badge: 'Popular', description: 'Waterproof portable speaker with 360-degree sound and 12-hour playtime.', stock: 89 },
  { id: 'PRD1006', name: 'USB-C Hub', price: 39.99, image: 'https://images.unsplash.com/photo-1616578781650-cd818fa41e57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2IlMjBodWIlMjBhZGFwdGVyfGVufDF8fHx8MTc2MTAxNzU2M3ww&ixlib=rb-4.1.0&q=80&w=1080', category: 'Electronics', rating: 4.2, reviews: 145, description: '7-in-1 multiport adapter for laptops with HDMI, USB 3.0, and SD card reader.', stock: 234 },
  
  // Fashion
  { id: 'PRD1007', name: 'Classic Denim Jacket', price: 89.99, originalPrice: 119.99, image: 'https://images.unsplash.com/photo-1608147152875-b0eb0c53d491?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGphY2tldCUyMGZhc2hpb258ZW58MXx8fHwxNzYxMDQwMDk2fDA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Fashion', rating: 4.5, reviews: 267, description: 'Timeless denim jacket with modern fit. Perfect for any casual outfit.', stock: 34 },
  { id: 'PRD1008', name: 'Running Shoes', price: 119.99, image: 'https://images.unsplash.com/photo-1719523677291-a395426c1a87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwc2hvZXMlMjBzbmVha2Vyc3xlbnwxfHx8fDE3NjEwMjExNzV8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Fashion', rating: 4.8, reviews: 523, badge: 'Top Rated', description: 'Lightweight and breathable with superior cushioning for long-distance running.', stock: 78 },
  { id: 'PRD1009', name: 'Leather Wallet', price: 45.99, originalPrice: 65.99, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwd2FsbGV0fGVufDF8fHx8MTc2MDk5NDUyMXww&ixlib=rb-4.1.0&q=80&w=1080', category: 'Fashion', rating: 4.6, reviews: 189, description: 'Genuine leather bifold wallet with RFID protection and multiple card slots.', stock: 145 },
  { id: 'PRD1010', name: 'Sunglasses', price: 79.99, image: 'https://images.unsplash.com/photo-1733154286760-751f2ac81335?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5nbGFzc2VzJTIwYXZpYXRvcnxlbnwxfHx8fDE3NjExMDkzNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Fashion', rating: 4.4, reviews: 234, description: 'UV400 protection with polarized lenses. Classic aviator style.', stock: 67 },
  { id: 'PRD1011', name: 'Canvas Backpack', price: 59.99, image: 'https://images.unsplash.com/photo-1655303219938-3a771279c801?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW52YXMlMjBiYWNrcGFja3xlbnwxfHx8fDE3NjExMDkzNzF8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Fashion', rating: 4.5, reviews: 356, badge: 'Trending', description: 'Spacious and durable backpack with laptop compartment and multiple pockets.', stock: 92 },
  { id: 'PRD1012', name: 'Cotton T-Shirt', price: 24.99, image: 'https://images.unsplash.com/photo-1759572095329-1dcf9522762b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjB0c2hpcnR8ZW58MXx8fHwxNzYxMDQ3MjgyfDA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Fashion', rating: 4.3, reviews: 412, description: 'Soft and comfortable 100% cotton t-shirt. Available in multiple colors.', stock: 234 },
  
  // Beauty
  { id: 'PRD1013', name: 'Skincare Set', price: 129.99, originalPrice: 179.99, image: 'https://images.unsplash.com/photo-1613803745799-ba6c10aace85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHByb2R1Y3RzfGVufDF8fHx8MTc2MTA1Mzk0NHww&ixlib=rb-4.1.0&q=80&w=1080', category: 'Beauty', rating: 4.7, reviews: 289, badge: 'Best Seller', description: 'Complete skincare routine with cleanser, toner, serum, and moisturizer.', stock: 45 },
  { id: 'PRD1014', name: 'Hair Dryer Pro', price: 89.99, image: 'https://images.unsplash.com/photo-1522338140262-f46f5913618a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwZHJ5ZXJ8ZW58MXx8fHwxNzYxMDIzMzYyfDA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Beauty', rating: 4.6, reviews: 178, description: 'Professional ionic hair dryer with multiple heat settings and cool shot button.', stock: 56 },
  { id: 'PRD1015', name: 'Makeup Brush Set', price: 49.99, originalPrice: 69.99, image: 'https://images.unsplash.com/photo-1620464003286-a5b0d79f32c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtldXAlMjBicnVzaGVzfGVufDF8fHx8MTc2MTAyMzQyMXww&ixlib=rb-4.1.0&q=80&w=1080', category: 'Beauty', rating: 4.5, reviews: 234, description: 'Professional 12-piece makeup brush set with storage case.', stock: 78 },
  { id: 'PRD1016', name: 'Perfume Eau de Parfum', price: 119.99, image: 'https://images.unsplash.com/photo-1719175936556-dbd05e415913?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwYm90dGxlJTIwbHV4dXJ5fGVufDF8fHx8MTc2MTA3MzE0Nnww&ixlib=rb-4.1.0&q=80&w=1080', category: 'Beauty', rating: 4.8, reviews: 456, badge: 'Luxury', description: 'Long-lasting fragrance with notes of jasmine, vanilla, and musk.', stock: 34 },
  { id: 'PRD1017', name: 'Face Mask Set', price: 34.99, image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNlJTIwbWFzayUyMGJlYXV0eXxlbnwxfHx8fDE3NjEwMjU5MDh8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Beauty', rating: 4.4, reviews: 312, description: 'Variety pack of hydrating, purifying, and brightening face masks.', stock: 156 },
  { id: 'PRD1018', name: 'Nail Polish Collection', price: 39.99, image: 'https://images.unsplash.com/photo-1667242197482-ffe672de74da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYWlsJTIwcG9saXNoJTIwY29sb3JmdWx8ZW58MXx8fHwxNzYxMDUyNTA2fDA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Beauty', rating: 4.3, reviews: 189, description: 'Set of 10 vibrant colors with long-lasting formula and chip resistance.', stock: 123 },
  
  // Home
  { id: 'PRD1019', name: 'Smart LED Bulbs', price: 59.99, originalPrice: 79.99, image: 'https://images.unsplash.com/photo-1711006155490-ec01a0ecf0de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGxpZ2h0JTIwYnVsYnxlbnwxfHx8fDE3NjExMDkzNzF8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Home', rating: 4.6, reviews: 267, badge: 'Smart Home', description: 'WiFi-enabled color-changing bulbs compatible with voice assistants.', stock: 89 },
  { id: 'PRD1020', name: 'Coffee Maker', price: 149.99, image: 'https://images.unsplash.com/photo-1620807773206-49c1f2957417?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBtYWNoaW5lfGVufDF8fHx8MTc2MTA4NDMwMXww&ixlib=rb-4.1.0&q=80&w=1080', category: 'Home', rating: 4.7, reviews: 378, description: 'Programmable coffee maker with thermal carafe and brew strength control.', stock: 45 },
  { id: 'PRD1021', name: 'Throw Pillow Set', price: 44.99, image: 'https://images.unsplash.com/photo-1633439446662-68e86adc2a6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWNvcmF0aXZlJTIwcGlsbG93c3xlbnwxfHx8fDE3NjEwNzI1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Home', rating: 4.4, reviews: 234, description: 'Set of 4 decorative throw pillows with removable covers. Multiple patterns.', stock: 112 },
  { id: 'PRD1022', name: 'Air Purifier', price: 199.99, originalPrice: 249.99, image: 'https://images.unsplash.com/photo-1586801199339-3de994fcf442?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBwdXJpZmllciUyMGhvbWV8ZW58MXx8fHwxNzYxMTA5MzcyfDA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Home', rating: 4.8, reviews: 456, badge: 'Top Rated', description: 'HEPA filter removes 99.97% of allergens, dust, and odors. Quiet operation.', stock: 34 },
  { id: 'PRD1023', name: 'Cookware Set', price: 179.99, image: 'https://images.unsplash.com/photo-1612455859448-ecf83d2b7e7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwcG90cyUyMHBhbnN8ZW58MXx8fHwxNzYxMTA5MzcyfDA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Home', rating: 4.5, reviews: 289, description: 'Non-stick 10-piece cookware set with heat-resistant handles.', stock: 56 },
  { id: 'PRD1024', name: 'Wall Clock Modern', price: 39.99, image: 'https://images.unsplash.com/photo-1740947852697-5a5c3d9ca40b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3YWxsJTIwY2xvY2t8ZW58MXx8fHwxNzYxMTA5MzcyfDA&ixlib=rb-4.1.0&q=80&w=1080', category: 'Home', rating: 4.3, reviews: 145, description: 'Silent non-ticking wall clock with modern minimalist design.', stock: 167 }
];

// User Orders
export const userOrders = [
  { id: '#ORD-123456', date: '2025-10-15', status: 'Delivered', items: 3, total: 249.97, trackingNumber: 'TRK123456789', deliveryDate: '2025-10-18' },
  { id: '#ORD-123455', date: '2025-10-12', status: 'Shipped', items: 2, total: 189.98, trackingNumber: 'TRK123456788', estimatedDelivery: '2025-10-24' },
  { id: '#ORD-123454', date: '2025-10-08', status: 'Processing', items: 1, total: 79.99, trackingNumber: '', estimatedDelivery: '2025-10-26' },
  { id: '#ORD-123453', date: '2025-09-28', status: 'Delivered', items: 4, total: 459.96, trackingNumber: 'TRK123456787', deliveryDate: '2025-10-02' },
  { id: '#ORD-123452', date: '2025-09-15', status: 'Delivered', items: 2, total: 169.98, trackingNumber: 'TRK123456786', deliveryDate: '2025-09-19' }
];
