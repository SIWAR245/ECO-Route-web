# ECO-Route – Web Application 🌱

The web application of **ECO-Route**, an IoT-based smart waste collection system designed to improve waste monitoring and collection management.

This application provides a web interface for monitoring and managing the smart waste collection system. It works alongside the ECO-Route mobile application and IoT infrastructure.

## Features

- User authentication with Firebase.
- Admin and super-admin interfaces.
- Smart waste collection monitoring.
- Data visualization and interactive charts.
- Interactive maps for geographical visualization.
- Firebase integration for cloud data management.
- Notifications and user feedback.

## Technologies Used

- **Frontend:** Next.js, React, JavaScript
- **Styling:** Bootstrap, Tailwind CSS, Flowbite
- **Backend & Database:** Firebase, Cloud Firestore
- **Data Visualization:** Chart.js
- **Maps:** Leaflet, React Leaflet
- **Additional Services:** Firebase Cloud Functions, SendGrid

## Getting Started

### Prerequisites

Before installing the project, make sure you have:

- Node.js (18 or later)
- npm
- Git
- A Firebase account and project
- Firebase CLI (for Cloud Functions)

### 1. Clone the Repository

```bash
git clone https://github.com/SIWAR245/ECO-Route-web.git
cd ECO-Route-web
```

### 2. Install Dependencies

Install the project dependencies:

```bash
npm install
```

### 3. Configure Firebase

The application uses Firebase services for authentication and cloud data management.

1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable Firebase Authentication.
3. Configure Cloud Firestore.
4. Set up the required Firebase services.
5. Open the Firebase configuration file:

```text
app/config/firebaseConfig.mjs
```

6. Update the configuration with your Firebase project credentials.

Make sure to use your own Firebase configuration and never publish private credentials.

### 4. Run the Application

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to:

```text
http://localhost:3000
```

The application should now be running locally.

## Production Build

To generate an optimized production build:

```bash
npm run build
```

To start the application in production mode:

```bash
npm start
```

## Firebase Cloud Functions

The project includes a `functions/` directory for Firebase Cloud Functions.

To install the functions dependencies:

```bash
cd functions
npm install
```

To run the functions locally:

```bash
npm run serve
```

To deploy the functions:

```bash
npm run deploy
```

You need to configure Firebase CLI and select your Firebase project before deploying.

## Project Structure

```text
ECO-Route-web/
│
├── app/                    # Application configuration
├── components/             # Reusable UI components
├── functions/              # Firebase Cloud Functions
├── pages/                  # Application pages
├── public/                 # Static assets
├── utils/                  # Utility functions
│
├── database.rules.json     # Realtime Database rules
├── firestore.rules         # Firestore security rules
├── firestore.indexes.json  # Firestore indexes
├── storage.rules           # Firebase Storage rules
├── firebase.json           # Firebase configuration
├── package.json            # Project dependencies and scripts
└── next.config.js          # Next.js configuration
```

## Related Application

ECO-Route is composed of multiple parts working together to support smart waste collection:

- **Mobile Application:** [ECO-Route-mobile](https://github.com/SIWAR245/ECO-Route-mobile)
- **Web Application:** [ECO-Route-web](https://github.com/SIWAR245/ECO-Route-web)
