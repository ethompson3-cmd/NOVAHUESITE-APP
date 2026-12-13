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

Gestalt Design Principles
Similarity: Feature cards use consistent colors, borders, fonts, and spacing to show that they belong together.

Proximity: Related information is grouped together, including navigation links, feature descriptions, and contact form fields.

Visual Design
Nova Hue uses DM Sans and Playfair Display Google Fonts to create a consistent visual identity across all three pages.

Responsive Design
The website uses CSS Grid, Flexbox, flexible sizing, and media queries to support desktop and mobile layouts.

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

This is a demonstration form and does not send real messages.

API Integration
The About / Contact page uses the GitHub API to retrieve public profile information through JavaScript fetch requests. Loading messages and error handling provide feedback to users.

Additional Features
Nova Hue includes appointment booking, a hair color formula calculator, ingredient searching, inventory tracking, client records, employee scheduling, a cash counter, expense tracking, photo previews, and reporting tools.

These features operate as demonstrations. Selected features use local browser storage.

WAVE Accessibility Audit
Previously recorded results:

Page

Errors

Contrast Errors

Status

Home (index.html)

0

0

Passed

Features (features.html)

0

0

Passed

About / Contact (about.html)

0

0

Passed

Accessibility and color contrast improvements were made following WAVE testing. Final verification is pending following the latest code updates.

Final Testing Checklist
☐ Verify WAVE results on all three pages
☐ Verify WCAG AA color contrast
☐ Test keyboard navigation
☐ Test contact form validation
☐ Test responsive layouts at 320px and 1200px
☐ Check all website links
☐ Commit final changes
Website
https://ethompson3-cmd.github.io/NOVAHUESITE-APP/


