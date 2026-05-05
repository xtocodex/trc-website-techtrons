# ⚙️ TRC Portal — Firebase Setup Guide
### No MongoDB. No Node.js. No Render. Just Firebase + GitHub Pages.

---

## What changed?

| OLD (complex) | NEW (simple) |
|---------------|-------------|
| MongoDB Atlas | ❌ Gone — Firestore handles it |
| Node.js backend | ❌ Gone — Firebase SDK in browser |
| Render.com hosting | ❌ Gone — no server needed |
| Cloudinary | ❌ Gone — Firebase Storage |
| Nodemailer | ❌ Gone — EmailJS (free) |
| .env file setup | ❌ Gone |
| npm install / run dev | ❌ Gone |
| **GitHub Pages** | ✅ Same — frontend only |

**You only need 2 accounts: Firebase + EmailJS (both free)**

---

## STEP 1 — Create Firebase Project (5 minutes)

1. Go to: **https://console.firebase.google.com**
2. Click **"Add project"**
3. Name it: `trc-portal` → Continue
4. Disable Google Analytics (not needed) → **Create project**
5. Wait for project to be created → Click **Continue**

---

## STEP 2 — Enable Firebase Services

### A) Authentication
1. Left sidebar → **Build → Authentication**
2. Click **"Get started"**
3. Click **"Email/Password"** provider
4. Toggle **Enable** → **Save**

### B) Firestore Database
1. Left sidebar → **Build → Firestore Database**
2. Click **"Create database"**
3. Select **"Start in production mode"** → **Next**
4. Choose your region (e.g. `asia-south1` for India) → **Enable**
5. After it creates, click the **Rules** tab
6. Replace the rules with this and click **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      // Users can read/write their own document
      allow read, write: if request.auth != null && request.auth.uid == userId;
      // Admins can read all, write all
      allow read, write: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
      // Allow mobile lookup during login (read only, no auth needed for query)
      allow list: if true;
    }
  }
}
```

### C) Storage (for photos)
1. Left sidebar → **Build → Storage**
2. Click **"Get started"** → **Next** → **Done**
3. Click the **Rules** tab → Replace with:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /photos/{file} {
      allow read: if true;
      allow write: if request.auth != null && request.resource.size < 2 * 1024 * 1024;
    }
  }
}
```
4. Click **Publish**

---

## STEP 3 — Get Your Firebase Config

1. Left sidebar → Click the **gear icon** ⚙️ → **Project settings**
2. Scroll down to **"Your apps"** section
3. Click the **web icon** (`</>`)
4. App nickname: `TRC Web` → Click **Register app**
5. You'll see a config block like this:

```js
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "trc-portal-xxxxx.firebaseapp.com",
  projectId: "trc-portal-xxxxx",
  storageBucket: "trc-portal-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:xxxxxxxxxxxxxxxxxxxxxx"
};
```

6. **Copy this entire block**
7. Open all 3 HTML files: `index.html`, `student.html`, `admin.html`
8. In each file, find the section that says `PASTE YOUR FIREBASE CONFIG HERE`
9. Replace the placeholder config with your copied config

---

## STEP 4 — Set Up EmailJS (Free Email Sending)

1. Go to: **https://www.emailjs.com** → Sign up free
2. **Add Email Service:**
   - Dashboard → **Email Services** → **Add New Service**
   - Choose **Gmail** → Connect your club Gmail account
   - Note your **Service ID** (e.g. `service_abc123`)

3. **Create Selection Email Template:**
   - **Email Templates** → **Create New Template**
   - Subject: `🎉 You are Selected for Techtrons Robotics Club!`
   - Body:
   ```
   Dear {{to_name}},

   Congratulations! You have been selected as a member of Techtrons Robotics Club.

   Your Member ID: {{unique_id}}
   Course: {{course}}
   Year: {{year}}

   Log in to your student portal to view your Digital ID Card.

   Welcome to the team!
   Techtrons Robotics Club
   ```
   - To Email field: `{{to_email}}`
   - Save → Note your **Template ID** (e.g. `template_sel123`)

4. **Create Rejection Email Template:**
   - Create another template → Name it `rejection`
   - Subject: `Techtrons Robotics Club — Application Status`
   - Body:
   ```
   Dear {{to_name}},

   Thank you for applying to Techtrons Robotics Club.

   After careful review, we regret to inform you that your application was not selected in this round.

   We encourage you to apply in the next recruitment cycle.

   Best regards,
   Techtrons Robotics Club
   ```
   - Save → Note this **Template ID**

5. **Get your Public Key:**
   - Top right → **Account** → **General** → Copy **Public Key**

6. **Update admin.html** — Find these lines and fill them in:
   ```js
   const EMAILJS_SERVICE  = "service_abc123";   // your service ID
   const EMAILJS_TEMPLATE_SELECT = "template_sel123"; // selection template ID
   const EMAILJS_TEMPLATE_REJECT = "template_rej456"; // rejection template ID
   const EMAILJS_KEY      = "your_public_key";  // your public key
   ```

---

## STEP 5 — Set Your Admin Mobile Number

In `index.html`, find:
```js
const ADMIN_MOBILES = ["9999999999"];
```

Change `9999999999` to **your mobile number**.

When you register with this mobile number, you automatically get admin access.

---

## STEP 6 — Upload to GitHub Pages

1. Open your repo: `github.com/vibak123/Trc-Website`
2. Create a folder called `portal/`
3. Upload these files into `portal/`:
   - `index.html`
   - `student.html`
   - `admin.html`
   - `style.css`

4. Your portal is live at:
   - `https://vibak123.github.io/Trc-Website/portal/`

---

## STEP 7 — Create Your Admin Account

1. Go to your portal: `https://vibak123.github.io/Trc-Website/portal/`
2. Click **Register**
3. Register with the mobile number you set in `ADMIN_MOBILES`
4. You'll be redirected to the admin panel automatically ✅

---

## STEP 8 — Test Everything

| Test | Steps |
|------|-------|
| Student register | Open portal → Register with a different mobile/email |
| Student login | Login → Application form appears → Fill and submit |
| Admin view | Login with admin mobile → See student in applications |
| Select student | Click Select → Confirm → Email sent automatically |
| ID Card | Login as student → ID Card now visible in sidebar |

---

## Firestore Data Structure

All data is stored in one `users` collection in Firestore:

```
users/
  {uid}/
    name, year, course, mobile, email
    role: "student" | "admin"
    applicationStatus: "Pending" | "Applied" | "Selected" | "Rejected"
    isFirstLogin: true/false
    isProfileComplete: true/false
    idCardVisible: true/false
    uniqueId: "TRC250001"
    detailedProfile: { fullName, fatherName, dob, gender,
                       address, city, state, pincode,
                       college, department, semester, rollNumber,
                       skills[], whyJoin, experience,
                       linkedIn, github, photoUrl }
    createdAt, updatedAt
```

---

## Troubleshooting

**"Permission denied" error in console**
→ Check your Firestore rules are published correctly (Step 2B)

**Photo not uploading**
→ Check Storage rules are published (Step 2C)
→ Make sure photo is under 2MB

**Email not sending**
→ Double-check all 3 EmailJS IDs in admin.html
→ Check EmailJS dashboard → Email History for errors

**Can't login after registering**
→ Make sure Firebase Auth (Email/Password) is enabled (Step 2A)

**Admin login fails**
→ Make sure you registered with the EXACT mobile in ADMIN_MOBILES

---

## Cost: $0

| Service | Free Tier |
|---------|-----------|
| Firebase Firestore | 1 GB storage, 50K reads/day |
| Firebase Auth | 10,000 users/month |
| Firebase Storage | 5 GB storage |
| EmailJS | 200 emails/month |
| GitHub Pages | Unlimited |
