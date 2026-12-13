# PhotoStore

This is a responsive landing page for an online camera store built with **React**, **Vite**, and **Tailwind CSS v4**.

---

## AI Usage

- **Tools used:** Gemini

- **Parts developed with AI:**

- Setting up the hero section, responsive grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-4`), and footer layout with beginner-friendly Tailwind CSS utility classes.
- Implementing the `active:` click feedback on the **Add to cart** button and wiring the `dark:` variant with `@custom-variant dark` and `document.documentElement.classList.toggle('dark')`.
- Structuring the `CameraCard` component and separating camera items into `src/data/cameras.js`.

- **Parts written by hand:**

- Initial header bar, brand icon in `src/assets/camera.png`, and custom theme tokens in `src/index.css`.
- Finalizing store copy, testing responsive breakpoints, and managing Git commits.

- **Prompts Example:**

1. *"Currently, clicking the "Add to cart" button works (it increments the counter  +1). I would like to add a color change to the button upon clicking (:active) to let the user know that the action is working."*

2. *"For dark mode, I want you to add functions using the `:dark` token on every HTML tag."*

---

## Autopsy

Problems Encountered:
- **Tailwind utility class syntax:** At first, I struggled with the syntax because I did not know the shorthand classes, but after seeing a few examples, I understood how they work and now it is clear.
  **Decision made:** Practiced reading and applying basic layout, spacing, and responsive classes step by step across the header, grid, cards, and footer.
- **Dark mode on cards:** Toggling `dark` on `document.documentElement` updated the main page background, while `CameraCard` stayed light until `dark:` utility classes were added to the card container and text elements.
  **Decision made:** Added `@custom-variant dark (&:where(.dark, .dark *));` in `src/index.css` and matching `dark:` classes on `CameraCard` so cards switch cleanly with the page.