const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Product = require("./models/productModel");
const User = require("./models/userModel");
const bcrypt = require("bcryptjs"); // If you need to hash passwords

dotenv.config();
connectDB();

const seedData = async () => {
  try {
    await Product.deleteMany();
    await User.deleteMany();

    // Create Admin User
    const adminUser = await User.create({
      name: "Admin User",
      email: "admin@example.com",
      password: "password123", // Will be hashed by pre-save hook in userModel
      isAdmin: true,
      phone: "1234567890",
      address: "Admin HQ",
    });

    // Create Customer User
    const customerUser = await User.create({
      name: "John Doe",
      email: "john@example.com",
      password: "password123",
      isAdmin: false,
      phone: "0987654321",
      address: "123 Pizza Street",
    });

    console.log("Users Seeded");

    const products = [
      {
        user: adminUser._id,
        name: "Margherita Pizza",
        image:
          "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=2669&auto=format&fit=crop",
        description: "Classic cheese and tomato pizza.",
        category: "Pizza",
        price: 299,
        countInStock: 20,
        rating: 4.5,
        numReviews: 12,
        calories: 250,
        isVeg: true,
      },
      {
        user: adminUser._id,
        name: "Pepperoni Fiesta",
        image:
          "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=2000&auto=format&fit=crop",
        description: "Spicy pepperoni with extra cheese.",
        category: "Pizza",
        price: 499,
        countInStock: 15,
        rating: 4.8,
        numReviews: 8,
        calories: 320,
        isVeg: false,
      },
      {
        user: adminUser._id,
        name: "Farmhouse Special",
        image:
          "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2670&auto=format&fit=crop",
        description: "Loaded with fresh vegetables.",
        category: "Pizza",
        price: 399,
        countInStock: 10,
        rating: 4.2,
        numReviews: 5,
        calories: 280,
        isVeg: true,
      },
      {
        user: adminUser._id,
        name: "BBQ Chicken",
        image:
          "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop",
        description: "Smoky BBQ chicken with onions.",
        category: "Pizza",
        price: 549,
        countInStock: 12,
        rating: 4.7,
        numReviews: 10,
        calories: 350,
        isVeg: false,
      },
      {
        user: adminUser._id,
        name: "Mushroom Magic",
        image:
          "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2670&auto=format&fit=crop",
        description: "Earthy mushrooms with truffle oil drizzle.",
        category: "Pizza",
        price: 449,
        countInStock: 18,
        rating: 4.4,
        numReviews: 6,
        calories: 260,
        isVeg: true,
      },
    ];

    await Product.insertMany(products);
    console.log("Products Seeded");

    process.exit();
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seedData();
