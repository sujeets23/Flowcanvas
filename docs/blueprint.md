# **App Name**: Flowcanvas

## Core Features:

- User Authentication: Secure user authentication using Google and email/password via Firebase Auth.
- Workspace and Page Management: Users can create and manage workspaces and pages.
- Block Editing: Support for various block types: text, headings, lists, todos, images, dividers. Implement drag-and-drop functionality to reorder blocks within pages.
- Realtime Collaboration: Enable multiple users to edit the same page simultaneously with changes synchronized in realtime via Firestore.
- Timestamp Updates: Automatically update timestamps on edits using Firebase Cloud Functions.
- Workspace Invitation Handler: Generative AI tool for automatically creating or approving Workspace invitations based on Workspace member lists and security configuration.
- Responsive UI: Responsive user interface using Tailwind CSS, supporting both light and dark themes.

## Style Guidelines:

- Primary color: Soft blue (#77B5FE) for a calm and productive atmosphere.
- Background color: Light gray (#F0F2F5) for the light theme and dark gray (#282C35) for the dark theme. These hues offer sufficient contrast without being distracting.
- Accent color: Teal (#26A69A) for interactive elements and highlights, drawing the user's eye without overpowering the calm design.
- Body font: 'Inter', a grotesque-style sans-serif, provides a modern and neutral look for all text. Headline font: 'Inter' because this app features relatively little text; its style is minimalistic.
- Simple, minimalist icons to represent block types and actions.
- Clean and spacious layout with clear visual hierarchy.
- Subtle animations for smooth transitions and feedback.