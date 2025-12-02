// src/data/mockData.js


import headphones from '../images/headphones.jpg';
import smartphone from '../images/smartphone.jpg';
import laptop from '../images/laptop.jpg';
import watch from '../images/watch.jpg';
import shoes from '../images/shoes.jpg';
import tshirt from '../images/tshirt.jpg';
import backpack from '../images/backpack.jpg';
import camera from '../images/camera.jpg';
import speaker from '../images/speaker.jpg';
import keyboard from '../images/keyboard.jpg';
import mouse from '../images/mouse.jpg';
import tablet from '../images/tablet.jpg';
import monitor from '../images/monitor.jpg';
import jeans from '../images/jeans.jpg';
import jacket from '../images/jacket.jpg';
import book from '../images/book.jpg';
import furniture from '../images/furniture.jpg';
import perfume from '../images/perfume.jpg';
import sunglasses from '../images/sunglasses.jpg';
import fitness from '../images/fitness.jpg';

export const mockProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    description: 'Noise-cancelling over-ear headphones with 30-hour battery.',
    price: 2500,
    image: headphones,
    category: 'Electronics',
    stock: 50,
    rating: 4.5,
    discount: 10,
  },
  {
    id: 2,
    name: 'Smartphone Pro',
    description: 'Latest model with 128GB storage and triple camera.',
    price: 45000,
    image: smartphone,
    category: 'Electronics',
    stock: 30,
    rating: 4.8,
    discount: 15,
  },
  {
    id: 3,
    name: 'Gaming Laptop',
    description: 'High-performance laptop with RTX 4070 graphics.',
    price: 125000,
    image: laptop,
    category: 'Electronics',
    stock: 15,
    rating: 4.7,
    discount: 12,
  },
  {
    id: 4,
    name: 'Smart Watch',
    description: 'Water-resistant smartwatch with heart rate monitoring.',
    price: 8500,
    image: watch,
    category: 'Electronics',
    stock: 40,
    rating: 4.3,
    discount: 8,
  },
  {
    id: 5,
    name: 'Running Shoes',
    description: 'Comfortable running shoes with air cushion technology.',
    price: 3500,
    image: shoes,
    category: 'Clothing',
    stock: 60,
    rating: 4.6,
    discount: 20,
  },
  {
    id: 6,
    name: 'Premium T-Shirt',
    description: '100% cotton premium quality t-shirt.',
    price: 800,
    image: tshirt,
    category: 'Clothing',
    stock: 100,
    rating: 4.2,
    discount: 5,
  },
  {
    id: 7,
    name: 'Travel Backpack',
    description: 'Waterproof backpack with laptop compartment.',
    price: 2200,
    image: backpack,
    category: 'Accessories',
    stock: 35,
    rating: 4.4,
    discount: 15,
  },
  {
    id: 8,
    name: 'DSLR Camera',
    description: 'Professional DSLR camera with 24MP sensor.',
    price: 65000,
    image: camera,
    category: 'Electronics',
    stock: 10,
    rating: 4.9,
    discount: 18,
  },
  {
    id: 9,
    name: 'Bluetooth Speaker',
    description: 'Portable speaker with 20W output and deep bass.',
    price: 3200,
    image: speaker,
    category: 'Electronics',
    stock: 45,
    rating: 4.3,
    discount: 10,
  },
  {
    id: 10,
    name: 'Mechanical Keyboard',
    description: 'RGB mechanical keyboard with blue switches.',
    price: 4500,
    image: keyboard,
    category: 'Electronics',
    stock: 25,
    rating: 4.7,
    discount: 12,
  },
  {
    id: 11,
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with 2400 DPI.',
    price: 1200,
    image: mouse,
    category: 'Electronics',
    stock: 70,
    rating: 4.1,
    discount: 5,
  },
  {
    id: 12,
    name: 'Tablet Pro',
    description: '10-inch tablet with stylus support.',
    price: 32000,
    image: tablet,
    category: 'Electronics',
    stock: 20,
    rating: 4.5,
    discount: 15,
  },
  {
    id: 13,
    name: '4K Monitor',
    description: '27-inch 4K UHD monitor with HDR.',
    price: 28000,
    image: monitor,
    category: 'Electronics',
    stock: 18,
    rating: 4.8,
    discount: 20,
  },
  {
    id: 14,
    name: 'Designer Jeans',
    description: 'Slim fit designer jeans with stretch fabric.',
    price: 2800,
    image: jeans,
    category: 'Clothing',
    stock: 55,
    rating: 4.2,
    discount: 10,
  },
  {
    id: 15,
    name: 'Winter Jacket',
    description: 'Waterproof winter jacket with thermal insulation.',
    price: 5500,
    image: jacket,
    category: 'Clothing',
    stock: 30,
    rating: 4.6,
    discount: 25,
  },
  {
    id: 16,
    name: 'Bestseller Book',
    description: 'Latest fiction bestseller hardcover edition.',
    price: 450,
    image: book,
    category: 'Home',
    stock: 120,
    rating: 4.7,
    discount: 0,
  },
  {
    id: 17,
    name: 'Modern Chair',
    description: 'Ergonomic office chair with adjustable height.',
    price: 12500,
    image: furniture,
    category: 'Home',
    stock: 12,
    rating: 4.4,
    discount: 30,
  },
  {
    id: 18,
    name: 'Premium Perfume',
    description: 'Long-lasting fragrance for men, 100ml.',
    price: 3800,
    image: perfume,
    category: 'Accessories',
    stock: 40,
    rating: 4.3,
    discount: 10,
  },
  {
    id: 19,
    name: 'Polarized Sunglasses',
    description: 'UV protection polarized sunglasses.',
    price: 1800,
    image: sunglasses,
    category: 'Accessories',
    stock: 65,
    rating: 4.5,
    discount: 15,
  },
  {
    id: 20,
    name: 'Fitness Tracker',
    description: 'Track steps, calories, and sleep patterns.',
    price: 2900,
    image: fitness,
    category: 'Electronics',
    stock: 50,
    rating: 4.0,
    discount: 8,
  }
];

export const mockCategories = ['Electronics', 'Clothing', 'Home', 'Accessories'];

export const mockUser = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
  address: '123 Main St, Dhaka',
  phone: '+8801XXXXXXXXX'
};

export const mockOrders = [
  { id: 1, date: '2023-10-01', status: 'Delivered', total: 3000 },
  { id: 2, date: '2023-10-05', status: 'Processing', total: 12500 },
  { id: 3, date: '2023-10-10', status: 'Shipped', total: 8500 },
  { id: 4, date: '2023-10-15', status: 'Delivered', total: 3200 },
  { id: 5, date: '2023-10-20', status: 'Pending', total: 5500 },
];