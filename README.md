# PARFUMANTO — Perfume E-commerce

A React + Vite e-commerce learning project using React Router, Redux Toolkit,
TanStack Query, Axios, Tailwind CSS, and JSON Server.

## Requirements

- Node.js 18 or newer
- npm (included with Node.js)

## Run the project

1. Extract the ZIP file.
2. Open the `parfumanto` folder in VS Code.
3. Open the VS Code terminal in that folder (the folder containing `package.json`).
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the frontend and JSON Server together:

   ```bash
   npm run dev
   ```

6. Open the Vite URL shown in the terminal (normally `http://localhost:5180`).

The frontend runs on port `5180`. JSON Server runs on port `3002`.
Keep the terminal running while you use the website.

The homepage includes a fragrance hero section, shop-by-collection cards,
bestsellers loaded from JSON Server, the Parfumanto brand story, and a newsletter
form. The desktop and mobile navigation both include Home, Shop, Brands, About,
Contact, Wishlist, Cart, and account links.

## Demo account

- Email: `demo@parfumanto.com`
- Password: `demo1234`

Login is only required for checkout and account pages. Visitors can browse the
store without signing in.

## Project structure

```text
parfumanto/
├── db.json
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── Hero.jsx
    │   ├── ProductCard.jsx
    │   ├── ProtectedRoute.jsx
    │   └── ...
    ├── hooks/
    │   └── useData.js
    ├── pages/
    │   ├── Home.jsx
    │   ├── Shop.jsx
    │   ├── ProductDetails.jsx
    │   ├── Cart.jsx
    │   ├── Wishlist.jsx
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   ├── Profile.jsx
    │   ├── Orders.jsx
    │   └── ...
    ├── redux/
    │   ├── store.js
    │   ├── authSlice.js
    │   ├── cartSlice.js
    │   └── wishlistSlice.js
    ├── routes/
    │   └── AppRoutes.jsx
    └── services/
        ├── api.js
        ├── authService.js
        ├── productService.js
        └── orderService.js
```

## Useful commands

```bash
npm run dev      # Start frontend + JSON Server
npm run client   # Start only the frontend
npm run server   # Start only JSON Server
npm run build    # Create a production build
npm run preview  # Preview the production build
```

## Troubleshooting

- If `npm` or `node` is not recognized, install Node.js and reopen VS Code.
- If port `3002` is already in use, stop the other JSON Server terminal first.
- If dependencies behave unexpectedly, close the dev server, delete `node_modules`,
  then run `npm install` again.
- Do not copy the `node_modules` folder from another computer. Install dependencies
  on your own computer with `npm install`.
- Product photos currently use remote image URLs in `db.json`, so an internet
  connection is needed for those images to load.

## Learning-project note

This project uses JSON Server and stores demo passwords as plain text. It is for
practice only, not production authentication or real payments.

## Admin panel (added)

The admin workspace is available at `/admin`. Both customers and admins use the shared sign-in page at `/login`; enter a customer email or an admin email/ID. The saved account role (`user` or `admin`) determines which protected routes it can access. Admins are looked up in the JSON Server `admins` collection; customer accounts cannot pass the admin guard. `/admin/login` redirects to the shared sign-in page.


**Demo logins**
- Customer email: `demo@parfumanto.com`
- Customer password: `demo1234`
- Admin ID: `1`
- Admin email: `admin@parfumanto.com`
- Admin password: `admin123`

### Run the app

```bash
npm install
npm run dev
```

Vite runs at `http://localhost:5180` and JSON Server at `http://localhost:3002` (the API URL can be changed with `VITE_API_URL`). The admin panel includes a dashboard revenue chart, product CRUD and pagination, a recoverable deleted-products page, customer blocking/unblocking, and order details/status updates.

> Demo-only authentication: JSON Server stores plaintext demo credentials and is not production-safe. Use a real backend with hashed passwords, server-side role checks, and secure sessions before deploying.
