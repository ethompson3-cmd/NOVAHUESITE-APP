Nova Hue — Capture Your Prism
Project Overview
Nova Hue is a website designed for cosmetologists, stylists, clients, and salon managers.

The website includes three pages:

Home (index.html)
Features (features.html)
About / Contact (about.html)
Milestone 3 — Accessibility and Visual Design
Accessibility Improvements
Added skip links to help keyboard users reach the main content.
Used semantic HTML elements to organize the website.
Added visible keyboard focus indicators.
Added accessible navigation labels and active-page indicators.
Added labels to contact form fields.
Added inline form validation and error messages.
Added responsive layouts for mobile devices.
Added keyboard focus management and Escape-key support for popup dialogs.
Added accessible status messages for interactive features.
Improved navigation, button, footer, and form color contrast.
Added reduced-motion support.
WCAG AA Color Contrast
Nova Hue uses purple, lavender, and white colors. Color contrast improvements were made to increase readability and support WCAG AA accessibility standards.

Final WAVE testing identified zero contrast errors across all three pages. Additional manual contrast verification is pending.

Gestalt Design Principles
Similarity: Feature cards use consistent colors, borders, fonts, rounded corners, and spacing to show that they belong together.

Proximity: Related information is grouped together, including navigation links, feature descriptions, and contact form fields.

Visual Design
Nova Hue uses DM Sans and Playfair Display Google Fonts to create a consistent visual identity across all three pages.

Rounded corners, purple backgrounds, and consistent spacing create a cohesive appearance while improving readability.

Responsive Design
The website uses CSS Grid, Flexbox, flexible sizing, and media queries to support desktop and mobile layouts.

All three pages were successfully tested at screen widths of 320px and 1200px. Navigation, dropdown menus, and page layouts remained functional.

JavaScript Interactions
DOM Manipulation
The interactive Color Swatch Board allows users to select professional hair color lines, preview shades, and add or remove colors from a personalized palette.

JavaScript uses DOM selection, event listeners, and dynamic element creation to update the page.

Accessible Contact Form
The About / Contact page contains four required fields:

Full Name
Email Address
Reason for Contact
Your Message
The form includes labels, a fieldset and legend, inline error messages, and validation feedback. JavaScript prevents invalid submissions and directs keyboard focus to the first invalid field.

Manual testing confirmed that required fields display visual and written error messages when left incomplete.

This is a demonstration form and does not send real messages.

API Integration
The About / Contact page uses the GitHub API to retrieve public profile information through JavaScript fetch requests. Loading messages and error handling provide feedback to users.

Additional Features
Nova Hue includes appointment booking, a hair color formula calculator, ingredient searching, inventory tracking, client records, employee scheduling, a cash counter, expense tracking, photo previews, and reporting tools.

These features operate as demonstrations. Selected features use local browser storage.

Final WAVE Accessibility Audit
Testing completed December 12, 2026.

Page

Errors

Contrast Errors

AIM Score

Home

0

0

10/10

Features

0

0

10/10

About / Contact

0

0

10/10

Each page received a redundant-link alert because the Nova Hue brand link and Home navigation link lead to the same destination. This alert was reviewed and retained as an intentional navigation design choice.

All three pages received the highest WAVE AIM score, with zero detected accessibility or contrast errors. Automated testing alone does not guarantee full WCAG compliance.

Manual Accessibility Testing
Manual testing confirmed:

Functional skip-to-main-content links on Home and Features.
Visible keyboard focus indicators.
Functional keyboard navigation.
Keyboard-accessible interactive controls.
Escape-key support for popup dialogs.
Keyboard focus returning to the opening control.
Accessible contact form validation.
Written error messages in addition to visual feedback.
Responsive layouts at 320px and 1200px.
Final Testing Checklist
☑ Verify WAVE results on all three pages.
☑ Verify zero detected WAVE contrast errors.
☑ Test keyboard navigation.
☑ Test contact form validation.
☑ Test responsive layouts at 320px and 1200px.
☑ Test dropdown menus.
☑ Test keyboard accessibility of popup dialogs.
☐ Complete independent WCAG AA color contrast verification.
☐ Check all website links.
☐ Commit final changes.
Website
https://ethompson3-cmd.github.io/NOVAHUESITE-APP/


