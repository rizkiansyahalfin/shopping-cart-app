# Shopping Cart App

A generic e-commerce application built with React, Context API, and Tailwind CSS.
This project is part of the "Routing & Advanced React Patterns" module evaluation.

## Features

- **Product Listing**: Fetch products from FakeStore API.
- **Product Details**: View individual product details.
- **Shopping Cart**: Add/remove items, update specific quantities, view totals.
- **Authentication (Simulated)**: Login implementation to access checkout.
- **Checkout**: Private route for authenticated users only.
- **Responsive Design**: Mobile-friendly UI using Tailwind CSS.
- **Performance**: Optimized with `useMemo` and `useCallback`.
- **Error Handling**: Error Boundaries and graceful API error messages.

## Tech Stack

- React 18
- React Router DOM 6
- Context API (State Management)
- Tailwind CSS (Styling)
- Lucide React (Icons)
- Vite (Build Tool)

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Structure

- `src/contexts`: Global state managers (Auth, Cart)
- `src/hooks`: Custom hooks (useCart, useAuth)
- `src/pages`: Route components
- `src/components`: Reusable UI components

## Deployment

[Insert Deployment Link Here]
