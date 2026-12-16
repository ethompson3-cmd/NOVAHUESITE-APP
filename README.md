Nova Hue — Capture Your Prism
Final Capstone Project
Project Overview
Nova Hue is a website designed for cosmetologists, stylists, clients, and salon managers. The website combines cosmetology and technology to provide interactive tools, educational resources, and salon management features.

This project demonstrates my growth in HTML, CSS, JavaScript, accessibility, responsive design, file organization, and website deployment.

Live Website
https://ethompson3-cmd.github.io/NOVAHUESITE-APP/

HTML Structure and Semantics
The website includes three pages:

Home (index.html): Introduces Nova Hue and provides access to interactive tools and resources.
Features (features.html): Showcases features designed for clients, stylists, and salon managers.
About / Contact (about.html): Provides project information and an accessible contact form.
Semantic HTML elements are used to organize website content, improve readability, and support accessibility.

CSS Styling and Visual Design
Nova Hue uses a consistent color palette of purple, lavender, white, and colorful gradients.

The website uses DM Sans and Playfair Display Google Fonts to establish a consistent visual identity across all three pages.

Rounded corners, consistent spacing, coordinated colors, and organized layouts create a cohesive appearance.

Gestalt Design Principles
Similarity: Feature cards use consistent colors, borders, fonts, rounded corners, and spacing to establish visual relationships.

Proximity: Related information is grouped together, including navigation links, feature descriptions, interactive tools, and contact form fields.

Continuity: Consistent navigation and page layouts create a smooth user experience throughout the website.

Figure-Ground: Contrasting text and background colors help important information stand out and improve readability.

Responsive Design
The website uses CSS Grid, Flexbox, flexible sizing, and media queries to support mobile and desktop layouts.

All three pages were successfully tested using browser Developer Tools at the following screen widths:

320px — Mobile
1200px — Desktop
Navigation, dropdown menus, interactive features, and page layouts remained functional during testing.

Milestone 3 — Accessibility and Visual Design
Accessibility Improvements
Added skip links to help keyboard users reach the main content.
Used semantic HTML elements to organize website content.
Added visible keyboard focus indicators.
Added accessible navigation labels and active-page indicators.
Added labels to contact form fields.
Added inline form validation and written error messages.
Added responsive layouts for mobile devices.
Added keyboard focus management and Escape-key support for popup dialogs.
Added accessible status messages for interactive features.
Improved navigation, button, footer, and form color contrast.
Adjusted background gradients to improve text readability.
Added reduced-motion support.
WCAG AA Color Contrast
Color contrast was tested using WAVE and the WebAIM Contrast Checker.

WCAG AA requires a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text.

Background gradients and text colors were adjusted to improve readability while maintaining Nova Hue’s original visual identity.

All manually sampled text and background color combinations passed WCAG AA contrast requirements.

JavaScript Interactions
Interaction 1 — DOM Manipulation
The interactive Color Swatch Board allows users to select professional hair color lines, preview shades, and add or remove colors from a personalized palette.

JavaScript uses DOM selection, event listeners, and dynamic element creation to visibly update the page in response to user interactions.

Interactive controls support keyboard navigation.

Interaction 2 — Accessible Contact Form Validation
The About / Contact page contains four required fields:

Full Name
Email Address
Reason for Contact
Your Message
The form includes accessible labels, a fieldset and legend, inline error messages, and validation feedback.

JavaScript prevents invalid submissions, displays error messages within the page, and directs keyboard focus to the first invalid field.

Manual testing confirmed that required fields display visual and written error messages when left incomplete.

This is a demonstration form and does not send real messages.

API Integration
The About / Contact page uses the GitHub API to retrieve public profile information through JavaScript fetch requests.

Loading messages and error handling provide feedback to users.

Additional Interactive Features
Nova Hue also includes:

Appointment booking
Hair color formula calculator
Professional hair color swatches
Ingredient searching
Inventory tracking
Client records
Employee scheduling
Cash counter
Expense tracking
Photo previews
Reporting tools
These features operate as demonstrations. Selected features use local browser storage.

Final WAVE Accessibility Audit
Automated accessibility testing was completed on December 12, 2026.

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

Each page received a redundant-link alert because the Nova Hue brand link and Home navigation link lead to the same destination.

This alert was reviewed and retained as an intentional navigation design choice.

All three pages received the highest WAVE AIM score, with zero detected accessibility or contrast errors.

Automated accessibility testing alone does not guarantee full WCAG compliance.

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
Passing contrast ratios for manually sampled color combinations.
Functional navigation and website links.
File Structure and Organization
The website files were organized to improve readability and maintainability.

index.html — Home page
features.html — Features page
about.html — About / Contact page
css/style.css — Main stylesheet
js/script.js / main javascript interactions
js/about.js / contact form validation
README.md — Project documentation
The main stylesheet was moved into a dedicated CSS folder using a separate GitHub branch and pull request.

All three HTML pages were updated to reference css/style.css.

Following the successful merge into the main branch, all three live pages were checked to confirm that their styling remained intact.

Deployment
Nova Hue is deployed through GitHub Pages.

All three website pages were checked following the file organization changes to confirm that navigation, styling, and page functionality remained intact.

Final Testing Checklist
Final manual testing was performed on December 16, 2026.

☑ Verify WAVE results on all three pages.
☑ Verify zero detected WAVE accessibility errors.
☑ Verify zero detected WAVE contrast errors.
☑ Perform manual WCAG AA contrast testing on sampled color combinations.
☑ Test keyboard navigation.
☑ Test contact form validation.
☑ Test responsive layouts at 320px and 1200px.
☑ Test dropdown menus.
☑ Test keyboard accessibility of popup dialogs.
☑ Check website navigation and functional links.
☑ Organize the CSS file into a dedicated folder.
☑ Merge file organization changes into the main branch.
☑ Verify live website functionality following deployment.
- [x} javascript files were separated, linked correctly,and tested successfully
Conclusion
Nova Hue demonstrates my growth in HTML, CSS, JavaScript, accessibility, responsive web design, file organization, and website deployment.

One of the technical challenges I solved was improving color contrast while maintaining the website’s original visual identity.

I am particularly proud of combining my professional experience in cosmetology with my education in technology to create an interactive website designed for the beauty industry.

Nova Hue represents the connection between my professional background and my continued development in information technology.

