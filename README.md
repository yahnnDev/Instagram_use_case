# Instagram Feed — React Layout Case Study

A responsive recreation of the Instagram web feed, built with React and Tailwind CSS to practice component architecture, data-driven rendering, and responsive design.

## Expected Results

| Mobile                             | Desktop                      |
| ---------------------------------- | ---------------------------- |
| ![Mobile view](./image_mobile.png) | ![Desktop view](./image.png) |

> A study project created for portfolio purposes. Not affiliated with Instagram or Meta.

## The Challenge

Recreate the main Instagram web feed as faithfully as possible under the following constraints:

- No backend or external APIs: all content, including stories, posts, comments, and suggestions, comes from local mock data.
- Reusable components render stories, posts, and users using props.
- Story navigation is controlled with state.
- On screens narrower than 768px, the sidebar is replaced by a fixed bottom navigation bar.

## Features

- Sidebar navigation with active and hover icon states.
- Horizontally scrollable stories bar with pagination and gradient story rings.
- Feed with two image posts, including the author, location, image, action icons, likes, caption, and comments.
- Logged-in user profile and “Suggestions for you” panel, shown on desktop.
- Bottom navigation bar on screens narrower than 768px.

## Tech Stack

| Tool           | Purpose                                                           |
| -------------- | ----------------------------------------------------------------- |
| React 19       | Component-based UI and data flow through props                    |
| Vite           | Fast development server and build tool                            |
| Tailwind CSS 4 | Utility classes and responsive breakpoints directly in the markup |
| Lucid-react    | Icon library with a consistent set of icons                       |
| ESLint         | Code quality and consistency                                      |

## Technical Decisions

### 1. Component Structure

Components were created for features with distinct responsibilities, such as the sidebar, and for elements that appear multiple times, such as stories and posts.

The page passes data to these components through props, and each component uses that data to render the appropriate content. For example, the user component receives a prop that identifies whether it should display the logged-in user or a suggested user.

### 2. Data Outside Components

The content displayed in the browser is stored in JavaScript files under `/src/data`, with separate files for different types of content, such as `stories.js` and `posts.js`.

This keeps the data organized by subject and makes it easier to find and update without placing everything in a single large file.

### 3. Layout with Tailwind CSS

Tailwind CSS was chosen because it makes styling quick to write and adjust. Its utility classes also made it easier to implement the layout based on my analysis of Instagram’s design.

## Challenges and What I Learned

- How to analyze a design, identify its structure, and then fill that structure with the content it needs to display.
- How to decide when to create a component. The sidebar has its own responsibility: it provides navigation to the page’s main actions. Stories, posts, and users appear repeatedly, so reusable components reduce duplicated code.
- How imports, functions, and rendering work together within a page, and how the code can become more complex as these pieces interact.
- How to strengthen my problem-solving skills by writing the functions needed to render the page correctly.

## Running Locally

### Requirements

- Node.js and npm
- React 19+
- Tailwind CSS 4
- Lucid-react

### Start the development server

```bash
npm install
npm run dev
```
