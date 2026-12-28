// Texts (English). `shared` is used on every page, the other exports belong to one page each.
// Start page texts taken over 1:1 from the data-en attributes of Portfolio/index.html.

import { weeksRange } from '../data/pricing.js'

export const shared = {
  "skipLink": "Skip to content",
  "nav": {
    "team": "Team",
    "services": "Services",
    "faq": "FAQ",
    "contact": "Contact",
    "configurator": "Configurator",
    "projects": "Projects",
    "maintenance": "Maintenance"
  },
  "footer": {
    "copyright": "© 2026 Sin Digital, Digital Agency & Web Design Zürich. All rights reserved.",
    "imprint": "Imprint",
    "privacy": "Privacy Policy",
    "terms": "T&C",
    "websiteCheck": "Website check",
    "guides": "Guides"
  },
  "pendingSubmitHint": "One moment please, the form is being prepared …",
  "mobileBar": {
    "label": "Quick access",
    "request": "Request a project"
  },
  "contactForm": {
    "nameLabel": "Name *",
    "emailLabel": "Email *",
    "subjectLabel": "Subject",
    "messageLabel": "Message *",
    "namePlaceholder": "Your full name",
    "subjectPlaceholder": "What's it about?",
    "messagePlaceholder": "Tell us about your project...",
    "privacyBefore": "I have read and agree to the ",
    "privacyLink": "Privacy Policy",
    "privacyAfter": ". *",
    "submit": "Send message",
    "promises": {
      "label": "What you can rely on",
      "link": "Terms",
      "items": {
        "price": "You receive the fixed price with the offer.",
        "ownership": "Once paid in full, the website is yours.",
        "care": "Hosting and maintenance are optional."
      }
    },
    "prefill": {
      "subject": "Enquiry: {name} package",
      "message": "Hello\nI am interested in the Partner package, hosting and care from CHF {price} per month.\nA few words about my website:\n"
    }
  },
  "care": {
    "plans": {
      "basis": {
        "name": "Basis",
        "summary": "Hosting, security updates, weekly backups, minor changes up to 15 min/month, support within max. 3 working days."
      },
      "business": {
        "name": "Business",
        "summary": "Everything from Basis plus daily backups, performance monitoring, minor changes up to 30 min/month and support within max. 2 working days."
      },
      "premium": {
        "name": "Premium",
        "summary": "Everything from Business plus up to 1 hour of changes/month, advanced monitoring and priority support within max. 1 working day."
      }
    }
  }
}

export const home = {
  "meta": {
    "title": "Digital Agency Zurich | Web Design & Development for SMEs | Sin Digital",
    "description": `Sin Digital, your digital agency in Zurich. Web design, development & SEO for SMEs from CHF 990. ✓ Landing page in ${weeksRange('landingpage', 'to')} weeks ✓ Hosting & maintenance optional from CHF 39 / month ✓ Get your free quote!`,
    "ogTitle": "Digital Agency Zurich | Web Design & Development | Sin Digital",
    "ogDescription": `Sin Digital, your digital agency in Zurich. Professional websites from CHF 990. Landing page in ${weeksRange('landingpage', 'to')} weeks. Technical SEO included. Web agency for SMEs, startups and local businesses.`,
    "twitterTitle": "Digital Agency Zurich | Web Design & Development | Sin Digital",
    "twitterDescription": "Sin Digital, digital and web agency in Zurich. Professional and affordable websites from CHF 990. Get your quote today."
  },
  "hero": {
    "eyebrow": "Sin Digital, web agency in Zurich",
    "title": ["We", "create", "future"],
    "cta": "Start your project",
    "text": "Sin Digital plans, designs and codes websites for small businesses, tradespeople, non-profits and new brands. No site builder, and you talk directly to the person who builds your site.",
    "trust": [
      "Websites from CHF {price}",
      "Fixed-price offer within 24 hours",
      "Technical SEO included",
      "Hosting and maintenance optional from CHF {carePrice} / month"
    ]
  },
  "localSeo": {
    "title": "Web design and web development in Zurich",
    "desc1": "Sin Digital builds professional and affordable websites in Zurich for SMEs, startups and local businesses. As a web agency in Zurich, we combine web design, development and SEO so your website gets found and generates leads.",
    "desc2": "Looking to have a website built in Zurich? We support you from strategy to launch, clear, efficient and personal.",
    "selfCheck": "Measure this site yourself",
    "links": [
      "Website Zurich",
      "Affordable Website Zurich",
      "Web Design Zurich",
      "SEO Agency Zurich",
      "Web Development Zurich",
      "Digital Agency Zurich",
      "Web Agency Zurich",
      "Web Design Zürcher Unterland"
    ]
  },
  "team": {
    "title": "Who builds your website.",
    "role": "Founder of Sin Digital",
    "bio": "I am Cem Sin. I plan, design and code the websites of Sin Digital myself, without a site builder. So you write directly to the person who builds your site."
  },
  "clients": {
    "label": "Clients"
  },
  "showcase": {
    "title": "Before and after, on a real project.",
    "intro": "The old and the new website of Street Food Compassion. Drag the handle and switch the section.",
    "project": "Street Food Compassion",
    "tabsLabel": "Choose a section",
    "homeTab": "Home page",
    "caseLink": "Read the case study",
    "allLink": "See all projects"
  },
  "projects": {
    "title": "What we build and what it costs.",
    "intro": "Four kinds of websites, each with a starting price and a time frame. Choose what fits and put your project together in the configurator.",
    "types": {
      "label": "Built in about {weeks}",
      "from": "From",
      "priceNote": "One-time, incl. setup",
      "configure": "Configure {name}"
    },
    "partner": {
      "label": "Care",
      "positioning": "For businesses that want long-term support from Sin Digital. We handle hosting, updates and ongoing changes, you focus on your business.",
      "month": "month",
      "priceNote": "Ongoing care by Sin Digital"
    },
    "process": {
      "label": "How We Work at Sin Digital",
      "steps": [
        {
          "name": "First call",
          "desc": "We get to know your business, your target clients, your services and what matters to you. No tech talk, just an honest conversation."
        },
        {
          "name": "Offer",
          "desc": "You receive a written offer with scope, price and timeline. We only start once everything works for you."
        },
        {
          "name": "Concept",
          "desc": "We develop the structure, design and content together with you. You see how your website will look early on, and give feedback before development begins."
        },
        {
          "name": "Development",
          "desc": "We build your website cleanly and reliably. You stay informed throughout, without having to worry about technical details."
        },
        {
          "name": "Launch",
          "desc": "We test everything on smartphone, tablet and desktop, set up domain and hosting and take your website live. Then we walk you through everything that matters."
        },
        {
          "name": "Care",
          "desc": "After launch, we don't disappear. Hosting, updates, backups and small changes can be handled by us on an ongoing basis.",
          "link": "See the maintenance plans"
        }
      ]
    },
    "request": "Request {name}",
    "cta": {
      "title": "Rather talk first?",
      "text": "In a short call with no obligation we clarify what you need and whether we are the right fit for it.",
      "button": "Arrange a call"
    }
  },
  "faq": {
    "title": "Frequently asked questions",
    "intro": "What people ask most often before a project.",
    "items": [
      {
        "id": 1,
        "question": "What services does Sin Digital offer?",
        "answer": "Sin Digital takes care of everything from the initial design through development all the way to launch. And if you'd like, we can host your website too. In short: we show you the vision, we build it, we bring it online."
      },
      {
        "id": 2,
        "question": "How long does a project with Sin Digital take?",
        "answer": `Generally, Sin Digital gets started within 2 weeks. A landing page then takes about ${weeksRange('landingpage', 'to')} weeks, a one-pager ${weeksRange('onepager', 'to')} weeks and a business website ${weeksRange('business', 'to')} weeks; extra features add to that. The deadline in the offer is binding.`
      },
      {
        "id": 6,
        "question": "Does Sin Digital also offer SEO for businesses in Zürich?",
        "answer": "Yes, every Sin Digital website is search engine optimised from the ground up. This includes technical SEO, fast loading times, mobile optimisation and structured data. Keyword research, local optimisation and Google Business are part of the SEO starter, which you can add in the configurator."
      },
      {
        "id": 7,
        "question": "Can I receive online enquiries and bookings through my website?",
        "answer": "Absolutely. Extended contact forms and, on request, a booking system with automatic email confirmations are available for every site type. Your clients can reach you 24/7, without a single phone call."
      },
      {
        "id": 8,
        "question": "Is the website also optimised for smartphones?",
        "answer": "Of course. All Sin Digital websites are developed Mobile-First. That means: your website looks perfect on smartphones, tablets and desktops, and loads lightning fast. Google favours mobile-optimised websites in rankings, a crucial advantage for your business."
      },
      {
        "id": 9,
        "question": "Why should I choose a digital agency from Zürich?",
        "answer": "A digital agency in Zürich like Sin Digital knows the local market, understands Swiss businesses and can conduct personal consultations on-site. We combine local market understanding with international expertise in web design, SEO and web development, so your business gets found better, both online and locally."
      }
    ]
  },
  "reviews": {
    "title": "What clients write on Google.",
    "intro": "Reviews from clients on Google.",
    "items": [
      {
        "text": "Sin Digital really helped me improve my online presence. I saw astonishing results within a week. Mr. Sin was extremely polite from start to finish and always available.",
        "author": "Leonard Mathier"
      },
      {
        "text": "Excellent service!!",
        "author": "Vasco Simic"
      },
      {
        "text": "Great service and a new era for Coiffeur Zurich since he built the website. I have not seen the salon this full in a long time.",
        "author": "Kaan Cebeci"
      },
      {
        "text": "Best service!!!!",
        "author": "Louie"
      }
    ],
    "googleButton": "Read more on Google"
  },
  "contact": {
    "title": "Tell us about your project.",
    "subtitle": "Write briefly what you need. We usually reply within 24 hours and prepare a non-binding offer.",
    "locationLabel": "Sin Digital, Location Zürich",
    "phoneLabel": "Phone",
    "emailLabel": "Email",
    "followLabel": "Follow Sin Digital"
  }
}

export const konfigurator = {
  "meta": {
    "title": "Project Configurator: What Does Your Website Cost? | Sin Digital",
    "description": "Choose site type, scope, features, maintenance and preferred start, see price and time frame and get a free fixed-price offer within 24 hours. No obligation, no sign-up.",
    "ogTitle": "What does your website cost? Project configurator | Sin Digital"
  },
  "breadcrumb": "Configurator",
  "label": "Project configurator",
  "title1": "WHAT DOES",
  "title2": "YOUR SITE COST?",
  "intro": "Five decisions, one fixed-price offer. Pick site type, scope, features, maintenance and preferred start, and price and time frame add up right away. At the end, your configuration goes to us as an enquiry, and you get your fixed-price offer within 24 hours.",
  "stepWord": "Step",
  "ofWord": "of",
  "steps": {
    "type": {
      "title": "Site type",
      "question": "What are we building?"
    },
    "scope": {
      "title": "Scope",
      "question": "How many pages do you need?",
      "singleHint": "More than one page? Then the {business} is the right fit."
    },
    "features": {
      "title": "Features",
      "question": "What should the site be able to do?",
      "hint": "Pick as many as you like, all optional."
    },
    "care": {
      "title": "Maintenance",
      "question": "Who looks after it afterwards?",
      "hint": "Optional and monthly. The amount is not added to the project price."
    },
    "timing": {
      "title": "Start",
      "question": "When do you want to start?",
      "hint": "Short-notice starts are settled in the offer."
    },
    "request": {
      "title": "Enquiry",
      "question": "Almost there."
    }
  },
  "siteTypes": {
    "landingpage": {
      "name": "Landing page",
      "desc": "One page with one goal: a campaign, a promotion or an offer, built for enquiries."
    },
    "onepager": {
      "name": "One-pager",
      "desc": "Your business on a single scrolling page: services, team, contact."
    },
    "business": {
      "name": "Business website",
      "desc": "Several subpages for services, references and team, with room to grow."
    },
    "custom": {
      "name": "Custom / platform",
      "desc": "Web app, portal or booking platform with its own logic."
    }
  },
  "pageTiers": {
    "single": {
      "name": "1 page"
    },
    "upTo5": {
      "name": "Up to 5 pages"
    },
    "upTo10": {
      "name": "6 to 10 pages"
    },
    "upTo20": {
      "name": "11 to 20 pages"
    },
    "over20": {
      "name": "More than 20 pages"
    }
  },
  "features": {
    "multilingual": {
      "name": "Multilingual",
      "desc": "Per additional language, with its own URLs and clean for Google."
    },
    "shop": {
      "name": "Shop",
      "desc": "Products, cart and checkout, right on the site."
    },
    "booking": {
      "name": "Online booking",
      "desc": "Appointments or reservations around the clock, no phone call needed."
    },
    "cms": {
      "name": "Content management (CMS)",
      "desc": "Edit texts and images yourself, no developer needed."
    },
    "seo": {
      "name": "SEO starter",
      "desc": "Keyword research, local optimisation and Google Business."
    },
    "branding": {
      "name": "Logo / branding",
      "desc": "Logo, colours and type that fit the new site."
    }
  },
  "languages": {
    "label": "Additional languages",
    "hint": "Besides the main language. Price and time apply per language.",
    "one": "additional language",
    "many": "additional languages"
  },
  "timings": {
    "asap": {
      "name": "As soon as possible",
      "desc": "Start in the next few weeks. Whether that works, we settle in the offer."
    },
    "soon": {
      "name": "Within the next 1 to 3 months",
      "desc": "The usual way: get to know each other, concept, start."
    },
    "flexible": {
      "name": "Flexible",
      "desc": "No fixed date, we plan it together."
    },
    "date": {
      "name": "Individual date",
      "desc": "You name a date, we plan towards it."
    }
  },
  "start": {
    "label": "Preferred date",
    "hint": "Today at the earliest, as a guide value for planning."
  },
  "dateLocale": "en-GB",
  "summary": {
    "title": "Summary",
    "from": "from",
    "fromStart": "From",
    "offer": "You get your fixed-price offer within 24 hours.",
    "firstCall": "We get in touch within 24 hours to arrange a first call. You get the fixed price after the call.",
    "duration": "About",
    "week": "week",
    "weeks": "weeks",
    "weeksOnRequest": "Time frame after a call",
    "onRequest": "after a call",
    "included": "included",
    "perLanguage": "per language",
    "selection": "Your selection",
    "notes": [
      "Prices are “from” prices. You get the fixed price with the offer.",
      "One-time prices including setup. Domain and other third-party costs are listed separately in the offer.",
      "Hosting and maintenance are optional, from CHF {carePrice} per month."
    ]
  },
  "care": {
    "none": {
      "name": "No maintenance",
      "desc": "Hosting, updates and backups are up to you."
    },
    "perMonth": "per month"
  },
  "guide": {
    "open": "I don't know what I need",
    "title": "Three questions, one suggestion",
    "questions": {
      "goal": {
        "question": "What should the website do above all?",
        "options": {
          "offer": "Promote a single offer, for example a campaign, a course or an event",
          "company": "Show who we are and what we do",
          "tool": "Let customers log in or get something done online (portal, web app)"
        }
      },
      "amount": {
        "question": "How much is there to show?",
        "options": {
          "one": "It fits on one page",
          "several": "Several topics that each need their own page"
        }
      },
      "growth": {
        "question": "Will more be added later?",
        "options": {
          "no": "No, it stays about the same",
          "yes": "Yes, we want to expand"
        }
      }
    },
    "submit": "Show suggestion",
    "cancel": "Choose myself",
    "missing": "Please answer all three questions.",
    "result": "Our suggestion: {name}. You can pick something else at any time."
  },
  "plan": {
    "label": "Schedule",
    "start": "Start",
    "draft": "Draft",
    "acceptance": "Acceptance",
    "online": "online"
  },
  "receipt": {
    "total": "Project price",
    "once": "one-time",
    "print": "Save as PDF",
    "copy": "Copy link",
    "copied": "Link copied",
    "copyFailed": "Copying did not work. Here is the link:"
  },
  "sent": {
    "title": "What happens next",
    "thanks": "Thank you! Your message has been sent.",
    "steps": {
      "reply": {
        "name": "Reply within 24 hours",
        "desc": "We look at your selection and get back to you."
      },
      "call": {
        "name": "First call",
        "desc": "We work out what you need. You get the fixed price after the call."
      },
      "offer": {
        "name": "Fixed-price offer",
        "desc": "In writing, with scope, price and schedule."
      },
      "start": {
        "name": "Start",
        "desc": "We only start once everything is right for you."
      }
    }
  },
  "next": "Next",
  "back": "Back",
  "toRequest": "To the enquiry",
  "request": {
    "title": "Send your configuration as an enquiry",
    "text": "Your selection comes along. Add your name, email and a few words about your project.",
    "submit": "Request a free offer"
  },
  "configuration": {
    "type": "Site type",
    "scope": "Scope",
    "features": "Features",
    "none": "none",
    "timing": "Start",
    "startOpen": "Individual date, still open",
    "care": "Maintenance",
    "price": "Project price",
    "weeks": "Time frame",
    "next": "Next step"
  }
}

export const projekte = {
  "meta": {
    "title": "Projects: Websites and Web Apps from Zurich | Sin Digital",
    "description": "Three projects, three starting points: a club platform with applications and reservations, an enquiry form for a building services company, a first website for a barber shop. With starting point, solution and result.",
    "ogTitle": "Projects by Sin Digital: websites and web apps from Zurich"
  },
  "breadcrumb": "Projects",
  "label": "Projects",
  "title1": "REAL PROJECTS.",
  "title2": "LIVE ONLINE.",
  "intro": "No mockups, no placeholders: real websites for real businesses, live and open for anyone to see. Starting point, solution, result.",
  "all": "All projects",
  "caseStudy": "Case study",
  "firstSite": "First website",
  "visit": "Open live site",
  "readMore": "Read case study",
  "madeWith": "Built with",
  "clientLabel": "Client",
  "yearLabel": "Year",
  "sections": {
    "situation": "Starting point",
    "solution": "Solution",
    "result": "Result"
  },
  "metrics": {
    "title": "At a glance",
    "tests": "Automated tests",
    "languages": "Languages"
  },
  "compare": {
    "title": "Before / after",
    "before": "Before",
    "after": "After",
    "handle": "Move comparison"
  },
  "devices": {
    "title": "View by device",
    "label": "Choose a device",
    "phone": "Phone",
    "tablet": "Tablet",
    "desktop": "Desktop",
    "alt": "{name}, {device} view"
  },
  "tour": {
    "label": "Tour",
    "comparedTitle": "Section by section",
    "comparedIntro": "The same areas, old and new. Drag the handle and compare for yourself.",
    "addedLabel": "New",
    "addedTitle": "Newly added",
    "addedIntro": "These areas did not exist on the old site.",
    "tourTitle": "A look inside the site",
    "tourIntro": "The most important areas of the live site.",
    "newTag": "New"
  },
  "compareBadge": "Before / after",
  "tech": "Tech",
  "next": "Next project",
  "cta": {
    "title": "Your project next?",
    "text": "Configure your website in two minutes or get in touch directly.",
    "configure": "To the configurator",
    "contact": "Get in touch"
  },
  "items": {
    "street-food-compassion": {
      "name": "Street Food Compassion",
      "client": "Verein Street Food Compassion, Baden AG",
      "tagline": "Festivals, a Christmas market and an admin area that ends the manual work.",
      "summary": "Web app for club events: vendor applications, online reservations for the fondue chalet and a protected admin area.",
      "situation": "The club had an almost empty WordPress site under its old name. Nothing about the new Badener Weihnachtszauber, and vendors who wanted to take part applied by email, with follow-up questions, attachments and manual work on both sides.",
      "solution": "A web app instead of a brochure: React and Vite on the front end, Spring Boot on the back end. Two worlds with their own mood, street food festivals and Badener Weihnachtszauber, designed with light as the material: warm embers on one side, a winter night among fir trees on the other. Vendors apply in a multi-step form, separated into food and goods, with photo upload and an electricity demand calculator. Guests reserve the fondue chalet online in time slots. In the protected admin area with roles, the club manages applications and reservations, sends mail templates and exports to Excel and PDF. More than 170 automated tests keep everything reliable.",
      "result": "Applications and reservations come together digitally in one place instead of inboxes and Excel lists. The club sees at a glance who is in, and visitors find both events under one name.",
      "sections": {
        "festivals": {
          "title": "Street Food Festivals",
          "before": "A flyer, a look back and photos stacked on one long page.",
          "after": "A page of its own with the offer for company and club events and a direct way to enquire."
        },
        "verein": {
          "title": "The association",
          "before": "The board as an image, still under the old association name.",
          "after": "Who the association is, what it does and who sits on the board, clearly structured."
        },
        "kontakt": {
          "title": "Contact",
          "before": "A map and three icons, no form.",
          "after": "Contact form with a subject choice, e-mail and phone right next to it."
        },
        "weihnachtszauber": {
          "title": "Badener Weihnachtszauber",
          "note": "A world of its own for the Christmas market with date, place and sign-up for stallholders."
        },
        "bewerbung": {
          "title": "Exhibitor application",
          "note": "Application in six steps, separate for goods and food."
        },
        "chalet": {
          "title": "Fondue chalet",
          "note": "A page of its own for the fondue chalet with online reservation."
        }
      }
    },
    "naveron-amel": {
      "name": "Naveron Amel",
      "client": "Watch brand from Switzerland",
      "tagline": "A first website, before the first collection.",
      "summary": "Bilingual announcement page with sign-up for a new Swiss watch brand that is preparing its first collection.",
      "situation": "Naveron Amel is a new watch brand from Switzerland and is preparing its first collection. There was no website yet. Anyone who heard of the brand found nothing online and had no way to register their interest.",
      "solution": "A deliberately reduced page in German and English: the brand name, one sentence and one field for the e-mail address. Whoever signs up is notified as soon as the collection is unveiled. The sign-up asks for explicit consent and is protected against spam with a hidden field. Built with HTML, CSS and JavaScript, the font is served from the site itself, hosted on Netlify.",
      "result": "The brand is online before the first watch has been unveiled and can collect interested people for the launch from day one.",
      "sections": {
        "englisch": {
          "title": "English version",
          "note": "The same page in English, switched at the top right."
        },
        "danke": {
          "title": "Confirmation",
          "note": "After signing up, a confirmation page of its own follows."
        }
      }
    },
    "rh-haustechnik": {
      "name": "RH Haustechnik",
      "client": "RH Haustechnik GmbH, Urdorf",
      "tagline": "From phone call to complete enquiry.",
      "summary": "New static website for a building services company with a detailed enquiry form and spam protection.",
      "beforeAlt": "Old RH Haustechnik website, March 2025",
      "afterAlt": "New RH Haustechnik website, same section",
      "situation": "The previous website was outdated and had no contact form. Anyone who needed something had to call.",
      "solution": "A completely new, fast static website, mobile-optimised and reduced to the essentials. At its heart is a detailed enquiry form: service, type of property, place, address, preferred date and message, sent via EmailJS and protected against spam with Cloudflare Turnstile. Every enquiry lands directly in the company inbox. Hosted on Hostpoint.",
      "result": "Customers submit their enquiry online in a structured way, with everything the company needs for a quote. RH Haustechnik receives complete enquiries and saves follow-up calls.",
      "sections": {
        "leistungen": {
          "title": "Services",
          "note": "Every service with image and description on a page of its own."
        },
        "referenzen": {
          "title": "References",
          "note": "Completed projects, filterable by category."
        },
        "notfall": {
          "title": "24/7 emergency",
          "note": "The emergency number large and ready to tap."
        },
        "anfrage": {
          "title": "Request a quote",
          "note": "Enquiry form next to phone, e-mail and address."
        }
      }
    },
    "coiffeur-zuerich": {
      "name": "Coiffeur Zürich",
      "client": "Barber shop, Forchstrasse 26, Zurich Seefeld",
      "tagline": "A first website, with appointments online from day one.",
      "summary": "Bilingual website with online booking, price list, gallery and local SEO for a barber shop in Seefeld.",
      "situation": "The barber shop on Forchstrasse in Zurich Seefeld had no website of its own. Anyone looking for the salon found no page showing services, prices and appointments.",
      "solution": "A bilingual website in German and English with online booking, price list, gallery, reviews, location and FAQ. Locally optimised for terms like “Coiffeur Zürich” and “Barber Shop Seefeld”. Built with HTML5, CSS3 and vanilla JavaScript, hosted on Netlify. The contact form is protected against spam with Cloudflare Turnstile and writes enquiries straight into Google Sheets.",
      "result": "The salon can be found online for the first time, also by English-speaking clients, and appointments can be booked directly, around the clock.",
      "sections": {
        "galerie": {
          "title": "Gallery",
          "note": "A look inside the salon."
        },
        "preise": {
          "title": "Prices",
          "note": "All prices openly on the site."
        },
        "termin": {
          "title": "Booking",
          "note": "Request an appointment online with date, time and service."
        }
      }
    }
  }
}

export const websiteCheck = {
  "meta": {
    "title": "Website Check: How Fast and Visible Is Your Website? | Sin Digital",
    "description": "Free website check with Google PageSpeed Insights: performance, SEO, accessibility and best practices of your site as scores, plus three concrete tips. No sign-up.",
    "ogTitle": "Website check: how fast and visible is your website?"
  },
  "breadcrumb": "Website check",
  "label": "Website check",
  "title1": "HOW GOOD IS",
  "title2": "YOUR WEBSITE?",
  "intro": "Enter a URL and Google measures your site on a simulated smartphone. You get four scores and three tips you can understand without a degree in engineering. Free, no sign-up.",
  "form": {
    "label": "Address of your website",
    "placeholder": "www.your-website.ch",
    "submit": "Check website",
    "checking": "Checking …",
    "selfCheck": "Measure this site yourself",
    "invalid": "Please enter a valid address, for example www.your-website.ch."
  },
  "progress": {
    "title": "Google is measuring",
    "seconds": "seconds",
    "phases": [
      "Connecting to PageSpeed Insights",
      "Loading the page on a simulated smartphone",
      "Lighthouse measures performance, SEO and accessibility",
      "Almost done, large pages take longer"
    ],
    "hint": "A measurement usually takes 20 to 40 seconds."
  },
  "result": {
    "title": "Result for",
    "measured": "Google PageSpeed Insights, mobile. Values vary with server and time of day.",
    "scores": {
      "performance": "Performance",
      "accessibility": "Accessibility",
      "bestPractices": "Best practices",
      "seo": "SEO"
    },
    "tipsTitle": "Three tips with the biggest impact",
    "allGood": "Strong site. None of the usual brakes are here; keep it up and measure again after bigger changes.",
    "again": "Check another website",
    "cta": {
      "title": "Want Sin Digital to fix this for you?",
      "text": "We look at the measurement and tell you in a short call what is worth doing and what is not.",
      "button": "Yes, please take a look",
      "secondary": "Or configure a new site"
    }
  },
  "errors": {
    "unreachable": "Google could not load this address. Check the spelling and that the site is publicly reachable.",
    "rateLimit": "Too many checks are running right now. Please try again in a few minutes.",
    "timeout": "The measurement took too long. This happens with very large pages; please try again.",
    "generic": "The measurement failed. Please try again later.",
    "retry": "Try again"
  },
  "tips": {
    "render-blocking-resources": {
      "title": "CSS and scripts block the first paint",
      "text": "Stylesheets and scripts in the head hold the browser back before it shows anything. Inline the critical CSS, load the rest later."
    },
    "uses-responsive-images": {
      "title": "Images are too big for the screen",
      "text": "The site sends desktop-sized images to phones. Proper sizes per device often save more than half the data."
    },
    "modern-image-formats": {
      "title": "Old image formats",
      "text": "JPEG and PNG are much larger than WebP or AVIF at the same quality."
    },
    "unused-javascript": {
      "title": "Lots of JavaScript that is never used",
      "text": "Large script bundles load code this page never runs. Split them and load only what the page needs."
    },
    "unused-css-rules": {
      "title": "CSS with a lot of dead weight",
      "text": "A large part of the stylesheet is not used on this page."
    },
    "uses-text-compression": {
      "title": "Text is delivered uncompressed",
      "text": "HTML, CSS and JavaScript should come gzip- or brotli-compressed from the server; that is a server setting."
    },
    "server-response-time": {
      "title": "The server responds slowly",
      "text": "The first byte takes its time. Hosting, caching or the CMS slow things down before the page even starts."
    },
    "font-display": {
      "title": "Fonts delay the text",
      "text": "Web fonts without font-display keep text invisible until the font has loaded."
    },
    "largest-contentful-paint": {
      "title": "The largest content appears late",
      "text": "The main image or heading takes too long. Preload the image, set its size, remove render blockers."
    },
    "cumulative-layout-shift": {
      "title": "The page jumps while loading",
      "text": "Elements move while images or fonts load. Reserve width and height for images and space for embeds."
    },
    "total-blocking-time": {
      "title": "The page responds with a delay",
      "text": "JavaScript blocks the main thread. Fewer scripts, load later, split up tasks."
    },
    "image-alt": {
      "title": "Images without alternative text",
      "text": "Screen readers and Google do not know what is in the images. Every meaningful image needs an alt attribute."
    },
    "color-contrast": {
      "title": "Not enough contrast",
      "text": "Text is hard to read on its background. At least 4.5:1 for body text."
    },
    "document-title": {
      "title": "Page title missing",
      "text": "The title is the most important thing in search results. Every page needs its own meaningful title."
    },
    "meta-description": {
      "title": "Description for Google missing",
      "text": "Without a meta description Google picks a snippet itself. A good description raises the click rate."
    },
    "link-text": {
      "title": "Links that say nothing",
      "text": "“Click here” tells Google and screen readers nothing. Link texts should describe the target."
    },
    "is-crawlable": {
      "title": "The page locks Google out",
      "text": "A noindex or the robots.txt prevents the page from appearing in search results."
    },
    "viewport": {
      "title": "Not set up for smartphones",
      "text": "Without a viewport setting the phone shows the desktop view, tiny."
    },
    "errors-in-console": {
      "title": "Errors in the browser",
      "text": "The page throws JavaScript errors. Often harmless, sometimes the reason for broken features."
    },
    "is-on-https": {
      "title": "No HTTPS",
      "text": "Without encryption the browser warns and Google ranks the site lower."
    },
    "target-size": {
      "title": "Buttons too small",
      "text": "Links and buttons are hard to hit on a phone. At least 24 × 24 pixels with spacing."
    },
    "heading-order": {
      "title": "Headings in the wrong order",
      "text": "Skipped heading levels confuse screen readers and search engines."
    }
  },
  "about": {
    "title": "What the website check tests",
    "items": [
      {
        "title": "Performance",
        "text": "How quickly your page becomes visible and usable on a phone with an average connection."
      },
      {
        "title": "SEO",
        "text": "Whether Google can read, understand and classify the page: title, description, links, mobile friendliness."
      },
      {
        "title": "Accessibility",
        "text": "Whether people with a screen reader, keyboard or weak eyesight can use the page."
      },
      {
        "title": "Best practices",
        "text": "Security, current technology, no errors in the browser."
      }
    ],
    "note": "The measurement runs at Google (PageSpeed Insights). Sin Digital stores neither your address nor the result."
  }
}

export const wartung = {
  "meta": {
    "title": "Maintenance & Hosting: Care from CHF 39 per Month | Sin Digital",
    "description": "Three care plans for your website: hosting, security updates, backups, monitoring, changes and a fixed response time. Clearly defined, from CHF 39 per month.",
    "ogTitle": "Maintenance & hosting: care from CHF 39 per month"
  },
  "breadcrumb": "Maintenance",
  "label": "Maintenance & hosting",
  "title1": "BUILT",
  "title2": "AND LOOKED AFTER.",
  "intro": "A website is not a project that ends. Updates, backups, monitoring and small changes: three plans, clearly defined. You choose how much care you want.",
  "billing": {
    "label": "Billing",
    "monthly": "Monthly",
    "yearly": "Yearly",
    "perMonth": "per month",
    "perYear": "per year",
    "save": "{months} months free",
    "equals": "equals CHF {price} per month"
  },
  "featured": "Most popular",
  "choose": "Request plan",
  "includesAll": "Everything in {plan}, plus",
  "plans": {
    "basis": {
      "tagline": "The basics: your website stays online, up to date and backed up."
    },
    "business": {
      "tagline": "For businesses whose website brings in enquiries and must not stand still."
    },
    "premium": {
      "tagline": "For everyone who changes things regularly and expects a quick response."
    }
  },
  "rows": {
    "hosting": "Hosting",
    "updates": "Updates",
    "backups": "Backups",
    "monitoring": "Monitoring",
    "changeMinutes": "Changes per month",
    "response": "Response time"
  },
  "values": {
    "hosting": {
      "true": "included"
    },
    "updates": {
      "security": "security updates"
    },
    "backups": {
      "weekly": "weekly",
      "daily": "daily"
    },
    "monitoring": {
      "none": "–",
      "performance": "performance monitoring",
      "advanced": "advanced monitoring"
    },
    "changeMinutes": {
      "15": "up to 15 minutes",
      "30": "up to 30 minutes",
      "60": "up to 1 hour"
    },
    "response": {
      "threeDays": "max. 3 working days",
      "twoDays": "max. 2 working days",
      "oneDay": "max. 1 working day, priority"
    }
  },
  "compareTitle": "The plans side by side",
  "note": {
    "before": "All prices in CHF. Hosting and maintenance are optional: once paid in full, your website is yours. Care complements an existing website; configure a new website in the ",
    "link": "configurator",
    "after": "."
  },
  "faqTitle": "Questions about care",
  "faq": [
    {
      "q": "What does the care include?",
      "a": "Depending on the plan: hosting, security updates, regular backups, monitoring and an allowance for small changes such as new texts, images or opening hours. Plus a fixed response time when something does not work."
    },
    {
      "q": "How long does the contract run, and how can I cancel?",
      "a": "The minimum term is 6 months from acceptance of your website (usually the launch). After that, you can cancel in writing with 30 days' notice to the end of a month. With yearly payment, the contract runs until the end of the paid year."
    },
    {
      "q": "Can I change the plan later?",
      "a": "Yes. You can move to a larger plan at any time, effective the next month. You can move to a smaller plan after the minimum term, or at the end of the paid year with yearly payment. There is no switching fee."
    },
    {
      "q": "What if my change requests exceed the included time?",
      "a": "We tell you beforehand. Larger changes get a separate quote. Additional work is billed at CHF 120 per hour, but only after your yes."
    },
    {
      "q": "Do I need a plan if Sin Digital built my website?",
      "a": "No. Once paid in full, the website is yours. Without a plan, hosting, updates and backups are with you or your provider."
    },
    {
      "q": "Does Sin Digital also look after websites someone else built?",
      "a": "Usually yes. We take a short look at the technology and tell you whether and in which plan care makes sense."
    },
    {
      "q": "How fast does Sin Digital react when the website is down?",
      "a": "Within the response time of your plan: at the latest after 3 working days on Basis, after 2 working days on Business and after 1 working day, with priority, on Premium. Response time means: we get back to you and start the analysis. Working days are Monday to Friday, excluding public holidays in the canton of Zurich."
    },
    {
      "q": "Where is the site hosted, and who owns the data?",
      "a": "With established providers such as Hostpoint or Netlify, matching the project. Domain, content and data belong to you. If you cancel, you receive your website files and content free of charge."
    },
    {
      "q": "How is it billed?",
      "a": "Monthly or yearly by invoice, paid by bank transfer or TWINT. With yearly billing you pay 10 instead of 12 months."
    }
  ]
}

// Texts of the articles themselves: src/data/articles.js.
export const ratgeber = {
  "metaTitle": "Guides: planning a website, costs, site builders | Sin Digital",
  "breadcrumb": "Guides",
  "title": "Guides",
  "lead": "What to know before you commission a website or build one yourself. With our own prices, calculated rather than guessed.",
  "contact": "Get in touch"
}

export const links = {
  "title": "Links | Sin Digital",
  "description": "Projects, configurator, website check and contact of Sin Digital at a glance.",
  "heading": "Websites for small businesses, non-profits and new brands.",
  "otherLanguage": "Deutsch",
  "items": {
    "projects": { "name": "Projects", "desc": "Websites we have built" },
    "configurator": { "name": "Configurator", "desc": "Calculate price and duration of your website" },
    "websiteCheck": { "name": "Website check", "desc": "Measure your website for free" },
    "contact": { "name": "Contact", "desc": "Request a project" }
  }
}
