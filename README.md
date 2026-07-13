# RentHere Rental Marketplace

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

## 🔧 Installation

Ensure you have [Node.js](https://nodejs.org/) installed, then spin up the environment:

1. Clone the repository to your local machine.
2. Navigate to the root directory and install dependencies:
   ```bash
   npm install
   ```

---

## ⚙️ Setup & Environment Variables

Copy the template environment variables file to create your local config:
```bash
cp .env.example .env.local
```

### Centralized Zod Validation (`src/lib/env.ts`)
RentHere uses a centralized schema validator via Zod to enforce constraints on startup:
* **Required** variables block server startup in production if they are missing.
* **Optional** variables fall back to safe defaults (e.g., mailer or payments will mock transactions/emails during local testing if keys are absent).

#### Complete Environment Variable Settings

| Variable Name | Required | Default / Placeholder | Purpose |
| --- | --- | --- | --- |
| `NODE_ENV` | No | `development` | Environment mode (`development`, `production`, `test`) |
| `APP_NAME` | No | `RentHere` | Name of the application |
| `APP_URL` | No | `http://localhost:3000` | Canonical address of the app |
| `PORT` | No | `3000` | Port server runs on |
| `LOG_LEVEL` | No | `info` | Logging verbosity |
| `MONGODB_URI` | **Yes** | *None* | MongoDB Atlas connection URI |
| `JWT_SECRET` | **Yes** | *None* | JWT encryption secret (Minimum 32 characters) |
| `JWT_EXPIRE` | No | `7d` | Session expiry length |
| `NEXTAUTH_SECRET` | No | *None* | NextAuth signature key (for compatibility) |
| `NEXTAUTH_URL` | No | `http://localhost:3000` | Redirect URL for OAuth providers |
| `GOOGLE_CLIENT_ID` | No | *None* | Google OAuth Client ID |
| `GOOGLE_CLIENT_SECRET`| No | *None* | Google OAuth Client Secret |
| `GITHUB_CLIENT_ID` | No | *None* | GitHub OAuth Client ID |
| `GITHUB_CLIENT_SECRET`| No | *None* | GitHub OAuth Client Secret |
| `CLOUDINARY_CLOUD_NAME`| No | *None* | Cloudinary account name |
| `CLOUDINARY_API_KEY` | No | *None* | Cloudinary credentials Key |
| `CLOUDINARY_API_SECRET`| No | *None* | Cloudinary credentials Secret |
| `SMTP_HOST` | No | *None* | SMTP outgoing mail server host |
| `SMTP_PORT` | No | `587` | SMTP mail server port |
| `SMTP_USER` | No | *None* | SMTP username |
| `SMTP_PASS` | No | *None* | SMTP password |
| `SMTP_FROM` | No | `noreply@renthere.com` | Verification sender address |
| `RAZORPAY_KEY_ID` | No | *None* | Razorpay Account key ID |
| `RAZORPAY_KEY_SECRET` | No | *None* | Razorpay Account secret key |
| `OPENAI_API_KEY` | No | *None* | OpenAI API Key (if needed) |
| `GEMINI_API_KEY` | No | *None* | Gemini API Key (if needed) |
| `UPLOAD_MAX_SIZE` | No | `10485760` (10MB) | Maximum file size in bytes |
| `UPLOAD_ALLOWED_TYPES`| No | `image/png,image/jpeg,image/webp` | Allowed MIME formats |
| `ENABLE_EMAIL_VERIFICATION` | No | `true` | Requires email confirmation on register |
| `ENABLE_PAYMENTS` | No | `false` | Enable/Disable credit checkout |
| `ENABLE_ANALYTICS` | No | `false` | Track user actions analytics |

---

## 🏃 Local Development

Launch the development server:
```bash
npm run dev
```

Open your browser and navigate to [http://localhost:3000](http://localhost:3000) to view the interface.

---

## ☁️ Production Deployment (Render)

RentHere is ready for automated deployments on [Render](https://render.com/).

### 1. Create a New Web Service
1. Link your GitHub account to Render.
2. Select **New +** > **Web Service**.
3. Choose the `RentHere` repository.

### 2. Build & Start Settings
Configure your service parameters:
* **Runtime**: `Node`
* **Build Command**: `npm run build`
* **Start Command**: `npm start`

### 3. Add Environment Variables
Add the required variables under the **Environment** tab:
```env
MONGODB_URI=mongodb+srv://admin:secure_pass@cluster.mongodb.net/renthere
JWT_SECRET=generate_a_secure_random_string_at_least_64_characters_long
NODE_ENV=production
APP_URL=https://renthere.onrender.com
NEXTAUTH_URL=https://renthere.onrender.com
```

Any other settings (Cloudinary, Razorpay, Nodemailer) are optional and can be left unset; the application will fall back to simulation/test values automatically.

---

## 🔍 Troubleshooting

### Build-Time Connection Failures
Next.js statically optimizes routes during `next build`. In typical setups, this fails if a live MongoDB connection is initiated at module evaluation. 
* **Fix**: RentHere's `dbConnect()` is executed strictly inside handler bodies on demand. Validation in `src/lib/env.ts` is skipped automatically during the build phase (`phase-production-build`) so builds do not require live credentials in your CI/CD container.

### Startup Crash
If the service crashes at startup with `Startup blocked: Missing required environment variables`, ensure that:
1. `MONGODB_URI` is set correctly.
2. `JWT_SECRET` is defined and contains at least 32 characters.
