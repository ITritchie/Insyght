# INSYGHT PRINTING SERVICES — Job Order Scheduler

A responsive job-order tracker styled around the supplied INSYGHT logo and the clean task-board header in the reference screenshot. Built with HTML, CSS and vanilla JavaScript modules. Ready to publish as a GitHub Pages website.

## Included features

- Add, edit and delete job orders
- Task description, owner, status, due date, start/finish dates, priority and notes
- Dropdowns for Status and Priority
- Status and priority color coding
- Search and status filtering
- Dashboard counts for total, in-progress, completed and overdue jobs
- Schedule Overview with upcoming due dates
- Export all job orders to CSV (opens in Excel)
- Responsive layout for desktop, tablet and mobile
- Local browser storage when cloud sync is not configured
- Optional Firebase Firestore live sync across browsers/devices after deployment

## Publish to GitHub Pages

1. Create a new GitHub repository, for example `insyght-job-order-scheduler`.
2. Upload the contents of this folder (not the outer ZIP) to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish. The site URL will appear in the Pages section.

## Enable automatic cloud sync (Firebase)

**Important:** A static GitHub Pages website cannot synchronize data between different devices by itself. Firebase is included as the cloud database option. Configure it once before publishing to make job changes sync live for all visitors using the same shared scheduler.

1. Open [Firebase Console](https://console.firebase.google.com/) and create a project.
2. Add a **Web App** to the project and copy its Firebase configuration.
3. In **Authentication → Sign-in method**, enable **Anonymous** sign-in.
4. Create a **Cloud Firestore** database.
5. Open `firebase-config.js`. Change `enabled: false` to `enabled: true`, then replace the placeholder values with your Firebase `apiKey`, `authDomain`, `projectId` and `appId`.
6. In Firestore **Rules**, paste the contents of `firestore.rules` and publish the rules.
7. Upload the updated files to GitHub and allow Pages to redeploy.

After configuration, the app listens to Firestore in real time. New, edited and deleted jobs are synchronized to other devices that open the same deployed site. The `jobOrders` collection is created automatically when the first job is saved.

### Security note

The included rules allow any anonymous visitor of the website to read, add, edit and delete all job orders in this shared board. Anyone who can access the public website can therefore change its data. Do not store passwords, payment information, private customer details or other sensitive information here. For a private business deployment, add Firebase Authentication with authorized staff accounts and restrict Firestore rules to those users.

## Local preview

Because this project uses JavaScript modules, run it through a local web server rather than opening `index.html` directly. For example, from this folder run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Files

- `index.html` — page structure
- `styles.css` — responsive styling
- `app.js` — scheduler behavior and optional Firestore integration
- `firebase-config.js` — Firebase setup values
- `firestore.rules` — starter Firestore security rules
- `assets/insyght-logo.webp` — supplied logo
