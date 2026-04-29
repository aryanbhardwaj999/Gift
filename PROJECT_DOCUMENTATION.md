# 📚 Complete Project Documentation

## 🚀 Quick Reference - Where to View Customer Submissions

**All form submissions are stored in Firebase Firestore. Here's how to view them:**

### 📧 View Contact Form Submissions
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: **fonbee-7bf7c**
3. Click **Firestore Database** → **contactSubmissions** collection
4. View all customer contact messages with name, email, and message

### ❓ View Query/FAQ Submissions
1. Firebase Console → **Firestore Database** → **querySubmissions** collection
2. View all customer questions with name, email, and query

### 🛒 View Order Requests
1. Firebase Console → **Firestore Database** → **orderSubmissions** collection
2. View all order requests with product, quantity, customer details, and requirements

**Direct Link:** [View All Submissions](https://console.firebase.google.com/project/fonbee-7bf7c/firestore)

**Note:** EmailJS sends you notification emails (optional). All data is permanently stored in Firestore.

---

## 🛠️ Technologies & Languages Used

### Core Technologies

- **React 18.2.0** - JavaScript library for building user interfaces
- **JavaScript (ES6+)** - Programming language
- **CSS3** - Styling language
- **HTML5** - Markup language

### Build Tools & Development

- **Vite 5.0.8** - Fast build tool and development server
- **ESLint** - Code linting and quality tool
- **React Router DOM 6.20.0** - Routing library (installed but not currently used)

### Backend & Authentication

- **Firebase 10.7.1** - Backend-as-a-Service for:
  - User Authentication (Email/Password & Google Sign-in)
  - User Management

### Styling Approach

- **CSS Modules** - Component-scoped styling
- **CSS Variables** - Theme colors and reusable values
- **Responsive Design** - Mobile-first approach

---

## 📁 Project Structure

```
gift 2/
├── public/                    # Static assets (images, icons, etc.)
├── src/                       # Source code
│   ├── components/           # React components
│   │   ├── AuthModal.jsx     # Login/Register modal
│   │   ├── Contact.jsx       # Contact section
│   │   ├── Footer.jsx        # Footer component
│   │   ├── Header.jsx        # Navigation header
│   │   ├── Hero.jsx          # Hero/Homepage section
│   │   ├── Notification.jsx  # Toast notifications
│   │   ├── OrderModal.jsx    # Order form modal
│   │   ├── Products.jsx      # Products listing
│   │   ├── Queries.jsx       # FAQ/Query form
│   │   └── WhatsAppButton.jsx # Floating WhatsApp button
│   ├── config/               # Configuration files
│   │   └── whatsapp.js       # WhatsApp number config
│   ├── firebase/             # Firebase setup
│   │   ├── auth.js           # Authentication functions
│   │   └── config.js         # Firebase configuration
│   ├── App.jsx               # Main app component
│   ├── App.css               # App-level styles
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles & CSS variables
├── index.html                # HTML template
├── package.json              # Dependencies & scripts
├── vite.config.js            # Vite configuration
└── README.md                 # Project readme
```

---

## 📄 File-by-File Explanation

### 🎯 Entry Point Files

#### `index.html`

**Location:** Root directory  
**Purpose:** HTML template that loads the React app  
**What to change:**

- Page title: `<title>` tag
- Meta tags for SEO
- Font imports (currently Poppins & Inter)

#### `src/main.jsx`

**Location:** `src/main.jsx`  
**Purpose:** React app entry point, renders App component  
**Rarely needs changes** - Only modify if adding providers or global setup

---

### 🎨 Main Application Files

#### `src/App.jsx`

**Location:** `src/App.jsx`  
**Purpose:** Main application component that orchestrates all sections  
**What it does:**

- Manages user authentication state
- Controls modal visibility (Auth, Order)
- Handles order click events
- Shows notifications
- Renders all page sections

**What to change:**

- Add/remove sections
- Modify notification messages
- Change order flow logic

#### `src/App.css`

**Location:** `src/App.css`  
**Purpose:** App-level styles  
**What to change:**

- Global app container styles
- App-specific animations

#### `src/index.css`

**Location:** `src/index.css`  
**Purpose:** Global styles and CSS variables  
**What to change:**

- **Theme colors** (lines 7-16): Change yellow theme colors
- **Fonts** (line 19): Change default font family
- **Button styles** (lines 40-72): Modify button appearance
- **Section styles** (lines 74-94): Change section spacing/titles
- **Animations** (lines 96-149): Add/modify animations
- **Scrollbar** (lines 151-167): Customize scrollbar
- **Responsive breakpoints** (lines 175-189): Adjust mobile styles

---

### 🧩 Component Files

#### `src/components/Header.jsx` & `Header.css`

**Location:** `src/components/Header.jsx`  
**Purpose:** Navigation header with logo and menu  
**What to change:**

- **Logo text** (line 37): Change "Fonbee" to your brand name
- **Logo icon** (line 36): Change emoji or add image
- **Navigation links** (lines 41-44): Add/remove menu items
- **User display** (line 48): Modify how user name appears
- **Mobile menu** (lines 60-68): Adjust mobile menu toggle

**Styling:** `Header.css`

- Header background, logo styles, navigation hover effects
- Mobile menu animations

---

#### `src/components/Hero.jsx` & `Hero.css`

**Location:** `src/components/Hero.jsx`  
**Purpose:** Homepage hero section with main message  
**What to change:**

- **Title text** (lines 34-36): Change main heading
- **Subtitle** (lines 38-41): Modify description text
- **Button text** (line 42): Change CTA button text
- **Social media links** (lines 46-60): Update Instagram, Facebook, YouTube URLs

**Styling:** `Hero.css`

- Hero background gradient (yellow theme)
- Title animations
- Social links styling
- Scroll indicator

---

#### `src/components/Products.jsx` & `Products.css`

**Location:** `src/components/Products.jsx`  
**Purpose:** Display product catalog  
**What to change:**

- **Product data** (lines 4-54): Add/remove/edit products
- **Section title** (line 91): Change "Top Collections"
- **Section subtitle** (line 92): Modify description

**How to add a product:**

```javascript
{
  id: 13,  // Unique ID (use next number)
  name: 'Product Name',
  description: 'Product description here',
  image: 'https://images.unsplash.com/photo-...',  // Image URL
  category: 'Category Name'  // e.g., '3D Mobile Skin', 'Accessories'
}
```

**How to remove a product:**

- Delete the product object from `productsData` array

**Styling:** `Products.css`

- Product card layout
- Grid responsiveness
- Hover effects
- Image animations

---

#### `src/components/Contact.jsx` & `Contact.css`

**Location:** `src/components/Contact.jsx`  
**Purpose:** Contact information and contact form  
**What to change:**

- **Email** (line 44): Update email address
- **Phone** (line 52): Change phone number
- **Address** (line 60): Update location
- **WhatsApp links** (lines 68-83): WhatsApp contact options
- **Map location** (line 144): Update Google Maps embed URL
- **Form fields** (lines 99-132): Add/remove form fields

**Styling:** `Contact.css`

- Contact info layout
- Form styling
- Map container
- Success message

---

#### `src/components/Footer.jsx` & `Footer.css`

**Location:** `src/components/Footer.jsx`  
**Purpose:** Site footer with links and contact info  
**What to change:**

- **Logo** (line 13): Change brand name
- **Description** (lines 15-18): Update footer description
- **Quick links** (lines 24-27): Add/remove navigation links
- **Contact info** (lines 34-36): Update email, phone, address
- **Social links** (lines 43-62): Update Instagram, Facebook, YouTube, WhatsApp
- **Copyright** (line 68): Change company name

**Styling:** `Footer.css`

- Footer background (yellow gradient)
- Link hover effects
- Social icons
- Responsive layout

---

#### `src/components/Queries.jsx` & `Queries.css`

**Location:** `src/components/Queries.jsx`  
**Purpose:** FAQ section and query form  
**What to change:**

- **FAQ items** (lines 6-30): Add/remove FAQ questions
- **Form fields** (lines 50-80): Modify query form
- **Success message** (lines 85-90): Change confirmation text

**How to add FAQ:**

```javascript
{
  question: 'Your question here?',
  answer: 'Your answer here.'
}
```

**Styling:** `Queries.css`

- FAQ accordion styles
- Form styling
- Success icon

---

#### `src/components/AuthModal.jsx` & `AuthModal.css`

**Location:** `src/components/AuthModal.jsx`  
**Purpose:** Login and registration modal  
**What to change:**

- **Title text** (lines 67-68): Modify welcome messages
- **Subtitle** (lines 69-73): Change description text
- **Form fields** (lines 78-115): Add/remove registration fields
- **Google button** (lines 126-150): Modify Google sign-in button

**Styling:** `AuthModal.css`

- Modal overlay
- Form styling
- Google button
- Error messages

---

#### `src/components/OrderModal.jsx` & `OrderModal.css`

**Location:** `src/components/OrderModal.jsx`  
**Purpose:** Order form modal  
**What to change:**

- **Form fields** (lines 50-100): Add/remove order fields
- **Success message** (lines 105-120): Modify confirmation text
- **Order processing** (lines 25-40): Change how orders are handled

**Styling:** `OrderModal.css`

- Modal layout
- Form styling
- Success animation

---

#### `src/components/Notification.jsx` & `Notification.css`

**Location:** `src/components/Notification.jsx`  
**Purpose:** Toast notifications  
**What to change:**

- **Notification types** (lines 10-20): Add new notification types
- **Auto-close timing** (line 25): Change display duration

**Styling:** `Notification.css`

- Notification positioning
- Color coding (info, success, warning, error)
- Animations

---

#### `src/components/WhatsAppButton.jsx` & `WhatsAppButton.css`

**Location:** `src/components/WhatsAppButton.jsx`  
**Purpose:** Floating WhatsApp button  
**What to change:**

- **Button position** (CSS): Modify floating position
- **Icon** (line 15): Change WhatsApp icon
- **Message** (line 8): Update default message

**Styling:** `WhatsAppButton.css`

- Floating button position
- Hover effects
- Animation

---

### ⚙️ Configuration Files

#### `src/config/whatsapp.js`

**Location:** `src/config/whatsapp.js`  
**Purpose:** WhatsApp number configuration  
**What to change:**

- **WHATSAPP_NUMBER** (line 7): Your WhatsApp number
- **DEFAULT_MESSAGE** (line 10): Default pre-filled message

**Format:** Country code + number, no spaces or + sign

- Example: `919828282410` for +91 9828282410

---

#### `src/config/email.js`

**Location:** `src/config/email.js`  
**Purpose:** EmailJS configuration for notification emails  
**What to change:**

- **EMAILJS_SERVICE_ID**: Your EmailJS service ID
- **EMAILJS_NOTIFICATION_TEMPLATE_ID**: Single template ID for all notifications
- **EMAILJS_PUBLIC_KEY**: Your EmailJS public key

**Note:** All form submissions (contact, queries, orders) are stored in Firebase Firestore. EmailJS is only used to send you notification emails. You can view all submissions in Firebase Console.

**Setup Instructions:**

1. Go to [EmailJS](https://www.emailjs.com/) and create a free account
2. Create **ONE email service** (e.g., Gmail)
3. Create **ONE template** with these fields:
   - `from_name` - Customer's name
   - `from_email` - Customer's email
   - `message` - Full submission details
   - `subject` - Email subject (optional)
   - `source` - Form type (contact/query/order)
4. Copy the Service ID, Template ID, and Public Key
5. Update `src/config/email.js` with your values

---

### 🔥 Firebase Files

#### `src/firebase/config.js`

**Location:** `src/firebase/config.js`  
**Purpose:** Firebase project configuration  
**What to change:**

- **firebaseConfig** (lines 6-13): Your Firebase project credentials
- Get these from Firebase Console → Project Settings

**⚠️ Important:** Never commit real Firebase credentials to public repositories!

#### `src/firebase/auth.js`

**Location:** `src/firebase/auth.js`  
**Purpose:** Authentication functions  
**What it provides:**

- `registerWithEmail()` - Email registration
- `loginWithEmail()` - Email login
- `loginWithGoogle()` - Google sign-in
- `logout()` - User logout
- `onAuthStateChange()` - Auth state listener

**Rarely needs changes** - Only modify if adding new auth methods

#### `src/firebase/submissions.js`

**Location:** `src/firebase/submissions.js`  
**Purpose:** Save form submissions to Firestore  
**What it provides:**

- `saveContactSubmission()` - Saves contact form data
- `saveQuerySubmission()` - Saves query/FAQ form data
- `saveOrderSubmission()` - Saves order request data

**All submissions are stored in Firebase Firestore** - View them in Firebase Console:
- Contact submissions → `contactSubmissions` collection
- Query submissions → `querySubmissions` collection
- Order submissions → `orderSubmissions` collection

**How to View Submissions:**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (`fonbee-7bf7c`)
3. Click **Firestore Database** in the left menu
4. You'll see three collections:
   - `contactSubmissions` - All contact form submissions
   - `querySubmissions` - All query/FAQ form submissions
   - `orderSubmissions` - All order requests
5. Click on any collection to view all submissions
6. Each document contains:
   - Customer name, email, phone (if provided)
   - Message/query/order details
   - Timestamp (when submitted)
   - Status (new/pending/completed)

**Firestore Setup (One-Time):**

1. Go to Firebase Console → Your Project
2. Click **Firestore Database** → **Create database**
3. Choose **Start in test mode** (for development)
4. Select a location (choose closest to your users)
5. Click **Enable**

**Security Rules (Important for Production):**

For production, update Firestore rules to prevent unauthorized access:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write only for authenticated users (admin)
    match /{collection}/{document} {
      allow read, write: if request.auth != null;
    }
  }
}
```

**Note:** For now, test mode allows read/write access. Update rules before going live!

---

### 📦 Configuration Files

#### `package.json`

**Location:** Root directory  
**Purpose:** Project dependencies and scripts  
**What to change:**

- **Dependencies** (lines 10-14): Add/remove npm packages
- **Scripts** (lines 5-9): Modify build commands

**Commands:**

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

#### `vite.config.js`

**Location:** Root directory  
**Purpose:** Vite build configuration  
**What to change:**

- **Port** (line 7): Change development server port
- **Plugins** (line 5): Add Vite plugins

---

## 🎨 Theme Customization

### Changing Colors

**File:** `src/index.css` (lines 7-16)

```css
:root {
  --primary-yellow: #ffc107; /* Main yellow */
  --secondary-yellow: #ffb300; /* Darker yellow */
  --accent-yellow: #ffd54f; /* Light yellow */
  --dark-yellow: #f57c00; /* Dark yellow for text */
  --yellow-light: #fff9c4; /* Very light yellow */
  --yellow-dark: #f9a825; /* Medium yellow */
  --white: #ffffff;
  --light-gray: #fffef7; /* Off-white */
  --dark-gray: #1a1a1a; /* Dark text */
  --text-gray: #333333; /* Medium text */
  --border-gray: #ffe082; /* Light border */
}
```

### Changing Fonts

**File:** `index.html` (line 9) and `src/index.css` (line 19)

1. Add font link in `index.html`
2. Update font-family in `src/index.css`

---

## ➕ How to Add Products

### Step 1: Open Products File

**File:** `src/components/Products.jsx`

### Step 2: Find productsData Array

**Location:** Lines 4-54

### Step 3: Add New Product

```javascript
{
  id: 13,  // Use next available number
  name: 'Your Product Name',
  description: 'Detailed product description here. Explain features and benefits.',
  image: 'https://images.unsplash.com/photo-XXXXXXXXX?w=600&h=400&fit=crop',
  category: 'Category Name'  // e.g., '3D Mobile Skin', 'Accessories', 'Cool Gadgets'
}
```

### Step 4: Get Image URL

- Use Unsplash: https://unsplash.com/
- Search for relevant image
- Copy image URL
- Add `?w=600&h=400&fit=crop` to URL

### Step 5: Save and Test

- Save the file
- Product will appear automatically (no other changes needed)

---

## ➖ How to Remove Products

### Step 1: Open Products File

**File:** `src/components/Products.jsx`

### Step 2: Find Product in Array

**Location:** Lines 4-54

### Step 3: Delete Product Object

- Delete the entire product object `{ id: X, name: ..., ... }`
- Remove the comma after the previous product

### Step 4: Save

- Product will be removed automatically

---

## 🔄 Common Modifications

### Change Company Name

**Files to update:**

1. `src/components/Header.jsx` (line 37)
2. `src/components/Footer.jsx` (line 13)
3. `index.html` (line 6) - Page title

### Change Contact Information

**Files to update:**

1. `src/config/whatsapp.js` (line 7) - WhatsApp number
2. `src/components/Contact.jsx` (lines 44, 52, 60) - Email, phone, address
3. `src/components/Footer.jsx` (lines 34-36) - Contact info

### Change Social Media Links

**Files to update:**

1. `src/components/Hero.jsx` (lines 47, 52, 57)
2. `src/components/Footer.jsx` (lines 43, 48, 53, 58)

### Change Page Title

**File:** `index.html` (line 6)

```html
<title>Your New Title Here</title>
```

### Add New Section

1. Create new component file: `src/components/NewSection.jsx`
2. Create CSS file: `src/components/NewSection.css`
3. Import in `src/App.jsx`
4. Add to render: `<NewSection />`

---

## 🎯 Important Files Summary

### Most Frequently Changed

1. **`src/components/Products.jsx`** - Add/remove products
2. **`src/components/Contact.jsx`** - Update contact info
3. **`src/components/Footer.jsx`** - Update footer links
4. **`src/config/whatsapp.js`** - WhatsApp number
5. **`src/index.css`** - Theme colors

### Configuration Files

1. **`src/firebase/config.js`** - Firebase setup (one-time)
2. **`package.json`** - Dependencies
3. **`vite.config.js`** - Build config

### Core Files (Rarely Changed)

1. **`src/App.jsx`** - Main app logic
2. **`src/main.jsx`** - Entry point
3. **`src/firebase/auth.js`** - Auth functions

---

## 🚀 Development Workflow

### Starting Development

```bash
npm install    # Install dependencies (first time only)
npm run dev    # Start development server
```

### Making Changes

1. Edit files in `src/` directory
2. Changes auto-reload in browser (Hot Module Replacement)
3. Check browser console for errors

### Building for Production

```bash
npm run build      # Create production build
npm run preview    # Preview production build
```

### Deploying

1. Run `npm run build`
2. Upload `dist/` folder to hosting (Netlify, Vercel, etc.)
3. Configure Firebase authorized domains

---

## 📱 Responsive Breakpoints

**File:** `src/index.css` (line 176)

Current breakpoint: `768px` (tablet/mobile)

To add more breakpoints:

```css
@media (max-width: 1024px) {
  /* Tablet */
}
@media (max-width: 768px) {
  /* Mobile */
}
@media (max-width: 480px) {
  /* Small mobile */
}
```

---

## 🔒 Security Notes

1. **Firebase Config:** Never commit real credentials to public repos
2. **API Keys:** Store sensitive keys in environment variables
3. **User Data:** Currently stored in Firebase (secure)
4. **Form Validation:** Add server-side validation for production

---

## 🐛 Troubleshooting

### Products Not Showing?

- Check `productsData` array syntax
- Verify image URLs are accessible
- Check browser console for errors

### Styles Not Applying?

- Clear browser cache
- Check CSS file imports
- Verify CSS class names match

### Firebase Not Working?

- Verify `src/firebase/config.js` has correct credentials
- Check Firebase Console → Authentication → Sign-in methods
- Verify authorized domains are set

### Build Errors?

- Run `npm install` to update dependencies
- Check `package.json` for version conflicts
- Clear `node_modules` and reinstall

---

## 📚 Learning Resources

- **React:** https://react.dev/
- **Firebase:** https://firebase.google.com/docs
- **Vite:** https://vitejs.dev/
- **CSS Variables:** https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties

---

## 📝 Notes

- All components use functional React hooks (useState, useEffect)
- CSS uses modern features (CSS Grid, Flexbox, CSS Variables)
- No external UI libraries - pure CSS styling
- Mobile-first responsive design
- SEO-friendly structure

---

## 📦 Combined Setup & Reference Guides

Below are the contents of all the separate setup/reference files that have now been merged into this single documentation file, so you only have **one place** to look for instructions.

---

### 1️⃣ Core Setup (`SETUP.md`)

# Corporate Gifting Website - Setup Guide

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Firebase Configuration

#### Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add Project" or select an existing project
3. Follow the setup wizard

#### Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password** authentication
3. Enable **Google** authentication (add your project's support email)

#### Step 3: Enable Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (for development)
4. Select a location (choose closest to your users)
5. Click **Enable**

**Important:** All form submissions (contact, queries, orders) are stored in Firestore. You can view them anytime in Firebase Console.

#### Step 4: Get Firebase Config

1. Go to **Project Settings** (gear icon) > **General** tab
2. Scroll down to "Your apps" section
3. Click the web icon (`</>`) to add a web app
4. Register your app and copy the Firebase configuration object

#### Step 5: Update Config File

Open `src/firebase/config.js` and replace the placeholder values:

```javascript
const firebaseConfig = {
  apiKey: 'your-actual-api-key',
  authDomain: 'your-project.firebaseapp.com',
  projectId: 'your-project-id',
  storageBucket: 'your-project.appspot.com',
  messagingSenderId: '123456789012',
  appId: 'your-app-id',
};
```

### 3. EmailJS Configuration (Optional - for email notifications)

**Note:** All submissions are stored in Firebase Firestore. EmailJS is only used to send you notification emails when someone submits a form.

1. Go to [EmailJS](https://www.emailjs.com/) and create a free account
2. Create **ONE email service** (e.g., Gmail)
3. Create **ONE template** with these fields:
   - `from_name` - Customer's name
   - `from_email` - Customer's email
   - `message` - Full submission details
   - `subject` - Email subject (optional)
   - `source` - Form type (contact/query/order)
4. Copy the Service ID, Template ID, and Public Key
5. Update `src/config/email.js` with your values

**If you skip EmailJS:** Submissions will still be saved to Firestore, but you won't receive email notifications. You can check Firebase Console to view all submissions.

### 4. Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### 5. Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## 📋 Features Implemented

✅ **Authentication System**

- Email/Password registration and login
- Google OAuth sign-in
- Protected routes (order placement requires login)
- Session management

✅ **Header Navigation**

- Fixed animated header
- Smooth scroll navigation
- Mobile hamburger menu
- User authentication status display

✅ **Hero Section**

- Full-screen animated banner
- Fade-in and slide animations
- Call-to-action button

✅ **Product Section**

- 7 corporate gifting products
- Product cards with hover effects
- "Contact for Price" buttons
- Login requirement notification

✅ **Order Modal**

- Opens only for logged-in users
- Pre-filled user information
- Product selection
- Quantity and requirements fields
- Success confirmation

✅ **Query/FAQ Section**

- 6 pre-installed FAQs with accordion UI
- Custom query submission form
- Success feedback

✅ **Contact Section**

- Contact information display
- Contact form
- Google Maps embed
- WhatsApp link

✅ **Footer**

- Company information
- Social media links
- Legal links
- Responsive design

✅ **Design & UX**

- Corporate color scheme (originally dark blue/teal, now yellow theme)
- Smooth animations throughout
- Fully responsive (mobile, tablet, desktop)
- Professional typography
- Form validation
- Success/error notifications

## 🎨 Customization

### Colors

Edit CSS variables in `src/index.css`:

```css
:root {
  --primary-yellow: #ffc107;
  --secondary-yellow: #ffb300;
  --accent-yellow: #ffd54f;
  --dark-yellow: #f57c00;
  /* ... */
}
```

### Products

Edit the `productsData` array in `src/components/Products.jsx`

### Contact Information

Update contact details in `src/components/Contact.jsx` and `src/components/Footer.jsx`

### Google Maps

Replace the iframe `src` in `src/components/Contact.jsx` with your location's embed code

## 🔒 Security Notes

- Firebase handles all authentication securely
- User sessions are managed by Firebase Auth
- Form validation prevents invalid submissions
- Order placement requires authentication

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### Firebase Authentication Not Working

- Verify Firebase config is correct
- Check that Email/Password and Google auth are enabled
- Ensure your domain is authorized in Firebase Console

### Images Not Loading

- Product images use Unsplash URLs
- Replace with your own images if needed
- Ensure image URLs are accessible

### Build Errors

- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version (recommended: 16+)

## 📞 Support

For issues or questions, refer to the contact section in the website or check the Firebase documentation.

---

### 2️⃣ WhatsApp Setup (`WHATSAPP_SETUP.md`)

# WhatsApp Integration Setup Guide

This guide will help you connect your WhatsApp Business number to the website.

## 📱 Quick Setup

### Step 1: Get Your WhatsApp Number

1. Use your **WhatsApp Business** number (or personal number if you don't have Business)
2. Make sure you have the number in **international format** (country code + number)
   - Example: `1234567890` (US)
   - Example: `919876543210` (India)
   - Example: `447911123456` (UK)

**Important:**

- Remove any `+`, `-`, spaces, or parentheses
- Include country code (e.g., 1 for US, 91 for India)
- Don't include leading zeros

### Step 2: Update Configuration

Open `src/config/whatsapp.js` and update the number:

```javascript
export const WHATSAPP_NUMBER = 'YOUR_NUMBER_HERE'; // Replace with your number
```

**Example:**

```javascript
// For US number: +1 (234) 567-8900
export const WHATSAPP_NUMBER = '12345678900';

// For Indian number: +91 98765 43210
export const WHATSAPP_NUMBER = '919876543210';
```

### Step 3: Customize Messages (Optional)

You can also customize the default message in the same file:

```javascript
export const DEFAULT_MESSAGE = 'Your custom welcome message here';
```

## ✨ Features Included

### 1. Floating WhatsApp Button

- Fixed button in bottom-right corner
- Appears on all pages
- Opens WhatsApp with default message
- Animated with pulse effect

### 2. Contact Section Links

- "Chat with us on WhatsApp" - Opens with default message
- "Order Support" - Opens with order-related message

### 3. Product Cards

- Each product can have a WhatsApp button (currently removed from Products by design)
- Pre-fills message with product name

### 4. Custom Messages

You can generate WhatsApp links with custom messages:

```javascript
import { getWhatsAppUrlWithMessage } from './config/whatsapp';

// In your component
const url = getWhatsAppUrlWithMessage('Custom message here');
```

## 🧪 Testing

1. Update the number in `src/config/whatsapp.js`
2. Save the file
3. The dev server will auto-reload
4. Click any WhatsApp button/link
5. WhatsApp should open (web or app) with the pre-filled message

## 📋 WhatsApp Click to Chat Format

The integration uses WhatsApp's official Click to Chat API:

```
https://wa.me/[PHONE_NUMBER]?text=[MESSAGE]
```

- Works on desktop (opens WhatsApp Web)
- Works on mobile (opens WhatsApp app)
- Pre-fills the message for users
- No API keys or authentication required

## 🔧 Advanced Configuration

### Change Button Position

Edit `src/components/WhatsAppButton.css`:

```css
.whatsapp-float-button {
  bottom: 30px; /* Distance from bottom */
  right: 30px; /* Distance from right */
}
```

### Change Button Color

```css
.whatsapp-float-button {
  background: #25d366; /* WhatsApp green */
}
```

### Hide Button on Mobile

Add to `src/components/WhatsAppButton.css`:

```css
@media (max-width: 768px) {
  .whatsapp-float-button {
    display: none; /* Hide on mobile */
  }
}
```

## 🌍 International Numbers

### Format Examples:

| Country    | Format                   | Example        |
| ---------- | ------------------------ | -------------- |
| USA/Canada | Country code + 10 digits | `12345678900`  |
| India      | Country code + 10 digits | `919876543210` |
| UK         | Country code + 10 digits | `447911123456` |
| Australia  | Country code + 9 digits  | `61412345678`  |

**Find your country code:** https://countrycode.org/

## ⚠️ Important Notes

1. **WhatsApp Business Recommended**: For business use, consider WhatsApp Business API for advanced features
2. **Privacy**: Users must have WhatsApp installed and be logged in
3. **Mobile First**: Works best on mobile devices
4. **No API Required**: This uses the free Click to Chat feature

## 🚀 WhatsApp Business API (Optional)

For advanced features like:

- Automated responses
- Chat widgets
- Analytics
- Multiple agents

Consider upgrading to [WhatsApp Business API](https://www.whatsapp.com/business/api)

## 📞 Support

If you need help:

1. Check WhatsApp's official documentation: https://faq.whatsapp.com/general/chats/how-to-use-click-to-chat
2. Verify your number format is correct
3. Test the link directly: `https://wa.me/YOUR_NUMBER`

---

### 3️⃣ Contact & Auth Setup (`SETUP_CONTACT_AND_AUTH.md`)

(This content is already largely covered above, but preserved here for completeness.)

# Setup Guide: Contact Information & Google Authentication

This guide will help you add your contact details and set up Google authentication for your website.

## 📞 Part 1: Adding Your Contact Information

### 1. Update WhatsApp Number

**File:** `src/config/whatsapp.js`

```javascript
export const WHATSAPP_NUMBER = '919828282410'; // ⬅️ CHANGE THIS
```

### 2. Update Email Address

**Files to update:**

- `src/components/Contact.jsx` (line 44)
- `src/components/Footer.jsx` (line 34)

### 3. Update Social Media Links

**Files to update:**

- `src/components/Hero.jsx`
- `src/components/Footer.jsx`

## 🔐 Part 2: Setting Up Google Authentication

Steps:

- Create Firebase project
- Enable Google sign-in
- Register web app
- Copy config into `src/firebase/config.js`
- Add authorized domains
- Test Google login

For full details, see the earlier **Firebase Files** and **Authentication** sections in this document.

---

### 4️⃣ Quick Setup (`QUICK_SETUP.md`) & Quick Reference (`QUICK_REFERENCE.md`)

These two files are now summarized in the sections:

- **🔄 Common Modifications**
- **🎨 Theme Customization**
- **➕ How to Add Products / ➖ Remove Products**
- **📦 Configuration Files**

You can use those sections as your quick reference instead of separate files.

---

### 5️⃣ VS Code Setup (`VSCODE_SETUP.md`)

Key points (full text kept for reference):

- Recommended extensions:
  - ESLint
  - Prettier
  - ES7+ React Snippets
- Run project:
  - `npm run dev` (terminal)
  - or VS Code Run/Debug panel
- Formatting:
  - Format on Save with Prettier
  - Manual: `Shift+Alt+F`
- Debugging:
  - Launch Chrome via VS Code debug config
- Linting:
  - ESLint shows issues inline

All of this is optional convenience – the project will still work without these VS Code settings.

---

**Last Updated:** 2025  
**Project Version:** 1.0.0
