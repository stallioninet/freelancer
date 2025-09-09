
# DevLance - AI-Powered Freelancer Platform React Template

**DevLance** is a modern, feature-rich React template designed for creating sophisticated freelancer and job platforms like Upwork, Freelancer.com, or Toptal. Built with the latest web technologies including React 19, TypeScript, and Tailwind CSS, this template provides a complete solution with distinct user roles, advanced filtering, real-time chat, and a powerful AI project generation tool powered by the Google Gemini API.

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen.svg)](https://your-demo-url.vercel.app)
*(Replace `https://your-demo-url.vercel.app` with your actual Vercel/Netlify deployment link)*

---

![DevLance Screenshot](https://via.placeholder.com/1200x600.png/111827/3B82F6?text=DevLance+UI+Showcase)
*(It's highly recommended to replace this placeholder with an actual screenshot of your application)*

## Key Features

- **Four User Roles:**
    - **Client:** Post projects, browse and hire freelancers, manage ongoing work.
    - **Freelancer:** Find projects, submit bids, manage your profile and portfolio.
    - **Recruiter:** A dedicated portal to manage clients, source candidates, and oversee hiring pipelines.
    - **Admin:** A secure backend panel to manage users, projects, verifications, and platform settings.
- **AI-Powered Project Generation:** Integrated with the **Google Gemini API** to automatically generate detailed project descriptions, skill requirements, and budget estimates from a single idea.
- **Advanced Search & Filtering:** Comprehensive filtering options for both projects and freelancers, including skills, budget, location, ratings, and more.
- **Real-Time Messaging:** A complete, real-time chat system with a floating chat manager, a dedicated inbox page, and support for new chat requests.
- **Comprehensive User Profiles:** Detailed profiles for both freelancers and clients, showcasing portfolios, work history, reviews, skills, and verification status.
- **Multiple Dashboards:**
    - **Client Dashboard:** At-a-glance view of active projects, total spending, and hired freelancers.
    - **Freelancer Dashboard:** Analytics on earnings, bids, projects won, and profile views.
    - **Recruiter Dashboard:** Overview of assigned clients, open projects, and hiring metrics.
    - **Admin Dashboard:** High-level platform statistics and management tools.
- **Modern Tech Stack:**
    - **React 19:** Leveraging the latest features of the world's most popular UI library.
    - **TypeScript:** For robust, scalable, and maintainable code.
    - **Tailwind CSS:** A utility-first CSS framework for rapid, custom UI development.
- **Fully Responsive & Themeable:**
    - Beautifully designed and optimized for all screen sizes, from mobile to desktop.
    - Includes a seamless **Dark Mode / Light Mode** toggle.

## Technologies Used

- **Frontend:** React 19, TypeScript, Tailwind CSS
- **Routing:** React Router
- **Charts & Analytics:** Recharts
- **AI Integration:** Google Gemini API (`@google/genai`)
- **Icons:** Custom SVG components for performance and scalability.
- **Build Tool:** Vite (or Create React App compatible)

## Getting Started

To run this project locally, follow these simple steps.

### Prerequisites

- Node.js (v18 or later recommended)
- npm or yarn

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/devlance-template.git
    cd devlance-template
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```
    or
    ```bash
    yarn install
    ```

3.  **Set up environment variables:**
    This project requires a Google Gemini API key to power the AI features.

    - Create a `.env` file in the root of your project.
    - Add your API key to this file:
      ```
      API_KEY=your_google_gemini_api_key_here
      ```
    > The application is configured to read this key via `process.env.API_KEY`. No further configuration is needed.

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    or
    ```bash
    yarn dev
    ```
    The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Usage & Demo Credentials

The template comes with pre-populated mock data for all user roles. Use the following credentials to explore the different dashboards and features.

| Role        | Email                  | Password      |
|-------------|------------------------|---------------|
| **Client**      | `carol@client.com`     | `password123` |
| **Freelancer**  | `alice@dev.com`        | `password123` |
| **Recruiter**   | `rebecca@recruiter.com`| `password123` |
| **Admin**       | `admin@devlance.com`   | `adminpassword` |

- **Admin Login:** Navigate to `/admin/login`
- **Recruiter Login:** Navigate to `/recruiter/login`
- **Client/Freelancer Login:** Navigate to `/login`

## ThemeForest Submission Details

### Compatible With

- **Frameworks:** React 19, Tailwind CSS 3+
- **Software Version:** React 19+
- **Compatible Browsers:** Edge, Firefox, Safari, Opera, Chrome
- **Build Tools:** Vite, Create React App (CRA)

### Files Included

- All source files (`.tsx`, `.ts`, `.css`)
- `index.html`
- `package.json`
- `README.md` (this file)

## License

This template is licensed under the MIT License. See the `LICENSE` file for more details.
