# E-Commerce Application

A modern Bhuler e-commerce application built with **Nuxt 3** and **Vue 3**.

## Features

-   **Product Listing**: Browse products categorized by type (Roller, Optical Sorters, etc.).
-   **Product Details**: View detailed information, price, and images for each product.
-   **Shopping Cart**: Add items to a global shopping cart. Real-time cart count in the header.
-   **Checkout**: Review selected items and total price in a dedicated checkout page.
-   **Category Mapping**: Logic to transform technical category names into user-friendly display names.
-   **Currency Formatting**: Consistent price formatting using `Intl.NumberFormat`.

## Technology Stack

-   **Framework**: [Nuxt 3](https://nuxt.com/)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Icons**: SVGs

## Project Structure

-   `pages/`: Application routes (`index.vue`, `products/[id].vue`, `checkout.vue`).
-   `components/`: Reusable UI components (`Header.vue`, `ProductCard.vue`).
-   `composables/`: Shared logic and state management (`useProducts.ts`, `useCart.ts`).
-   `utils/`: Helper functions (`currency.ts`).
-   `assets/`: Static assets and data (`products.json`).

## Setup

Make sure to install dependencies:

```bash
# npm
npm install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

## Production

Build the application for production:

```bash
npm run build
```
