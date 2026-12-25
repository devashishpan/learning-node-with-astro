## Learning Node.js with Astro  

A hands-on learning repository dedicated to exploring Astro alongside Node.js—covering everything from static site generation and component architecture to server-side rendering (SSR), API endpoints, and backend integration.

## Goals & Learning Roadmap  

• [ ] **Astro Fundamentals**: Pages, layouts, .astro components, and TypeScript props  
• [ ] **Content & Routing**: File-based routing, dynamic routes, and Markdown/Content Collections  
• [ ] **Islands Architecture**: Integrating interactive UI frameworks and client directives (client:load, client:visible) 
• [ ] **Node.js Adapter (@astrojs/node)**: Configuring on-demand server-side rendering (SSR) in standalone or middleware mode  
• [ ] **Server Endpoints & APIs**: Building RESTful API routes (src/pages/api/) and handling form submissions or Astro Actions  
• [ ] **Backend & Data**: Connecting Node.js utilities, environment variables, and databases to Astro server routes  

## Tech Stack

• **Framework**: Astro  
• **Runtime**: Node.js  
• **Adapter**: @astrojs/node  
• **Language**: TypeScript / JavaScript  

## Project Structure  

```
├── public/                 # Static assets (images, fonts, favicon)
├── src/
│   ├── components/         # Reusable Astro and UI components
│   ├── layouts/            # Page wrapper templates
│   ├── pages/              # File-based routes and API endpoints
│   │   ├── api/            # Node.js server endpoints
│   │   └── index.astro     # Entry home page
│   └── styles/             # Global CSS and styling utilities
├── astro.config.mjs        # Astro & Node adapter configuration
├── package.json            # Dependencies and npm scripts
└── tsconfig.json           # TypeScript configuration
```


## Getting Started  

### Prerequisites  

• **`Node.js`** (v18.17.1 or v20.3.0+ recommended)  
• **`npm`** (or pnpm / yarn)

## Installation

1. Clone the repository:
```
bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```
2. Install dependencies:

```
bash
npm install
```

3. Start the development server:
```
bash
npm run dev
```

Open http://localhost:4321 in your browser to view the app.

## Available Commands

### Command	Action

```
npm install 
```
Installs project dependencies
	
```
npm run dev
```
Starts the local dev server at localhost:4321
	
```
npm run build
```
Builds the production site and Node server entry to ./dist/

```
npm run preview
```
Previews the built application locally before deploying


## Notes & Experiments

• **`Component Props`**: Practicing strict TypeScript Props interfaces inside .astro frontmatter.  
• **`SSR vs. Static`**: Testing hybrid rendering (export const prerender = false) for dynamic Node-powered pages.  

## License  

This project is open source and available under the MIT License.
