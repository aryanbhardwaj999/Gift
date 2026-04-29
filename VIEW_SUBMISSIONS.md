# 📊 How to View Customer Submissions

## ✅ Solution Implemented

Since EmailJS free plan only allows **2 templates** but we need to handle **3 types of forms** (Contact, Queries, Orders), we've implemented a better solution:

### 🎯 What We Did

1. **Firebase Firestore** - Stores ALL submissions permanently
2. **Single EmailJS Template** - Sends you notification emails (optional)
3. **No Data Loss** - Everything is saved even if email fails

---

## 📍 Where to View Submissions

### Option 1: Firebase Console (Recommended)

**Direct Link:** [View All Submissions](https://console.firebase.google.com/project/fonbee-7bf7c/firestore)

**Steps:**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: **fonbee-7bf7c**
3. Click **Firestore Database** in left menu
4. You'll see 3 collections:
   - **contactSubmissions** - Contact form messages
   - **querySubmissions** - FAQ/Query submissions
   - **orderSubmissions** - Order requests

### Option 2: Email Notifications (Optional)

If you configured EmailJS, you'll also receive email notifications when someone submits a form. But **all data is stored in Firestore** regardless.

---

## 🔍 What Information is Stored

### Contact Form Submissions (`contactSubmissions`)
- Customer name
- Email address
- Message content
- Timestamp (when submitted)
- Status (new/pending/completed)

### Query Form Submissions (`querySubmissions`)
- Customer name
- Email address
- Query/question text
- Timestamp
- Status

### Order Requests (`orderSubmissions`)
- Customer name
- Email address
- Phone number (if provided)
- Product name
- Quantity
- Additional requirements
- Timestamp
- Status

---

## ⚙️ Setup Required

### 1. Firebase Firestore (Already Done ✅)
- Firestore is already configured in your Firebase project
- No additional setup needed

### 2. EmailJS (Optional - for notifications)

**If you want email notifications:**

1. Go to [EmailJS](https://www.emailjs.com/) and create a free account
2. Create **ONE email service** (e.g., Gmail)
3. Create **ONE template** with these fields:
   - `from_name` - Customer's name
   - `from_email` - Customer's email
   - `message` - Full submission details
   - `subject` - Email subject (optional)
   - `source` - Form type (contact/query/order)
4. Copy the Service ID, Template ID, and Public Key
5. Update `src/config/email.js`:
   ```javascript
   export const EMAILJS_SERVICE_ID = 'your-service-id';
   export const EMAILJS_NOTIFICATION_TEMPLATE_ID = 'your-template-id';
   export const EMAILJS_PUBLIC_KEY = 'your-public-key';
   ```

**If you skip EmailJS:** Submissions will still be saved to Firestore, but you won't receive email notifications. You can check Firebase Console anytime to view all submissions.

---

## 🎯 Benefits of This Solution

✅ **No Template Limit** - Store unlimited submissions  
✅ **Permanent Storage** - All data saved in Firestore  
✅ **Easy Access** - View anytime in Firebase Console  
✅ **No Data Loss** - Saved even if email fails  
✅ **Free Tier** - Firebase free tier is very generous  
✅ **Searchable** - Easy to search and filter submissions  

---

## 📱 Quick Access Links

- **Firebase Console:** https://console.firebase.google.com/project/fonbee-7bf7c/firestore
- **Contact Submissions:** https://console.firebase.google.com/project/fonbee-7bf7c/firestore/data/~2FcontactSubmissions
- **Query Submissions:** https://console.firebase.google.com/project/fonbee-7bf7c/firestore/data/~2FquerySubmissions
- **Order Submissions:** https://console.firebase.google.com/project/fonbee-7bf7c/firestore/data/~2ForderSubmissions

---

## 🔒 Security Note

Currently, Firestore is in **test mode** which allows read/write access. For production, update Firestore security rules to restrict access. See `PROJECT_DOCUMENTATION.md` for security rules.

---

**Need Help?** Check `PROJECT_DOCUMENTATION.md` for detailed instructions.

