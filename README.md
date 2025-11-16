# Learning Activity Hub

This project is a web application for an online learning platform. It provides a screen that lists learning activities (Online Classes, Assessments) and allows learners to filter, track, and engage with their coursework efficiently.

This application was built to be responsive, performant, and run from a single codebase for both web and mobile-native environments (though native builds are not configured in this setup).

## Tech Stack

- **Framework**: React
- **Language**: TypeScript
- **Styling**: Tailwind CSS (via CDN)
- **Build Tool**: Vite

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18.x or later recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

### Installation & Running Locally

1.  **Clone the repository** (if you haven't already):
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies**:
    This will install all the required packages defined in `package.json`.
    ```bash
    npm install
    ```

3.  **Run the development server**:
    This command starts the Vite development server.
    ```bash
    npm run dev
    ```

4.  **Open the application**:
    Open your web browser and navigate to the local URL provided by Vite (usually `http://localhost:5173`).

---

## Tech Choices & Tradeoffs

*   **Vite**: Chosen for its fast development server startup and Hot Module Replacement (HMR). It provides a modern, efficient build process with minimal configuration.
*   **React + TypeScript**: A standard and powerful combination for building scalable and maintainable user interfaces with type safety.
*   **Tailwind CSS (via CDN)**: Used for rapid UI development with a utility-first approach. The CDN method was chosen for simplicity in this initial setup, avoiding the need for PostCSS configuration.
    *   **Tradeoff**: A full-featured setup would involve installing Tailwind as a dev dependency and using PostCSS for better performance (purging unused styles) and customization.

## Limitations & Next Steps

*   **Mock Data**: The application currently uses static mock data from `constants.ts`. The next step would be to fetch this data from a live API.
*   **No Native Build**: The prompt mentioned the same codebase for web and native. This setup is web-only. To support native, a framework like React Native for Web or Capacitor could be integrated.
*   **State Management**: For a larger application, a dedicated state management library (like Redux, Zustand, or Jotai) would be beneficial for managing complex state.
*   **Testing**: Basic unit/component tests are mentioned as a "nice to have". Adding a testing framework like Vitest and React Testing Library would improve code quality and reliability.
