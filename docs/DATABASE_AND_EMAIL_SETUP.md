# Database & Email Configuration Guide

Your portfolio backend is fully wired with:
1. **MongoDB Database Storage**: Automatically stores incoming contact inquiries in the `contact_messages` collection.
2. **Instant Email Notifications**: Sends an immediate HTML alert to your inbox (`ksaheem7055@gmail.com`) with the sender's name, email, timestamp, message, and a 1-click Reply button.

---

## Step 1: Create your local `.env.local` file

In the root of your portfolio project (`My_Portfolio/`), create a file named `.env.local`.
*(Note: `.env.local` is already in `.gitignore` so your credentials will never be committed to GitHub).*

Paste the following into `.env.local`:

```env
# ------------------------------------------------------------------------------
# 1. MONGODB DATABASE
# ------------------------------------------------------------------------------
# Paste your MongoDB Atlas connection string here:
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/portfolio?retryWrites=true&w=majority

# ------------------------------------------------------------------------------
# 2. GMAIL EMAIL NOTIFICATIONS
# ------------------------------------------------------------------------------
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=ksaheem7055@gmail.com
SMTP_PASS=your_16_character_app_password
CONTACT_RECEIVER_EMAIL=ksaheem7055@gmail.com
```

---

## Step 2: How to get your free MongoDB Atlas Connection String
1. Go to [cloud.mongodb.com](https://cloud.mongodb.com/) and sign in (or create a free account).
2. Create a free **M0 cluster** (100% free forever).
3. Under **Security** -> **Database Access**, create a user (e.g., `saheem_admin` and set a password).
4. Under **Security** -> **Network Access**, click **Add IP Address** and choose **Allow Access from Anywhere (`0.0.0.0/0`)**.
5. Click **Connect** on your cluster -> choose **Drivers (Node.js)**.
6. Copy the connection string and paste it into `MONGODB_URI` in `.env.local`.

---

## Step 3: How to get your Gmail App Password (takes 60 seconds)
Google requires an **App Password** for automated scripts like contact forms:
1. Open [myaccount.google.com/security](https://myaccount.google.com/security).
2. Ensure **2-Step Verification** is turned ON.
3. Open [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).
4. Enter an app name: `Portfolio Contact Form` and click **Create**.
5. Google will display a **16-character password** (e.g., `abcd efgh ijkl mnop`).
6. Copy and paste those 16 characters (without spaces) into `SMTP_PASS` in your `.env.local`.

---

## Step 4: Restart the Dev Server
After creating `.env.local`, restart Next.js dev server:
```bash
npm run dev
```

Whenever anyone fills out the contact form on your portfolio website:
- Their message is saved permanently to your MongoDB database.
- You instantly receive an email alert with their message and contact details!
