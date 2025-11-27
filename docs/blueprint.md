# **App Name**: Client Central

## Core Features:

- Login Page: Users log in using email and password, managed by Firebase Authentication. Add option for Signup.
- Dashboard: Displays a welcome message and navigation links for authenticated users.
- Client List: Displays a list of clients fetched from the 'clients' collection in Firestore.
- Client Form: Allows adding new clients and editing existing client details, saving data to Firestore.
- Authentication Check: Ensures only authenticated users can access the dashboard and client pages, redirecting unauthenticated users to the login page.
- Data Storage: Utilize Cloud Firestore to store and retrieve client data.
- Logout: Provides a logout button to end the user's session.

## Style Guidelines:

- Primary color: Soft blue (#72BCD4) to provide a sense of calm and professionalism.
- Background color: Very light desaturated blue (#E0F7FA), providing a clean backdrop that does not distract.
- Accent color: Muted teal (#4DB6AC), for a contrasting color without being too harsh.
- Font: 'PT Sans', a modern sans-serif suitable for both headlines and body text, providing a clean and readable interface.
- Simple, clean layout with intuitive navigation links for easy access to different sections.
- Use minimalist icons to represent actions and categories, enhancing user experience.
- Subtle transitions and animations for a smooth user experience when navigating between pages.