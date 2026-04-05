# Dental Supply Hub Frontend

This repository contains a Next.js ecommerce frontend for a dental supplies platform. It is built with the App Router, React 19, Redux Toolkit, and RTK Query, and it integrates with a live backend for authentication, catalog data, cart management, checkout, profile management, CMS-style pages, and AI chat support.

The previous README described a React + Vite app. That no longer matches this codebase. This document reflects the project as it exists in the repository today.

## Overview

The app is centered around a dental product storefront and customer account flow:

- Landing page with hero content, slider content, featured sections, and newsletter signup
- Product catalog with search and category-driven filtering via query params
- Product detail pages with add-to-cart support
- Server-backed cart with local Redux persistence
- Address management and checkout flow
- Login, signup, OTP verification, forgot password, reset password, and password change flows
- Profile and orders pages
- Blog, About, Privacy Policy, Terms, Contact, and Pharmaceuticals pages
- AI support chat routed through a local Next.js API endpoint

## Tech Stack

- Next.js 16
- React 19
- Redux Toolkit
- RTK Query
- Tailwind CSS 4
- Ant Design
- AOS
- Swiper
- Sonner
- SweetAlert2
- Recharts
- Stripe SDK dependency

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

Current script behavior from `package.json`:

- `npm run dev` starts Next.js on port `3000`
- `npm run build` creates the production build
- `npm run start` starts the production server on port `3004`
- `npm run lint` runs `next lint`

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Review backend configuration before running locally:

- Main API base URL is hardcoded in [src/utils/getBaseUrl.js](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/utils/getBaseUrl.js)
- The current value is `https://api.rnadental.co.uk`
- If you want to point the app at another environment, update that file or refactor it to use environment variables

3. Add an optional `.env.local` if you want the checkout cancel page to use a configurable API URL:

```env
NEXT_PUBLIC_API_URL=https://api.rnadental.co.uk
```

4. Start the dev server:

```bash
npm run dev
```

## Environment and External Services

### Main backend

Most RTK Query slices call the backend returned by [src/utils/getBaseUrl.js](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/utils/getBaseUrl.js).

Examples:

- Auth: `/api/auth`
- Products: `/api/products`
- Categories: `/api/categories`
- Procedures: `/api/procedures`
- Brands: `/api/brands`
- Blogs: `/api/blogs`
- Newsletter: `/api/newsletter`
- Contact info and messages: `/api/contact-info`, `/api/contact/message`
- Orders, checkout, addresses, users, and cart endpoints under `/api`

### AI support

The local API route [src/app/api/chat/route.js](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/app/api/chat/route.js) proxies chat messages to:

- `https://dental.dsrt321.online/chat`

That route normalizes the response and exposes:

- `response`
- `links`
- `additional_message`

### Remote images

[next.config.mjs](/c:/Users/kazim/Documents/Goal/dental_ecom_website/next.config.mjs) allows remote images from:

- `rnasuppliesuk.s3.eu-west-2.amazonaws.com`

### Client-side persistence

- Auth token and user data are stored in `localStorage`
- Cart state is also persisted locally and synced with the backend cart

## Main Routes

### Storefront

- `/` home page
- `/allcategory` category catalogue
- `/category` alternate category page
- `/product` product listing page
- `/product/[id]` product details
- `/hot-selling` hot products page
- `/procedure_guide` dental procedures overview
- `/procedure_guide/[id]` procedure detail page
- `/blog` blog listing
- `/blog/[id]` blog details
- `/pharmaceuticals` static pharmaceuticals page

### Account and customer flows

- `/sign_in` login
- `/signup` registration
- `/forget_pass` forgot password
- `/otp` OTP verification
- `/reset-password` reset password
- `/changes_pass` change password
- `/profile` profile overview
- `/update_profile` edit profile
- `/add_address` add a shipping address
- `/my_order` order list
- `/my_order/[id]` order detail page
- `/favourite` favorites page
- `/ai_support` AI chat support

### Cart and checkout

- `/my_cart` cart page
- `/checkout` checkout page
- `/checkout/success` checkout success finalization
- `/checkout/checkout-error` checkout error route
- `/congratulations` post-payment success page
- `/check_out/success` extra success route currently present in the repo

### CMS-style pages

- `/about_us`
- `/contact_us`
- `/privacy_policy`
- `/terms_conditions`

## Project Structure

```text
src/
  app/                  Next.js App Router pages and API routes
  components/           UI components by feature area
  redux/                Store setup, slices, and RTK Query APIs
  utils/                Base URL, token helpers, auth-aware base query
public/                 Static assets and images
```

Useful folders:

- [src/app](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/app)
- [src/components](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/components)
- [src/redux](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/redux)
- [src/utils](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/utils)

## Data Flow and State Management

Redux is wired through [src/redux/ReduxProvider.jsx](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/redux/ReduxProvider.jsx) and [src/redux/store.js](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/redux/store.js).

Key points:

- RTK Query handles backend communication
- Auth state lives in `authSlice` and is persisted to `localStorage`
- Cart state lives in `cartSlice`
- Cart state is hydrated from local storage on load
- Cart data is also refreshed from the backend and synced into Redux

## Important Implementation Notes

### Authentication

- Signup supports profile image upload and an optional GDC number
- Login stores the decoded JWT payload plus raw token in local storage
- OTP verification is used during registration and password recovery
- Reset password depends on a `resetToken` stored in local storage

### Checkout

- Checkout currently uses address selection plus order creation through the backend
- `paymentMethod: "bank"` is mapped to `"stripe"` before the order request is sent
- On success, the backend can return a redirect URL for payment

### Static and CMS content

- About, Privacy Policy, and Terms pages are fetched by page key from the backend CMS API
- Contact info is fetched from the backend and the contact form posts back to the API

## Current Repository Notes

These are worth knowing if you are maintaining or extending the project:

- The API base URL is hardcoded in [src/utils/getBaseUrl.js](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/utils/getBaseUrl.js), so environment switching is not fully config-driven yet
- The favorites page at [src/app/favourite/Favorite.jsx](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/app/favourite/Favorite.jsx) is still static mock data
- The order detail page at [src/app/my_order/[id]/page.jsx](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/app/my_order/[id]/page.jsx) is currently a placeholder component with hardcoded sample content
- The procedure detail route at [src/app/procedure_guide/[id]/page.jsx](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/app/procedure_guide/[id]/page.jsx) fetches data but the product listing portion is not fully rendered
- There are duplicate home entry files: [src/app/page.js](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/app/page.js) and [src/app/page.jsx](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/app/page.jsx)
- There is an extra success route at [src/app/check_out/success/page.jsx](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/app/check_out/success/page.jsx) that currently returns a placeholder `<div>page</div>`
- [src/app/checkout/success/CheckoutSuccessContent.jsx](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/app/checkout/success/CheckoutSuccessContent.jsx) exists but is empty; the active implementation is in [src/components/checkout/CheckoutSuccessContent.jsx](/c:/Users/kazim/Documents/Goal/dental_ecom_website/src/components/checkout/CheckoutSuccessContent.jsx)

## Security Note

During the codebase review, the tracked versions of the config files below included normal config at the top and unexpected obfuscated trailing code afterward:

- [next.config.mjs](/c:/Users/kazim/Documents/Goal/dental_ecom_website/next.config.mjs)
- [postcss.config.mjs](/c:/Users/kazim/Documents/Goal/dental_ecom_website/postcss.config.mjs)

Windows Defender also quarantined those working-tree files while they were being inspected. The current working tree has been restored with the intended clean config, but you should still audit the repository history or original source before treating it as production-safe.

## Gaps

- No automated tests are included in the repository
- No `.env.example` file is included
- Some routes are clearly production-ready, while others are scaffolded or placeholder implementations

## Recommended Next Cleanup Steps

1. Move API base URL configuration to environment variables
2. Remove duplicate route files and placeholder pages
3. Audit the history/source of `next.config.mjs` and `postcss.config.mjs`
4. Finish the procedure detail and order detail pages
5. Add an `.env.example`
6. Add linting and test verification to the development workflow
