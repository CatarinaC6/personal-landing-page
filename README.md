# Personal Portfolio | Catarina Carvalho

## Project Overview

This repository was created as part of UFCD 10789 – Software Development Methodologies.

The project consists of a responsive personal portfolio website presenting Catarina Carvalho's work as a multimedia designer, with a focus on motion graphics and video editing. GitHub is used for version control and project organization throughout development.

## Preview

![Portfolio preview](./images/Portfolio_Preview.png)

## Features

- Responsive layout for mobile, tablet and desktop devices.
- Sticky navigation with links to the main sections.
- Automatic closing of the mobile navigation menu after selecting a section.
- Personal introduction and four selected projects: J-CAP NEXT, HORUS, SafeBorders and SEAS Ceará.
- Project windows with seven videos, cover images, project descriptions and contributions.
- Custom video playback interactions and hover animations.
- Contact link and back-to-top navigation.

## Technologies

- **HTML5** – To structure the content of the webpage.
- **CSS3** – To style the visual identity, layout and user interactions.
- **Bootstrap 5.3.9** – To create responsive layouts, navigation, project windows and video tabs.
- **JavaScript** – To manage video playback and improve user interaction.
- **Google Fonts** – To integrate the Jost typeface.

## Project Structure

```text
Portfolio/
├── index.html
├── css/
│   └── index.css
├── images/
│   ├── Catarina_Halftone.png
│   ├── favicon.ico
│   ├── Halftone_Card.png
│   ├── Halftone_Dark_Desktop.png
│   ├── Halftone_Dark_Mobile.png
│   ├── Halftone_Light_Desktop.png
│   ├── Halftone_Light_Mobile.png
│   ├── HORUS_ICPA_Cover.png
│   ├── HORUS_Promotional_Cover.png
│   ├── HORUS_Teaser_Cover.png
│   ├── JCAP_NEXT_Development_Diary_Cover.png
│   ├── Portfolio_Preview.png
│   ├── SafeBorders_Cover.png
│   ├── SEAS_Ceara_LED_Panel_Cover.png
│   └── SEAS_Ceara_Totem_Cover.png
├── js/
│   └── index.js
├── videos/
│   ├── HORUS_Promotional Video_EN.mp4
│   ├── HORUS_Teaser_EN.mp4
│   ├── HORUS_Video_ICPA_V09.mp4
│   ├── J-CAP NEXT_Video_1st development diary_V03.mp4
│   ├── SafeBorders_T5.4_Video_EN_Final_V03.mp4
│   ├── Seas_Ceara_Video LED Panel.mp4
│   └── Seas_Ceara_Video Totem.mp4
└── README.md
```

Images, video files, stylesheets and JavaScript are organized in their respective directories.

## How to Run Locally

No installation or build process is required to open the website directly in a browser.

1. Clone the repository:

   ```bash
   git clone https://github.com/CatarinaC6/personal-landing-page.git Portfolio
   ```

2. Enter the project folder:

   ```bash
   cd Portfolio
   ```

3. Open `index.html` directly in a web browser. Alternatively, if Python is installed, start a local server from the project folder:

   ```bash
   python -m http.server 8000
   ```

4. If using the local server, visit `http://localhost:8000`.

An internet connection is required to load Bootstrap and the Jost font from their external sources.

## Deployment with GitHub Pages

1. Upload the project files to the GitHub repository, with `index.html` in the repository root.
2. Open **Settings** > **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the project and the `/(root)` folder.
5. Save the settings and wait for the deployment to complete.

## Project Status

**Completed** – The portfolio website has been developed, with responsive layouts, project videos and interactive features implemented.

## Author

Catarina Carvalho