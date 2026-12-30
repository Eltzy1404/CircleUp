# CircleUp

### Discover. Connect. Collaborate.

**A Community Discovery & Collaboration Platform for Young People.**

CircleUp is a web-based platform designed to help young people discover communities that match their interests, connect with like-minded individuals, and collaborate on meaningful projects.

Built around the idea that great opportunities begin with connections, CircleUp brings community discovery, social interaction, and project collaboration together in one digital space.

---

## About the Project

Finding the right community can be challenging. Information is scattered across different platforms, making it difficult for young people to discover communities, build connections, and find opportunities to collaborate.

**CircleUp aims to simplify that journey.**

Through an integrated digital platform, users can explore communities based on their interests, join communities, participate in activities, and collaborate with others to turn ideas into projects.

CircleUp is developed under the theme **"Young Innovators, Global Explorers"**, with a focus on **Leadership and Technology**.

## Core Features

### 01. Community Discovery
Explore and discover communities based on interests, categories, and personal preferences.

### 02. Match Quiz & Personalized Recommendations
Take a short quiz to identify your interests and goals, then discover communities that align with your preferences.

### 03. Community Membership
View community information and join communities directly to start connecting with other members.

### 04. Community Space
A dedicated digital space for community members, featuring:
- Information Channel
- Discussion Channel
- Project Team Chat
- Kanban Board
- Visual Workspace

*Note: Conversations in the MVP are simulated.*

### 05. Project Collaboration
Turn ideas into collaborative projects. Users can:
- Create and publish projects.
- Define required skills and roles.
- Explore available projects.
- Request to join projects.
- Review participation requests as a Project Owner.

### 06. Events & Activities
Discover community events, view event details, schedules, and locations, and register or confirm attendance through the platform.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js (App Router) | Main web framework |
| TypeScript | Structured and maintainable code |
| Tailwind CSS | Responsive user interface |
| NextAuth | Google Authentication |
| localStorage | Browser-based data storage |
| Lucide React | Interface icons |
| Vercel | Deployment platform |

## Getting Started

Follow these steps to run CircleUp locally.

### Prerequisites

Make sure you have installed:
- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone <repository-url>
```

**2. Navigate to the project directory**

```bash
cd circleup
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env.local` file in the root directory:

```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
```

Replace the placeholder values with your Google OAuth credentials and authentication configuration.

**5. Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## MVP Scope & Limitations

CircleUp is currently developed as a Minimum Viable Product (MVP).

The current implementation includes several limitations:

- Application data is stored in browser localStorage.
- Data is not synchronized across different devices.
- Community information and administrator information use sample data.
- Chat conversations and replies are simulated.
- Community administrator accounts are not yet implemented.

These limitations are part of the current MVP scope and provide opportunities for future development.

## Future Development

Potential improvements for future versions include:

- Database integration, such as Supabase.
- Real-time messaging and communication.
- Dedicated community administrator accounts.
- More advanced community management capabilities.

## AI Disclosure

AI tools were used as development and productivity assistance during the creation of CircleUp.

Claude (Anthropic) was used to assist with:
- Structuring the Next.js project.
- Implementing and improving selected application features.
- Supporting Google Login integration.
- Developing community selection and membership functionality.
- Implementing sample data and information channels.
- Developing concepts for the motion graphic presentation.
- Editing and refining project documentation.

AI assistance was used as part of the development process, while project direction, feature planning, design decisions, and final implementation were handled by the team.

## Project Information

| Detail | Description |
|---|---|
| Project Name | CircleUp |
| Platform | Web Application |
| Category | Community Discovery & Collaboration Platform |
| Theme | Young Innovators, Global Explorers |
| Subthemes | Leadership & Technology |
| Development Stage | Minimum Viable Product (MVP) |

## The Team

**CircleUp Development Team**

Created as a collaborative project for the **IDN International Festival 2026**.

---

<p align="center">
  <strong>CircleUp</strong><br/>
  Discover. Connect. Collaborate.
  <br/><br/>
  <i>Great things happen when people connect.</i>
</p>