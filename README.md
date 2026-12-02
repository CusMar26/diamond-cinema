# Diamond Cinema

Diamond Cinema is a cinema-themed website developed as part of my university coursework. This project serves as a hands-on learning experience where I apply
fundamental web development concepts using **HTML, CSS, and JavaScript**.

The website is built with an emphasis on understanding how each component works rather than relying on pre-built templates or website builders. Moreover, after coursework submission, the website was improved upon creating a clearer, less redundant code, design styles, and format.

This project focuses mainly on the frontend particularly UI/UX and validations through JavaScript.

## Project Objectives

The main objectives of this project are to:

* Apply HTML to create structured web pages.
* Use CSS to design layouts, style components, and create responsive interfaces.
* Implement JavaScript to introduce interactive functionality.
* Practice using Flexbox, CSS Grid, and other web development techniques.
* Strengthen my understanding of frontend development through practical implementation.

## Technologies Used

* **HTML** — Page structure and semantic elements.
* **CSS** — Styling, layouts, and responsive design.
* **JavaScript** — Input validation and event handling.

## Development Approach

This project is primarily a learning exercise. The website is developed hands-on, with its structure, styling, and functionality written and implemented by me.

The goal is not simply to produce a working website, but to understand the underlying concepts and gain practical experience in frontend web development.

This project was created in phases. Phase 1 being the landing page, phase 2 the products page and so on. Before opening Visual Studio and starting the creation of each phase,
I first created a draft of the website in Canva. From there, I visualized the layout and planned how I would section the webpage via divs, articles, sections, and such.
Creating a concrete plan before creating anything.

Throughout the development process, I encountered several challenges, including aligning elements properly, resolving conflicting CSS styles, and
understanding how to use certain CSS properties, such as box-shadow, iframe, and more. To overcome these challenges, I utilized AI tools such as ChatGPT and Google Gemini as learning resources. These tools helped me understand unfamiliar concepts, explore different approaches, and learn how to apply CSS properties effectively while maintaining a hands-on approach to developing the website.

## Features

- Playable movie trailers embedded from YouTube.
- Working seat booking page.
- A printable booking receipt after simulated payment. Choose **Save as PDF** in the browser or system print dialog if available.
- A frontend-only subscription demo that validates fictional information locally.

## Run Locally

From the repository root, start a static server. For example, with Python 3:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [Diamond Cinema](http://127.0.0.1:8000/html/index.html). Serve the repository root so that the HTML pages can reach the CSS, JavaScript, and images in their sibling folders.

## Demo Walkthrough

1. Open **Movies**, choose a film, and continue from Preview to Booking.
2. Choose a branch and a future screening. Select seats **A1** and **E1** to see a total of **110 QAR**.
3. Choose Visa and use fictional payment details such as `TEST CUSTOMER`, `4111 1111 1111 1111`, expiry `12/99`, and CVV `123`.
4. Confirm the demo payment, then use **Download Receipt (PDF)** to open the print dialog. Reload Payment in the same tab to see the saved confirmation.

Booking and confirmation use session storage in the current tab. Trailers require internet access and an available YouTube embed. Subscription does not create accounts or submit information to a server. Use fictional details in both demos.

## Project Status

**Completed** - This project has been completed as of November 28, 2026 as it has completed coursework requirements. However, updates and changes may still be done in the future.

## Disclaimer

Diamond Cinema is a noncommercial academic portfolio project developed for university coursework. It is unaffiliated with cinemas, film studios, and distributors. Third-party posters and background images belong to their respective rights holders. Film titles and associated trademarks belong to their respective owners. Trailer videos remain hosted on YouTube. The booking and checkout are simulations. Diamond Cinema sells no tickets and processes no real payments.

Current media sources and reuse status are recorded in [Asset licenses](docs/ASSET-LICENSES.md). [Citations.docx](Citations.docx) preserves the original coursework citations. Some image permissions remain unverified. Attribution does not establish permission to reproduce or distribute an asset.
