# John Kenneth Marimon — Personal Portfolio

A modern, responsive personal portfolio website built with clean HTML, CSS, and JavaScript.

## Structure
- `index.html` — All portfolio sections (Home, About Me, Projects, Skills, My Journey, Achievements, Contact, Footer).
- `css/style.css` — Light and dark theme color tokens, responsive grid layouts, and hover/scroll animations.
- `js/main.js` — Theme switcher, active navigation tracking, project category filter, mobile menu, and copy-email action.
- `assets/profile.jpg` — Portrait image displayed in the hero section.

## How to Customize Placeholders
Search `index.html` for `[EDITABLE` comments:
1. **Project Links (`[EDITABLE PROJECTS]`)**: Uncomment the `<a class="project-link" ...>View Project</a>` inside any project card and replace the URL with your GitHub repository or live demo link.
2. **Achievements (`[EDITABLE ACHIEVEMENTS]`)**: Replace the placeholder achievement, certification, and activity cards with your actual honors, seminars, and certificates.
3. **Contact Info (`[EDITABLE CONTACT LINKS]`)**: Replace the placeholder email address, Facebook URL, and GitHub URL with your real accounts. Update both `href="mailto:..."` and `data-copy="..."` on the email copy button.
4. **Colors & Fonts**: Edit the CSS custom properties at the top of `css/style.css` (`:root` and `[data-theme="dark"]`).
