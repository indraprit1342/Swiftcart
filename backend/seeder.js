import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Product from './models/Product.js';
import Category from './models/Category.js';
import Order from './models/Order.js';
import connectDB from './config/db.js';

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    await Category.deleteMany();

    // Add initial categories
    const categories = [
      { name: 'Electronics', slug: 'electronics' },
      { name: 'Fashion', slug: 'fashion' },
      { name: 'Home & Living', slug: 'home' },
      { name: 'Beauty', slug: 'beauty' },
    ];
    await Category.insertMany(categories);

    // Create Admin and User
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@swiftcart.com',
      password: 'adminpassword',
      role: 'admin',
    });

    const sampleUser = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'userpassword',
    });

    // Add initial products
    const sampleProducts = [
      {
        name: 'Premium Wireless Headphones',
        description: 'High-quality sound with noise cancellation technology.',
        price: 299.99,
        category: 'Electronics',
        image: 'https://picsum.photos/seed/headphones/600/600',
        stock: 15,
        isFeatured: true,
      },
      {
        name: 'Minimalist Leather Watch',
        description: 'Elegant timepiece with genuine leather strap.',
        price: 129.50,
        category: 'Fashion',
        image: 'https://picsum.photos/seed/watch/600/600',
        stock: 25,
        isFeatured: true,
      }
    ];

    await Product.insertMany(sampleProducts);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Product.deleteMany();
    await User.deleteMany();
    await Category.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
