# Pizzaiolo - Premium Pizza Ordering App

## Overview

Pizzaiolo is a premium mobile application for ordering artisanal pizzas, built with React Native and Expo. It features a stunning dark-themed UI, smooth interactions, and a seamless ordering experience.

## Features

- **User Authentication**: Login and Signup functionality.
- **Home Screen**: Beautiful banners/carousels showcasing top offers.
- **Product Listing**: Horizontal and vertical scrolling lists of pizzas.
- **Product Details**: Comprehensive details with calories, veg/non-veg indicators, and ratings.
- **Cart Management**: Add, remove, and update quantities. Real-time total calculation.
- **Wishlist**: Save your favorite pizzas.
- **Checkout**: specialized Cash on Delivery flow.
- **Dark Mode**: A dedicated dark mode for a premium feel.

## Tech Stack

- **Framework**: React Native (Expo SDK 54)
- **Routing**: Expo Router (File-based routing)
- **State Management**: Zustand
- **Styling**: StyleSheet (Custom Design System)
- **Icons**: Ionicons (@expo/vector-icons)
- **Language**: TypeScript

## Folder Structure

```
Pizzaiolo/
├── app/                 # Expo Router Screens and Layouts
│   ├── (auth)/          # Authentication Stack (Login, Signup)
│   ├── (tabs)/          # Main App Tabs (Home, Cart, Wishlist)
│   ├── product/[id].tsx # dynamic Product Details route
│   ├── checkout.tsx     # Checkout Screen
│   └── _layout.tsx      # Root Layout Configuration
├── components/          # Reusable UI Components
│   ├── ui/              # Primitive Components (Button, Input)
│   ├── ProductCard.tsx  # Product Display Card
│   └── Banner.tsx       # Promotional Carousel
├── constants/           # App Constants (Colors, Theme Config)
├── data/                # Mock Data Sources
├── store/               # Global State (Cart, Wishlist)
└── assets/              # Images, Fonts, etc.
```

## Setup Instructions

1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Run `npx expo start` to launch the development server.
4. Scan the QR code with Expo Go (Android/iOS).

## Environment Variables

Create a `.env` file in the root directory:

```
API_URL=https://api.pizzaiolo.com
GOOGLE_MAPS_KEY=your_key_here
```

_(Note: Current version uses mock data, so env vars are placeholders for future backend integration)_

## Design Philosophy

The app uses a dark, high-contrast color palette (`#121212` background) with a vibrant Deep Orange (`#F4511E`) accent color to evoke appetite and warmth associated with pizza. Glassmorphism effects are used in navigation and overlays.
