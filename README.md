POS System Frontend Customer Cashier

Visit for demo:
Admin: <a href='https://pos-system-admin-panel.vercel.app/login'>Admin Panel</a> <strong>(Remember to register first, otherwise you wont be able to see cause of JWT authentication)</strong><br />
Chef: <a href='https://pos-system-chef-panel.vercel.app/login'>Chef Panel</a> <strong>(Remember to register first, otherwise you wont be able to see cause of JWT authentication)</strong>
<br />
Cashier/customer: <a href='https://pos-system-cashier-customer.vercel.app/login'>Cashier/Customer panel</a> <strong>(Remember to register first, otherwise you wont be able to see cause of JWT authentication)</strong>

<strong>🚨 If someone wanted to solve bug by contributing to this project just clone the repo fork it then send pull req.</strong>

This is the frontend part of a full-featured POS System for customers and cashiers. It is built with React and designed to work seamlessly with the backend API. The app allows customers to place orders, view menus, and for cashiers to manage orders efficiently.

Features

View available products and menus

Place orders and process payments

Dynamic order updates

User authentication for cashiers and customers

Responsive and user-friendly interface

Project Structure

The repository follows a monorepo style and can host multiple frontend apps in separate folders. For this project, the focus is on the customer and cashier frontend.

pos-sys
 ├ admin
 ├ customer
 └ chef


Each folder has its own React app, package.json, and build setup. You can deploy them individually using Vercel by pointing to the specific folder as the root directory.

Getting Started

To run the app locally:

Clone the repository

git clone https://github.com/abdulrafay17/POS_SYSTEM-frontend-1-customer-Cashier.git


Navigate to the app folder

cd customer


Install dependencies

npm install


Start the development server

npm run dev


Open the app in your browser (default on http://localhost:5173
)

Repeat the steps for other folders like admin or chef to run their apps locally.

Deployment

Each app folder can be deployed individually on Vercel:

Import the monorepo

Set the root directory to the folder you want to deploy (admin, customer, or chef)

Vercel will automatically detect React, install dependencies, build, and deploy

Notes

Ensure your backend API is running and accessible by the frontend apps

Keep your .env variables for API URLs updated according to deployment

This frontend is designed to work with JWT-based authentication and your backend endpoints

License

MIT License
