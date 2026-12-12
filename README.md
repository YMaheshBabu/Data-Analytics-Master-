# DATA ANALYTICS MASTER

A browser-based data analytics learning website.

## Project files
- `README.md` — setup and publishing instructions.
- `index.html` — website structure and page content.
- `style.css` — custom styles.
- `script.js` — application logic, lessons, quizzes, login UI, and browser-based tools.

Keep all four files in the same folder. Do not rename them.

## Run locally
Open `index.html` in a modern browser. An internet connection is required for the external libraries and fonts loaded from CDNs (Tailwind CSS, Font Awesome, sql.js, Pyodide, and Google Fonts).

## Publish with Firebase Hosting
1. Install Node.js and the Firebase CLI.
2. Run `firebase login` and sign in to Google.
3. Open a terminal in this project folder.
4. Run `firebase init hosting`.
5. Select your Firebase project and enter `.` (a single dot) as the public directory.
6. Choose **No** for the single-page app rewrite unless you specifically need it.
7. If asked to overwrite `index.html`, choose **No**.
8. Run `firebase deploy`.

## Account limitation
The current login/sign-up demonstration stores account information and progress in each visitor's browser. It is not secure production authentication and does not synchronize accounts between devices. For real multi-user accounts, integrate Firebase Authentication and a database such as Cloud Firestore.
