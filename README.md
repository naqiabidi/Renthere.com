# RentHere Rental Marketplace Backend & Frontend

RentHere is a modern appliance and equipment rental marketplace connecting customers with verified rental businesses. It features a complete Next.js App Router frontend and a production-ready REST API backend built with Mongoose, JWT HTTP-only cookie authentication, Cloudinary, Nodemailer, and Razorpay payment integration.

---

## 🚀 Features

* **Browse & Discover**: View high-quality catalog items across multiple appliance categories.
* **Unified Search & Filters**: Search catalog by keyword, category, city location, price boundaries, ratings, and custom date availability.
* **Role Isolation**: Strictly separated customer and business owner dashboards.
* **HTTP-Only Session Cookies**: Modern secure JWT authentication stored in HTTP-Only cookies.
* **Booking & Scheduling**: Automated day counts, deposit calculation, calendar blocking, and status workflows (Accept/Reject/Complete).
* **Razorpay Payment Gateway**: Orders generation and secure verification using HMAC signature checking.
* **Automated Aggregated Ratings**: Auto-recalculates average ratings for products and businesses on review additions, edits, or deletes.
* **Email Verification & Resets**: Nodemailer integration for verifying emails and resetting passwords.
* **Real-time Notifications**: Custom Mongoose alert notifications logged dynamically.
* **Cloudinary Media Manager**: Reusable stream buffer helper to upload files/images directly.

---

## 🛠️ Tech Stack

* **Framework**: Next.js 16 (App Router)
* **Database**: MongoDB Atlas & Mongoose
* **Authentication**: JWT Cookie + NextAuth (Hybrid Session Engine)
* **Validation**: Zod Schemas
* **Media Uploads**: Cloudinary
* **Email Delivery**: Nodemailer (SMTP)
* **Payments**: Razorpay
* **Styling**: Tailwind CSS

---

## 📁 API Endpoints

### 1. Authentication (`/api/auth`)
* `POST /api/auth/register` - Registers customer or business owner, hashes credentials, sets HTTP-only session cookie, dispatches verification email.
* `POST /api/auth/login` - Authenticates user and issues HTTP-only cookie.
* `POST /api/auth/logout` - Clears the session cookie.
* `GET /api/auth/me` - Retrieves current logged-in user profile.
* `PATCH /api/auth/profile` - Updates profile details.
* `POST /api/auth/change-password` - Changes password (requires old password).
* `POST /api/auth/forgot-password` - Generates reset token and dispatches reset email.
* `POST /api/auth/reset-password` - Updates password using valid reset token.
* `GET /api/auth/verify-email` - Validates email token and redirects to login screen.

### 2. Business Management (`/api/business`)
* `POST /api/business` - Creates business profile (for business owners).
* `GET /api/business` - Fetches owner's business details.
* `PATCH /api/business/[id]` - Updates business settings (Logo/Banner/Address).
* `POST /api/business/upload-logo` & `POST /api/business/upload-banner` - Stream uploads media to Cloudinary.
* `GET /api/business/stats` - Compiles dashboard stats (Revenues, Occupancy ratio, Listing volume).

### 3. Product Listings (`/api/products`)
* `POST /api/products` - Adds a new product to inventory.
* `GET /api/products` - Unified catalog query (supports sorting, pagination, search text, city, price, and availability dates).
* `PATCH /api/products/[id]` - Edits product specifications.
* `DELETE /api/products/[id]` - Deletes listing.
* `POST /api/products/upload-images` - Handles multiple image uploads to Cloudinary.
* `PATCH /api/products/[id]/quantity` - Adjusts available inventory counts.
* `PATCH /api/products/[id]/status` - Toggles listing visibility (`active`/`inactive`).
* `PATCH /api/products/[id]/calendar` - Blocks custom ranges in the availability calendar.

### 4. Booking Manager (`/api/bookings`)
* `POST /api/bookings` - Requests a new booking (computes prices, deposit, and dispatches alerts).
* `GET /api/bookings` - Fetches customer booking history or business request queues.
* `PATCH /api/bookings/[id]` - Cancels a booking (triggers refund logic).
* `PATCH /api/bookings/[id]/status` - Transitions request status (`accepted`/`rejected`/`completed`).

### 5. Payments Gateway (`/api/payments`)
* `POST /api/payments/order` - Generates Razorpay Order.
* `POST /api/payments/verify` - Verifies payment signature using HMAC SHA256 and activates booking.
* `POST /api/payments/[id]/refund` - Initiates standard Razorpay refund.

### 6. Review & Wishlist & Notifications
* `/api/reviews` - Add review (updates average rating), update/delete review.
* `/api/wishlist` - GET, POST (Add), DELETE (Remove) bookmark items.
* `/api/notifications` - GET user alerts, PATCH (mark all as read).

---

## ⚡ Postman Collection Testing

We have provided a complete Postman Collection file at the root of the project:
`postman_collection.json`

### Import Guide:
1. Open Postman.
2. Click **Import** in the top-left corner.
3. Drag and drop the `postman_collection.json` file.
4. Set the `base_url` variable to match your target host (defaults to `http://localhost:3000` for local dev).

---

## ☁️ Render Deployment Steps

Follow these steps to deploy the application on Render without any compilation or database connection issues:

### 1. Build Verification (Render Compatibility)
The connection helpers are designed to **defer database initialization to execution time** (rather than module import/evaluation time). This ensures that Next.js static page optimization during `next build` compiles successfully without requiring a live MongoDB Atlas connection inside the build environment.

### 2. Create Render Web Service
1. Log in to [Render](https://render.com/).
2. Click **New +** and select **Web Service**.
3. Connect your GitHub repository.

### 3. Build & Start Commands
Configure your Render Web Service settings as follows:
* **Runtime**: `Node`
* **Build Command**: `npm run build`
* **Start Command**: `npm start`

### 4. Configure Environment Variables
Inside Render's **Environment** tab, configure the following variables:

| Variable Name | Description | Example / Recommended Value |
| --- | --- | --- |
| `MONGODB_URI` | MongoDB Atlas Connection URI | `mongodb+srv://user:pass@cluster.mongodb.net/dbname` |
| `JWT_SECRET` | Secret Key for signing session tokens | Generate: `openssl rand -base64 32` |
| `JWT_EXPIRE` | Session expiration duration | `7d` |
| `NEXTAUTH_SECRET` | NextAuth secret key (for compatibility) | Generate: `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Application URL (matching deploy host) | `https://renthere.onrender.com` |
| `CLOUDINARY_CLOUD_NAME`| Cloudinary Cloud Name | Obtained from Cloudinary Dashboard |
| `CLOUDINARY_API_KEY` | Cloudinary API Key | Obtained from Cloudinary Dashboard |
| `CLOUDINARY_API_SECRET` | Cloudinary API Secret | Obtained from Cloudinary Dashboard |
| `SMTP_HOST` | SMTP server host address | e.g. `smtp.sendgrid.net` |
| `SMTP_PORT` | SMTP port | `587` or `465` |
| `SMTP_USER` | SMTP username credential | e.g. `apikey` |
| `SMTP_PASS` | SMTP password credential | SMTP API Key or Password |
| `SMTP_FROM` | Outgoing sender email address | `noreply@yourdomain.com` |
| `RAZORPAY_KEY_ID` | Razorpay API Key ID (test or live) | `rzp_test_xxxxxx` |
| `RAZORPAY_KEY_SECRET` | Razorpay API Key Secret | `xxxxxxxxxxxxxxxxxxxx` |

---

## 🏁 Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Setup local variables**:
   Create a `.env.local` file by copying `.env.example` and filling in your credentials.
3. **Launch the development server**:
   ```bash
   npm run dev
   ```
4. **Open the application**:
   Navigate to [http://localhost:3000](http://localhost:3000) inside your web browser.
