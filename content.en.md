Website texts
Home page
[Header]
Antonio Camacho Mira
Projects
On my own
How I work
My story
Contact
Menu
[Introduction]
Hi, I'm Antonio. I've been working in software for over six years, the last five of them on frontend.
I currently work on the website of an international estate agency, with Vue, Laravel and TypeScript. Before that, I worked on the online shop of a large fashion and perfume brand, with Angular.
I have a computer engineering degree. I like understanding how things work under the hood, and then making sure anyone can use them.
I live in Elche (Alicante) and work remotely. See what I've built or drop me a line.
["See what I've built" links to Projects and "drop me a line" to Contact]
[Photo, when there is one. No caption for now]
Three things I've solved
I can't show you the clients' screens, so I've rebuilt the idea of each one on a small scale. Try them out, with the keyboard too.
Changing every map in a month
We had to switch map provider across the whole portal before August, while we were moving the code to TypeScript and a hexagonal architecture.
What I did: I was in charge of the whole frontend. Address search was repeated on several pages, so I brought it together in one service. Each map only loads when it's about to be seen.
MapTiler, Mapbox, Laravel, TypeScript and Sass
[Maps demonstration]
How it was
Before
After
A page with a map
Another page
One more
And another
Its own code
A single address service
Changing provider means doing it on every page, one by one.
A change is made once and reaches every page.
Seeing a house before you visit it
Each home can have photos, videos and 360-degree tours. It all had to come together so that visitors can quickly tell what the house is like before going to see it.
What I did: the image grid you see first, the gallery with two carousels that move together, the grid view, the form and the window for the AI avatar that some homes have.
Laravel, Blade and Vue
[Gallery demonstration]
Example album
Previous
Next
Beach
Mountain
Market
Train
Viewpoint
photo
video
360-degree view
Brand blocks among the products
The brand wanted to put its own content inside the listing, and it had to fit with any search and any filter.
What I did: that listing, and the components that show an image or a video with its own player. I also worked on the product page and the translations.
Angular and SAP Spartacus
[Shop demonstration]
Filter products
All
Perfumes
Fashion
Floral perfume
Small handbag
Citrus perfume
Long dress
Fresh cologne
Belt
Content from the brand
The block stays in place even when the products change. There are now {count}.
And also
• The property portal's base components: buttons, grids, forms and a custom file upload. Many of them are in Storybook.
• The home search, with new filters, and an AI search box.
• A page editor with Craft.js and React. I learnt React from scratch, in about a month, to make the deadline.
On my own
A manga reader for a handheld console
[Links to https://github.com/toni269/goodluckos-manga-reader]
It reads chapters offline, groups them by series and remembers the page you stopped on. You control it with the console's buttons, and it's in Spanish and English.
C, SDL2 and Linux
This website
[Links to https://github.com/toni269/antoniocamacho.dev]
I build it with AI, from specifications that I write and review. Before a change goes live, tests go through it in the browser, look for accessibility problems and measure how long it takes to load. The code is open, if you'd like a look.
Astro, TypeScript, Playwright and Spec Kit
How I work
I learn something and share it
When AI arrived on the project, I studied AI-assisted development, with specifications and clear rules, and gave my colleagues several online classes. I also review their code before it's released.
I talk to the client, in English
I write specifications and prepare estimates. If they see something odd, I find the cause, explain it without jargon and we agree what to do.
I take care over web accessibility
Everything works with the keyboard, you can always see where you are, icons have names and colours have enough contrast. This page can be used with just the keyboard too.
My story
2021 to now: Frontend developer
2020 to 2021: Data engineer, in banking
2018 to 2019: Apps for HoloLens
2015 to 2019: Computer Engineering, Miguel Hernández University of Elche
My grandad gave me a computer for my First Communion and I broke it every other day. There was always a way to fix it, but I didn't understand it, and I wanted to know how it worked on the inside.
I started with an intermediate vocational course, where I got into Linux. My grades weren't high enough for the higher course, so I did my A-level equivalent and ended up doing Computer Engineering. I got a distinction with honours for my final project and was the top student in my year.
Just as I was about to look for a job, the pandemic arrived, and I used the time to learn frontend on my own. I joined my company building data processes for a bank and, as soon as I could, I switched to what I wanted to do.
Outside work I exercise every day.
[Contact]
Drop me a line
If you'd like to know more about a project, or you're working on one of your own, tell me about it.
Email: hello@antoniocamacho.dev
Copy email
Email copied.
LinkedIn: https://www.linkedin.com/in/antonio-camacho-mira/
GitHub: https://github.com/toni269
Project pages
Page 1. Changing every map in a month
Mapbox to MapTiler migration
We had to switch map provider across the whole frontend of a property portal before August. I was in charge of that part, from the research to the documentation.
How it ended up
There's now a layer of our own between the pages and the provider. The pages ask it for a map or an address, and it's the one that talks to MapTiler.
In the backend, a colleague added request caching.
[Diagram]
Diagram: the pages use our own layer, and that layer uses MapTiler
What people see
Homes map
Offices map
The layer I built
Maps, pop-ups and markers
Address service
The provider
MapTiler
What I decided and why
Our own interfaces and classes. I adapted the SDK so that maps, pop-ups, markers or marker clustering can be added without any fuss.
A single address service. Turning coordinates into an address (geocoding) was repeated in several places on the website. I brought it together so it could be changed in one place.
Each map loads when it is needed. With lazy loading, a map nobody gets to see doesn't make the browser work.
The hardest part. At the same time we were moving the project to a hexagonal architecture, from JavaScript to TypeScript and from CSS to Sass. All of that was new to us.
How it ended. The migration shipped on time.
Technologies: MapTiler, Mapbox, Laravel, TypeScript and Sass.
Page 2. Seeing a house before you visit it
Multimedia gallery for a property portal
Each home can have photos, videos and 360-degree tours. We had to bring it all together so that anyone looking at it quickly knows what the house is like before going.
Try it
It isn't the client's gallery. It's a holiday album I've made to show you the idea: the carousel, the thumbnails and the grid always point at the same thing.
View
Carousel
Grid
Open {name} in the carousel
You're on {pos} of {total}. Everything reads that same number, so nothing gets out of step.
What I did
The opening grid. The images that appear when you open the listing. They are the first impression of the house.
Two carousels that move together. A synchronised carousel, with a large one and a thumbnail one. The large one holds photos, YouTube and Vimeo videos, 360-degree tours and the AI avatar video.
The grid view. To see all the images at a glance and choose.
The AI avatar. Some homes have one that explains them. I made the window that shows it while you carry on looking at the house.
Sharing and asking. A window for sending the details by email or WhatsApp, and the property form.
As a team. We redesigned the whole listing page together. I looked after the part where you see the house.
Before release. I also reviewed and improved my colleagues' code for the deployment.
Technologies: Laravel, Blade and Vue.
Page 3. Brand blocks among the products
Online shop with Angular and SAP Spartacus
A large fashion and perfume brand wanted to put its own content inside the product listing, and it had to fit with any search and any filter.
Try it
It isn't the client's shop: I've rebuilt it on a small scale, with invented products. Change whatever you like and see how the brand block never moves from its place.
Filter
Image
Video
Language
Play
Pause
Video progress
The block is still in second place. There are now {count} products.
[The Brazilian Portuguese names the demonstration shows; the Spanish and English ones are those of each record]
Português
Tudo
Perfumes
Moda
Perfume floral
Bolsa pequena
Perfume cítrico
Vestido longo
Colônia fresca
Cinto
Conteúdo da marca
Reproduzir
Pausar
Progresso do vídeo
What I did
The product listing page (PLP). I solved it so that the brand blocks would fit between the results, with any search and any filter.
Image or video in the same place. I created components that could show an image or a video, with its own video player.
The product detail page (PDP). I also worked on each product's page and on the translations.
Paying from Brazil. I worked on adding a payment method for that country.
As a team. We built the shop's interface together, got it ready for several languages (internationalisation) and added the videos with an eye on performance.
After launch. We carried on with maintenance and refactored code, to simplify things that could have been done better.
Technologies: Angular and SAP Spartacus.
Next project:
Titles and descriptions
Home
Antonio Camacho Mira | Vue and Angular frontend developer
Frontend developer in Elche (Alicante), working remotely. Computer engineering degree. Vue, Angular, TypeScript, Laravel and web accessibility.
I like understanding how things work under the hood. Here's my story and three projects.
Maps
Mapbox to MapTiler migration | Antonio Camacho Mira
How we moved a property portal's maps from Mapbox to MapTiler in a month, with geocoding, lazy loading and request caching in the backend.
We had to cut what the maps were costing, and we switched provider in a month.
Gallery
Property multimedia gallery | Antonio Camacho Mira
Multimedia gallery for a property portal in Vue and Laravel Blade: synchronised carousel, YouTube, Vimeo, 360-degree tours and an AI avatar.
Photos, videos and 360-degree tours to see what a house is like before you go.
Shop
Angular online shop | Antonio Camacho Mira
Online shop built with Angular and SAP Spartacus: product listing page (PLP) with custom content, product detail page, languages and payment for Brazil.
How we added customisable content to a brand's product listing.
Small texts
Skip to content
Page not found
This page doesn't exist. Check the address or go back to the home page.
Photo description
Antonio, who has a long beard, pointing at a mug held in one hand and looking amused.
