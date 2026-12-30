Website texts
Home page
Antonio Camacho Mira
Frontend developer with a computer engineering degree
Vue, Angular, TypeScript and Laravel. Based in Elche (Alicante), working remotely.
I like understanding how things work under the hood.
I currently work on the website of an international estate agency.
You can see what I've built, read how I ended up here or drop me a line.
Three projects
Changing every map in a month
We had to cut what the maps were costing, so we switched provider across the whole frontend before August.
The photos and videos of every home
We brought photos, videos and 360-degree tours together in one gallery, so you can see what a house is like before you visit.
Brand blocks inside the product listing
The brand wanted to put its own content between the search results, and it had to fit with any filter.
I've also worked on
• A page editor in React, built with Craft.js for a financing section. They needed an extra pair of hands to make the deadline, so I learnt React from scratch in about a month.
• The interface components of the property portal: buttons, grids, form fields and a custom file upload, so that everything looks the same. Many of them are in Storybook too.
• The home search page, redesigned from top to bottom with new filters. Separately, an AI search box and configurable tabs.
• Regional home pages that each of the agency's partners can customise.
My story
How it started
My grandad gave me a computer for my First Communion and I broke it every other day, because I didn't know what I was doing with it. There was always a way to fix it, but I didn't understand it, so I got interested in how it worked on the inside.
My studies
As a kid I already wanted to go to university, although the long way round: an intermediate vocational course, then a higher one, then university, to specialise in computing. I started with the intermediate course in systems and networks, where I got into Linux, and at first I also thought about stopping there and working in a computer shop. But I wanted to know more. My grades weren't high enough for the higher course, so I did my A-level equivalent and ended up doing a computer engineering degree at the Miguel Hernández University of Elche.
It went really well: I got 10 out of 10 on my final project, with honours, and was the top student in my year. During the degree I also made apps for HoloLens glasses, designed for people with vision problems after a stroke. I had very good lecturers in design, web and accessibility, and they steered me towards frontend.
The pandemic
Just as I was about to look for a job, the pandemic arrived, and I used those months to learn frontend on my own.
In July 2020 I joined the company where I still work. I wanted to do frontend, but I started out building data processes for a bank. A year later the chance to switch came up and I took it.
Frontend
First came a website for signing up for electricity, which was already live: I maintained it and added screens. Then I moved on to the online shop of a large fashion and perfume brand, and from there to the property portal I'm on now. These days I mostly work with Vue, Angular and Laravel.
How I work
With the team
Teaching has always appealed to me. I taught after-school computing classes and gave private lessons to other students on my course, and in our study group we helped each other and people came to me when they had questions.
When AI arrived on our project, I started studying AI-assisted development properly, with clear specifications and rules about what to do and what not to do. Then I gave several online classes to my colleagues so we could all make the most of it. And if someone gets stuck, I find out how it's done and give them a hand.
With the client
I also write specifications and prepare estimates. If someone on the client's side sees something odd on the website, we look at it together, because sometimes it's a bug and other times it's the cache that makes the page fast. I find the cause, explain it without jargon and we agree what to do. With clients, it's always in English.
Accessibility
Not everyone uses a mouse or sees the screen the same way, so I take care over web accessibility. I check that everything works with the keyboard, that you can always see where you are, that icons have a name a screen reader can read out and that colours have enough contrast.
What I want next
I want to keep getting better at frontend, so the team can come to me when they have questions. I also want to learn more backend.
Outside work
I exercise every day.
Contact
If you want to ask me anything, drop me a line. I'm in Elche and work remotely.
[Buttons: email, LinkedIn and GitHub]
Email
LinkedIn: https://www.linkedin.com/in/antonio-camacho-mira/
GitHub: https://github.com/toni269
Project pages
Page 1. Changing every map in a month
Mapbox to MapTiler migration
Where we started. The property portal used Mapbox for almost everything to do with maps: showing homes and offices, marker clustering for nearby properties or turning coordinates into an address. It worked well.
The challenge. We had to cut what the maps were costing, so the whole frontend had to move to MapTiler.
The hardest part. At the same time we were moving the project to a hexagonal architecture, from JavaScript to TypeScript and from CSS to Sass, and all of that was new to us.
My part. I was in charge of the whole frontend, from the research to the documentation.
• I adapted the SDK and created interfaces and classes so that maps, pop-ups, clusters or markers can be added without any fuss.
• Address search (geocoding) was repeated in several places on the website, so I brought it together in a single service.
• I optimised how resources load and how maps are drawn, with lazy loading so that each map only loads when it's about to be shown.
In the backend. A colleague added request caching.
The result. The migration shipped on time.
Technologies: MapTiler, Mapbox, Laravel, TypeScript and Sass.
Deadline: Before August
Page 2. The photos and videos of every home
Multimedia gallery for a property portal
The challenge. A property listing has lots of details and lots of photos, and anyone looking at it wants to know quickly what the house is like before going to see it.
The project. The whole team redesigned the entire listing page. Some homes also have an avatar made with AI that explains them on video.
My part. I looked after the part where you see the house:
• The first impression: the image grid that appears when you arrive.
• The gallery: a synchronised carousel, with a large one and a thumbnail one that move together. The large one holds photos, YouTube and Vimeo videos, 360-degree tours and the AI avatar video.
• The grid view: to see all the images at a glance and choose.
• Sharing the house: a window for sending the details by email or WhatsApp.
• The property form.
The avatar. If the home has an avatar, you can open it in a window that comes in from the left and move it wherever you like, so it tells you about the house while you carry on looking.
Before release. I also reviewed and improved my colleagues' code for the deployment.
Technologies: Laravel, Blade and Vue.
Page 3. Brand blocks inside the product listing
Online shop with Angular and SAP Spartacus
The challenge. A large fashion and perfume brand wanted to put its own blocks between the search results, and they had to fit with any search and filter.
What we did. The whole team built the shop's interface, got it ready for several languages (internationalisation) and added the videos with an eye on performance. Once it was stable, we carried on with maintenance.
My part. I solved that product listing page (PLP) and created components that could show an image or a video with its own video player. I also worked on the product detail page (PDP), the translations and adding a payment method for Brazil.
After launch. Once we were in maintenance, we refactored code to simplify things that could have been done better.
Technologies: Angular and SAP Spartacus.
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
Back to home
Go to contact
Skip to content
Page not found
This page doesn't exist. Check the address or go back to the home page.
Back to home
Photo description
Antonio, who has a long beard, pointing at a mug held in one hand and looking amused.
