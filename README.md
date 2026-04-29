# Corporate Gifting Website 🎁

A modern, fully animated, responsive single-page corporate gifting website with complete authentication system and professional UI/UX.

## ✨ Features

### 🔐 Authentication
- **Email/Password** registration and login
- **Google OAuth** sign-in integration
- Protected order placement (login required)
- Session management with Firebase Auth

### 🎨 User Interface
- **Fixed animated header** with smooth scroll navigation
- **Full-screen hero section** with fade-in animations
- **Product catalog** with 7 corporate gifting products
- **Interactive product cards** with hover effects
- **Mobile-responsive** hamburger menu

### 📦 Order Management
- Order/enquiry modal (login-protected)
- Pre-filled user information
- Product selection and quantity input
- Additional requirements field
- Success confirmation with animations

### 💬 Support & Contact
- **FAQ section** with accordion UI (6 pre-installed queries)
- Custom query submission form
- Contact form with validation
- Google Maps integration
- WhatsApp contact link

### 🎯 Design & UX
- Corporate color palette (dark blue, teal, white)
- Smooth scroll animations
- Hover effects and transitions
- Form validation
- Success/error notifications
- Fully responsive (mobile, tablet, desktop)

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm installed
- Firebase account (free tier works)

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Configure Firebase:**
   - See detailed instructions in [SETUP.md](./SETUP.md)
   - Create Firebase project and enable authentication
   - Update `src/firebase/config.js` with your credentials

3. **Run development server:**
```bash
npm run dev
```

Visit `http://localhost:3000` to see the website.

## 📚 Documentation

For detailed setup instructions, customization guide, and troubleshooting, see [SETUP.md](./SETUP.md).

## 🏗️ Project Structure

```
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx       # Navigation header
│   │   ├── Hero.jsx         # Hero banner section
│   │   ├── Products.jsx     # Product catalog
│   │   ├── AuthModal.jsx    # Login/Register modal
│   │   ├── OrderModal.jsx   # Order form modal
│   │   ├── Queries.jsx      # FAQ & query section
│   │   ├── Contact.jsx      # Contact section
│   │   ├── Footer.jsx       # Footer component
│   │   └── Notification.jsx # Toast notifications
│   ├── firebase/
│   │   ├── config.js        # Firebase configuration
│   │   └── auth.js          # Authentication functions
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── package.json
└── vite.config.js
```

## 🛠️ Tech Stack

- **Frontend:** React 18 + Vite
- **Authentication:** Firebase Auth
- **Styling:** CSS3 with animations
- **Icons:** SVG icons
- **Maps:** Google Maps embed

## 📦 Build for Production

```bash
npm run build
```

Production files will be in the `dist` folder, ready for deployment.

## 🎨 Customization

- **Colors:** Edit CSS variables in `src/index.css`
- **Products:** Modify `productsData` in `src/components/Products.jsx`
- **Contact Info:** Update `src/components/Contact.jsx` and `Footer.jsx`
- **FAQs:** Edit `faqData` in `src/components/Queries.jsx`

## 📱 Browser Support

- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is open source and available for customization.

---

**Built with ❤️ using React + Vite + Firebase**

