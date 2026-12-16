# Rafsun Islam Taskin — Software Engineer

[Portfolio](https://rafsunislamtaskin.live/) · [Resume](https://drive.google.com/file/d/1Y3Eo1JuONAYTsSmul-Yc27dUBJto7QYB/view?usp=sharing) · [GitHub](https://github.com/Rafsun-Islam) · [LinkedIn](https://www.linkedin.com/in/rafsunislamtaskin/) · [Email](mailto:rafsunislamtaskin024@gmail.com)

[![Rafsun Islam Taskin — Software Engineer in Dhaka, Bangladesh](./public/og-image.png)](https://rafsunislamtaskin.live/)

I build web and mobile applications and the APIs behind them. I’m a Junior Software Engineer at **Godoc Limited** in Dhaka, Bangladesh, and I’m pursuing an M.Sc. in Computer Science and Engineering at **BRAC University**.

This repository contains my single-page portfolio. I built it with **React 18**, **Vite 5**, JavaScript and CSS. The interactive illustrations use SVG and the Canvas 2D API.

## Explore the portfolio

Start with [React Orbit](https://rafsunislamtaskin.live/#home). Drag to rotate the scene, select a module, then follow the link below it. You can also use the arrow buttons or the navigation menu.

| Section | What to try |
| --- | --- |
| [Experience](https://rafsunislamtaskin.live/#experience) | Tap the ID badge to cycle through my engineering role at Godoc Limited and my graduate and undergraduate teaching roles at East West University. |
| [Projects](https://rafsunislamtaskin.live/#projects) | Switch between five interactive demos and open **Project details** to see what I built. |
| [Skills](https://rafsunislamtaskin.live/#skills) | Press a key or turn the dial to explore 16 technologies and concepts. Follow the links to related projects or research. |
| [Research](https://rafsunislamtaskin.live/#research) | Open a book to read a summary of my review article or undergraduate thesis. |
| [About](https://rafsunislamtaskin.live/#about) | Explore my education and scholarships, then type `help` in the terminal to see the available commands. |
| [Contact](https://rafsunislamtaskin.live/#contact) | Tap the envelope to write a message, copy my email address or reach me on WhatsApp. |

The Ink + Cobalt layout adapts to portrait and landscape screens with CSS container and media queries. The mobile menu supports swipe-to-close. The animated scenes include playback controls and respect the browser’s reduced-motion preference.

## Selected projects

| Project | What I built | Portfolio interaction |
| --- | --- | --- |
| **Godoc Limited** · [Website](https://godoccourier.com/) · Private source | Courier website, customer portal and staff dashboard built with C#, ASP.NET MVC, .NET 10 and SQL Server. | Follow a shipment from pickup to delivery. |
| **Ikram Real Estate** · [Website](https://ikramrealestate.vercel.app) · [Code](https://github.com/Rafsun-Islam/IkramRealEstate) | Responsive property listings and company pages built with React, Vite and CSS. | Rotate the house or switch to the floor plan. |
| **Aftabnagar Bus System** · [Code](https://github.com/Rafsun-Islam/AftabNagar_Bus_Management_System) | Passenger ticketing and transport administration built with PHP, MySQL and JavaScript. | Print a bus ticket. |
| **Bank Management System** · [Code](https://github.com/Rafsun-Islam/Bank_Management_System) | Java desktop application for managing accounts, balances and transfers. | Open and close the vault. |
| **Apex University Network** · [Code](https://github.com/Rafsun-Islam/Network-Design) | Campus network simulation with routing, DHCP and DNS in Cisco Packet Tracer. | Rotate the network and change the route. |

## Research

- **Review article** — I co-authored [Advancements in Breast Cancer Detection](https://doi.org/10.3390/biomedinformatics5030046), published in *BioMedInformatics* 5(3), 46 (2025).
- **Undergraduate thesis** — For *Automated Radiology Report Generation using Deep Learning Methods*, I built a prototype that generates draft radiology reports from chest X-rays.

[Google Scholar](https://scholar.google.com/citations?hl=en&user=-4D8Os0AAAAJ) · [ResearchGate](https://www.researchgate.net/profile/Rafsun-Taskin-2)

## Run locally

Use Node.js and npm. This project has been tested locally with Node.js 22 and npm 10.

```bash
git clone https://github.com/Rafsun-Islam/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173/). You can explore the whole site without an environment file. Only message delivery requires configuration.

### Contact form

[Composer.jsx](./src/components/Composer.jsx) submits the visitor’s name, email, subject and message directly to Web3Forms. The visitor’s email becomes the reply-to address. The form keeps the draft if delivery fails or the access key is missing.

To enable local delivery, create `.env.local` in the repository root and restart the development server.

```dotenv
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

Keep `.env.local` out of Git. Vite includes this value in the browser bundle, so use only the Web3Forms form access key here. Never put a private credential in a `VITE_` variable.

### Build and deploy

```bash
npm run build
npm run preview
```

The build renders all seven sections to `dist/index.html`. React adds the interactive controls in the browser. Git ignores `dist/`, and the preview command serves that build locally.

On Vercel, use `npm run build` as the build command and `dist` as the output directory. Set `VITE_WEB3FORMS_ACCESS_KEY` for each environment that should send messages and redeploy after changing it.

[vercel.json](./vercel.json) redirects the old favicon and social image URLs to their PNG replacements. It rewrites [`/projects`](https://rafsunislamtaskin.live/projects) to `index.html`, where [App.jsx](./src/App.jsx) scrolls to the showcase. The [sitemap](./public/sitemap.xml) lists only the canonical homepage. Update its `lastmod` date when the page content changes substantially.

## Maintaining the site

| Change | Where to edit |
| --- | --- |
| Profile, resume, roles and project descriptions | [src/data/index.js](./src/data/index.js). The hero uses the first role in the list. |
| Education and research | [About.jsx](./src/components/About.jsx), [terminal.js](./src/motion/terminal.js) and [Research.jsx](./src/components/Research.jsx). |
| Project demos and skill links | Keep the project order in sync across the data file, [Projects.jsx](./src/components/Projects.jsx), [projects.js](./src/motion/projects.js) and [keypad.js](./src/motion/keypad.js). Set `githubUrl` to `null` for private repositories. |
| Illustrations and animation | [src/art/](./src/art/) contains the SVG artwork. [src/motion/](./src/motion/) handles rendering, gestures and playback. |
| Colors and responsive layout | Start with [theme.css](./src/styles/theme.css) and [layout.css](./src/styles/layout.css). [index.css](./src/styles/index.css) defines the stylesheet order. |
| Search and social previews | [index.html](./index.html) contains metadata and JSON-LD. [public/](./public/) contains the RT logo, favicons, social image, manifest, sitemap and robots file. |

## Reuse

Feel free to draw inspiration from the layout and interactions. Please keep my personal branding, writing, photos, logo and artwork out of other portfolios.
