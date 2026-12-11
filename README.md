# Café Nahum Website

A 5-page website for **Café Nahum**, a coffee shop in Jaro, Iloilo City. Made by our group for the CCS 222 Web Design and Development final project.

**Live website:** https://cafenahum.vercel.app/

The site is built from scratch with **HTML5, CSS3 and plain (vanilla) JavaScript**. It uses no frameworks, no CSS libraries, no jQuery and no database. It is hosted on **Vercel** as a static website.

## Group Members

1. Zneb Delariman
2. Edjan Naciongayo
3. Jhomar Agtoto
4. Nico Campania
5. Kurt Macahilig

## About the Business

Café Nahum is an independent coffee shop at 18 Commission Civil Street, Barangay Marcelo H. del Pilar, Jaro, Iloilo City. It was made as a tribute to the founder's late father, Jojo. The name comes from Nahum, which means comfort, and the café lives by Papa's life verse, Nahum 1:7. Its logo says it best: *beans, bakes, books*.

It serves coffee, matcha, fruit teas, milk drinks and frappés, plus snacks, sandwiches, rice meals and pasta, and is open:

| Day | Hours |
|---|---|
| Monday to Friday | 10:00 AM to 2:00 AM |
| Saturday | 10:00 AM to 12:00 AM |
| Sunday | 2:00 PM to 2:00 AM |

**Why it needs a website:** Café Nahum only had Instagram, Facebook, TikTok and a Foodpanda listing. Its menu, prices and hours were spread across social media posts. This website puts the menu, hours, location, photos and a contact form in one place that is easy to open on a phone.

**Target audience:** students and young workers looking for a quiet place to study or work, coffee drinkers in Jaro and Iloilo City, and friends or groups looking for a cozy café.

## Pages

| Page | File | What it shows |
|---|---|---|
| Home | `index.html` | The brand, a short welcome, a peek at the drinks, the café's story and its address and hours |
| About | `about.html` | The story behind the café, Papa's life verse, the mission, vision and values |
| Menu | `services.html` | The full menu from the café’s latest Instagram menu (2 December 2026): coffee, matcha, fruit teas, milk drinks, frappés, snacks, sandwiches, rice meals and pasta, with filter buttons, add-ons and a link to the contact page |
| Gallery | `gallery.html` | Nine photos of the café, its drinks and bakes, with a larger view when you tap one |
| Contact | `contact.html` | Opening hours with an "open now" note, a map and directions link, social links and an inquiry form |

## JavaScript Features

All scripts are in the `js/` folder and are written in plain JavaScript.

| Feature | File | What it does |
|---|---|---|
| Menu button (mobile navigation) | `js/main.js` | Opens and closes the side menu. Works with the mouse and keyboard, closes with Escape, keeps keyboard focus inside the menu while it is open. |
| Gallery photo viewer | `js/main.js` | Tap or click a photo to see the whole picture larger. The viewer box fits each photo, with previous and next buttons, arrow keys, swipe and Escape to close. |
| Menu filter | `js/menu.js` | Buttons show only Coffee, Matcha, Fruit Tea, Milk & Frappés or Food, and a line of text says how many items are shown. |
| Form validation | `js/contact.js` | Checks the name, email, phone, inquiry type and message. Shows an error under each wrong field and moves the cursor to the first one. **This is a demonstration only: the form does not send any message.** |
| Open now note | `js/hours.js` | Uses the visitor's clock to show "Open now" or "Closed now" and highlights today's opening hours. |
| Scroll reveal | `js/reveal.js` | Cards and photos gently slide into view, one after another, the first time you scroll to them. |

## Design

- **Colours:** warm cream paper, rust brown, sand and tan, with an olive accent, taken from the café's logo and cup.
- **Fonts:** Cubano for headings, Poppins for normal text and Gorditas for the handwritten-style notes. The font files are saved in the `fonts/` folder, so they load even without the outside font websites.
- **Look:** a "paper café" feel with polaroid photos held by tape, taped paper cards and notebook paper, a chalkboard menu on phones and tablets, and a torn-paper footer.
- **Design tokens:** shared values are saved once as CSS variables at the top of `css/universal.css` and reused everywhere:
  - colours (`--cream`, `--paper`, `--rust`, `--orange-text`, …);
  - a type scale (`--fs-xs` to `--fs-xl`, `--title-size`) and an 8px spacing scale (`--space-1` to `--space-12`);
  - shadows (`--shadow`, `--shadow-lift`, `--shadow-soft`) and rounded corners (`--radius-pill`, `--radius-card`, `--radius-small`);
  - motion: one easing (`--ease-out`) and three speeds (`--fast` 150ms, `--medium` 250ms, `--slow` 400ms).
- **Three layouts:**
  - **Laptop / PC** (wider than 1024px): the full design with the big "NAHUMANS" word and the coffee cup in front of it.
  - **Tablet** (621px to 1024px): two-column layout.
  - **Phone** (620px and below): one column, big buttons, swipe rows, a full-screen menu and a tab bar at the bottom of the screen with every page one tap away.
- **Animations** (all in `css/animations.css`):
  - a smooth fade when moving between pages;
  - every button presses in a little (scale 0.96) when tapped;
  - photos you can click lift on mouse hover;
  - cards slide in as you scroll.
  Hover effects only run with a real mouse, so nothing gets "stuck" after a tap on a phone. Only clickable things react to hover.
- **Accessibility:**
  - every photo has alt text and every form field has a label;
  - a visible focus ring for keyboard users (cream on the dark buttons);
  - buttons and links are at least 44px tall on phones;
  - a "Skip to content" link;
  - sliding and lifting turn off for people who choose "reduce motion" on their device.
- **Design rules we followed:** the "better" interface skills by Jakub Krehel (motion, UI, layout, typography, colours, accessibility and writing). They gave us exact values for animation timing, press scale, shadows, line length, number spacing and tap sizes.

## Folder Structure

```
cafe-nahum/
├── index.html        Home page
├── about.html        About page
├── services.html     Menu page
├── gallery.html      Gallery page
├── contact.html      Contact page
├── css/
│   ├── universal.css Shared styles: colours, fonts, header, menu, footer
│   ├── home.css      Home page
│   ├── about.css     About page
│   ├── menu.css      Menu page
│   ├── gallery.css   Gallery page
│   ├── contact.css   Contact page
│   ├── mobile.css    Phone layout and the paper look for phones and tablets
│   ├── tablet.css    Tablet layout
│   └── animations.css All animations: page transitions, hover and press effects
├── js/
│   ├── main.js       Menu button and gallery lightbox
│   ├── menu.js       Menu filter buttons
│   ├── contact.js    Contact form validation
│   ├── hours.js      "Open now" note
│   └── reveal.js     Scroll reveal for cards and photos
├── fonts/            Cubano, Poppins and Gorditas font files
├── images/           Photos, logo and decorations (lowercase file names, compressed)
├── docs/
│   ├── cafe-nahum-documentation.pdf   Project documentation
│   └── screenshots/                   Laptop, tablet and phone screenshots of every page
│       └── interactive/               Menu open, photo viewer, menu filter and form screens
├── vercel.json       Lets browsers keep the font files cached on Vercel
└── README.md         This file
```

**Project documentation:** [docs/cafe-nahum-documentation.pdf](docs/cafe-nahum-documentation.pdf)

## How to Run It

No installation is needed.

1. Download or clone this repository.
2. Open `index.html` in a web browser.

The live version is on Vercel and updates every time we push to the `main` branch.

## Testing

We tested every page on the live site and on our computers:

- All pages, links, images and fonts load.
- No sideways scrolling or overlapping at 320, 390, 768, 1024, 1100, 1280, 1440 and 1920 pixels wide.
- On phones every button and link is at least 44px tall, and no hover effect stays stuck after a tap.
- The menu button, photo viewer, menu filter, contact form and open-now note all work.
- Keyboard only: every link and button can be reached with Tab and shows a focus ring. Escape closes the menu and the photo viewer.
- With "reduce motion" turned on, nothing slides or lifts.
- Text colours were measured for contrast (at least 4.5 to 1 for normal text). One pair is lower: cream button text on the orange mouse-hover colour (3.1 to 1), which only shows while the mouse is over a button.

## Credits

- **Business information, photos and menu:** Café Nahum's own [Instagram](https://www.instagram.com/cafenahum_), [Facebook](https://www.facebook.com/cafenahumans), [TikTok](https://www.tiktok.com/@cafe.nahum) and [Foodpanda listing](https://www.foodpanda.ph/restaurant/ryet/cafe-nahum-commission-civil-street). Opening hours are from the café's Instagram post.
- **Fonts:** [Poppins](https://fonts.google.com/specimen/Poppins) and [Gorditas](https://fonts.google.com/specimen/Gorditas) from Google Fonts (SIL Open Font License); Cubano from [CDNFonts](https://www.cdnfonts.com/cubano.font). The files are kept in the `fonts/` folder.
- **Icons:** [Bootstrap Icons](https://icons.getbootstrap.com/) (MIT license). We use only the icon font, not the Bootstrap framework.
- **AI assistance:** We used Claude (an AI assistant by Anthropic) to help review the website against the project requirements, plan improvements, suggest fixes and explain code. The group reviewed every change and can explain how the HTML, CSS and JavaScript work.

The business information on this website is for a class project and may change if the café updates its menu, prices, hours or contact details.
