/* ==========================================================================
   CORAL LIVING — BILINGUAL I18N (EN default + PT-PT) & HEADER LAYOUT SWITCHER
   ========================================================================== */

(() => {
  'use strict';

  const TRANSLATIONS = {
    en: {
      'meta.homeTitle': 'Coral Living | International Consultancy',
      'meta.homeDesc':
        'We connect individuals and businesses with the right opportunities, trusted partners, and tailored solutions — in Portugal and beyond.',

      'nav.home': 'Home',
      'nav.about': 'About Us',
      'nav.services': 'Our Services',
      'nav.collection': 'Coral Collection',
      'nav.business': 'Business Connections',
      'nav.top': 'Top ↑',

      'cta.getInTouch': 'Get in touch!',

      'hero.eyebrow': 'International Consultancy',
      'hero.title':
        '<span class="line-mask"><span class="line-mask__inner is-visible" data-hero-line>Connecting People,</span></span><span class="line-mask"><span class="line-mask__inner is-visible" data-hero-line>Places &amp; <em>Opportunities.</em></span></span>',
      'hero.subtitle':
        'We connect individuals and businesses with the right opportunities, trusted partners, and tailored solutions — in Portugal and beyond.',

      'about.eyebrow': 'ABOUT US',
      'about.statement':
        'More Than Connections. <em>Real Solutions.</em><br />Every opportunity starts with understanding what matters.',
      'about.caption2': 'TAILORED JOURNEY',
      'about.note':
        'At Coral Living, we combine strategic insight, trusted partnerships, and personalized guidance to connect people and businesses with the right solutions.<br />From finding a home to sourcing international business opportunities, we make the right connections happen.',
      'about.stat1': 'Tailored approach',
      'about.stat2': 'Close guidance',

      'services.eyebrow': 'OUR SERVICES',
      'services.heading': 'Everything from the first conversation to actually feeling at home.',
      'services.intro':
        'From preparing your move to choosing a home, from your first steps in Portugal to the connections that help you feel part of the community.',
      'services.cta': 'Explore our services <span>→</span>',

      'servicesPage.eyebrow': 'CORAL SERVICES',
      'servicesPage.heroTitle': 'The right support,<br />at <em>every stage.</em>',

      'arrival.eyebrow': 'ARRIVAL',
      'arrival.heading': 'From deciding to move to feeling at home',
      'arrival.colService': 'Service',
      'arrival.colIncludes': 'What it includes',
      'arrival.s1.title': 'Discovery & Arrival Strategy',
      'arrival.s1.desc':
        'Deep dive into the client: motivations, lifestyle, family situation, priorities, budget, timeline and reasons for moving. Creation of a clear brief that guides the property search and the entire arrival process.',
      'arrival.s2.title': 'Property Search & Acquisition',
      'arrival.s2.desc':
        "Curated search based on the client's brief, including on & off-market opportunities, shortlist, viewings, property assessment, negotiation and coordination of the acquisition process through to closing.",
      'arrival.s3.title': 'Property Transformation & Renovation',
      'arrival.s3.desc':
        "Support in transforming the property after acquisition. Understanding the client's vision and needs; sourcing trusted architects, designers, contractors and suppliers; requesting and comparing quotations; coordinating decisions, budgets, timelines and works; and representing the client locally when required.",
      'arrival.s4.title': 'Investment Advisory',
      'arrival.s4.desc':
        'For clients buying primarily as an investment. Market and area analysis, investment strategy, property assessment, potential returns, opportunity selection and support in making an informed acquisition.',
      'arrival.s5.title': 'Relocation & Logistics',
      'arrival.s5.desc':
        "Coordination of the practical side of the move through CORAL's trusted network: visas, NIF, banking, insurance, moving, utilities and other relocation needs. CORAL remains the client's point of coordination while specialist partners execute their respective areas.",

      'belonging.eyebrow': 'QUICK SERVICES · BELONGING',
      'belonging.heading': 'From living here to building a life here.',
      'belonging.peopleLabel': 'PEOPLE',
      'belonging.supportLabel': 'SUPPORT',
      'belonging.colFit': 'Best-fit structure',
      'belonging.p1.title': 'Integration & Community',
      'belonging.p1.desc':
        "Curated introductions to people, communities, clubs, activities and environments aligned with the client's interests and lifestyle.",
      'belonging.p1.fit': '3 / 6 / 12-month package',
      'belonging.p2.title': 'CORAL Community',
      'belonging.p2.desc':
        'Access to selected CORAL gatherings, introductions, collaborations and community experiences.',
      'belonging.p2.fit': 'Included in selected packages / membership later',
      'belonging.p3.title': 'Personal Introductions',
      'belonging.p3.desc':
        "Specific introductions based on the client's profile, interests or current needs. Not contact lists — curated connections.",
      'belonging.p3.fit': 'Included within Belonging packages',
      'belonging.s1.title': 'Trusted Network & Local Support',
      'belonging.s1.desc':
        "Access to CORAL's network of trusted professionals and services across home, legal, finance, family, health, lifestyle and everyday needs.",
      'belonging.s1.fit': 'Included in Belonging package / coordination fee for complex requests',
      'belonging.s2.title': 'Home & Lifestyle Coordination',
      'belonging.s2.desc':
        'Finding and coordinating professionals or services required by the client after the move.',
      'belonging.s2.fit': 'Flat coordination fee / project fee',
      'belonging.s3.title': 'Ongoing Local Support',
      'belonging.s3.desc':
        'A continued point of contact for clients who want someone local to turn to as new needs arise.',
      'belonging.s3.fit': 'Monthly retainer / 6–12 month package',

      'network.eyebrow': 'THE CORAL NETWORK',
      'network.title': 'Access to the network is part of the CORAL experience.',
      'network.p1':
        "We don't charge clients for an introduction. When we know someone who can help, we make the connection.",
      'network.p2':
        "A separate fee only applies when the client's request requires CORAL to move beyond the introduction and actively research, source, compare, negotiate, coordinate or manage on their behalf.",
      'network.closing':
        'The connection is part of the relationship.<br />The work around it is the service.',

      'collectionPage.heroTitle': 'Coral <em>Collection.</em>',
      'collectionPage.privateBtn': 'Request private selection',
      'collectionPage.criteriaEyebrow': 'CURATION CRITERIA',
      'collectionPage.criteriaTitle':
        'Architecture, location, history, or the way of living they offer. Every choice has a reason. And every home deserves to find the <em>right person.</em>',
      'collectionPage.filterAll': 'All',
      'collectionPage.filterInvest': 'Investment',
      'collectionPage.filterOffMarket': 'Off Market',
      'collectionPage.tagCurated': 'OPEN LISTING',
      'collectionPage.tagHeritage': 'HERITAGE & GARDEN',
      'collectionPage.tagRehab': 'RENOVATED',
      'collectionPage.tagSea': 'SEA VIEW',
      'collectionPage.viewProperty': 'View property',
      'collectionPage.requestDossier': 'Request Dossier',
      'collectionPage.p1.desc':
        'Natural stone architecture overlooking the water, with wind-sheltered terraces and walking access to Cascais historic centre.',
      'collectionPage.p2.desc':
        'Classic manor house surrounded by century-old trees, where complete privacy meets proximity to international schools.',
      'collectionPage.p3.desc':
        'Noble-floor residence with generous ceilings, original stonework, and east-to-west natural light overlooking a quiet square.',
      'collectionPage.p4.desc':
        'Contemporary residence minutes from the beach, designed for those who value light, quiet, and year-round outdoor living.',
      'collectionPage.off1.title': 'Private Estate · Cascais',
      'collectionPage.off1.desc':
        'Discreet architectural villa on a secluded plot near golf and coastline. Full details shared exclusively upon request.',
      'collectionPage.off2.title': 'Private Townhouse · Lisboa',
      'collectionPage.off2.desc':
        'Rare private townhouse with walled garden and strong long-term investment profile. Dossier available upon qualification.',

      'bc.metaTitle': 'Business Connections | Coral Living',
      'bc.eyebrow': 'CORAL BUSINESS CONNECTIONS',
      'bc.heroTitle': 'Connecting Businesses.<br /><em>Creating Opportunities.</em>',
      'bc.heroSubtitle':
        'We connect buyers, sellers, investors, and businesses across industries and international markets.',
      'bc.whatEyebrow': 'WHAT WE CONNECT',
      'bc.statement': 'The right connection <em>changes everything.</em>',
      'bc.introBody':
        "Whether you're looking to acquire a business, find a supplier, explore investment opportunities, or establish strategic partnerships, Coral connects you with the right people and opportunities.",
      'bc.p1.title': 'Business Acquisitions',
      'bc.p1.desc': 'Connecting potential buyers with business owners and acquisition opportunities.',
      'bc.p2.title': 'Global Sourcing',
      'bc.p2.desc': 'Connecting businesses with suppliers, manufacturers, and sourcing opportunities.',
      'bc.p3.title': 'Investment Opportunities',
      'bc.p3.desc': 'Facilitating connections around investment and asset acquisition opportunities.',
      'bc.p4.title': 'Strategic Partnerships',
      'bc.p4.desc': 'Bringing together businesses and professionals with complementary goals.',
      'bc.connectEyebrow': "LET'S CONNECT",
      'bc.connectTitle': 'Looking for an opportunity? Or bringing one to the table?',
      'bc.connectSub': "Tell us what you're looking for. We'll explore the right connections.",
      'bc.switcherTitle': 'How can we connect you?',
      'bc.optSeeking': "I'm looking for an opportunity / supplier",
      'bc.optOffering': 'I have an opportunity / business to offer',
      'bc.formA.title': "Let's Find the Right Connection.",
      'bc.formA.sub':
        "Tell us what you're looking for. We'll explore the right opportunities, partners, and connections for your business.",
      'bc.field.fullName': 'Full Name *',
      'bc.field.company': 'Company / Organization',
      'bc.field.email': 'Email Address *',
      'bc.field.country': 'Country *',
      'bc.formA.lookingFor': 'What are you looking for? *',
      'bc.formA.budget': 'Estimated Budget / Transaction Value',
      'bc.formA.timeline': 'Expected Timeline',
      'bc.formA.details': 'Tell Us More About Your Requirements *',
      'bc.formA.consent':
        'I agree to the processing of my personal data for the purpose of responding to my inquiry, in accordance with the Privacy Policy.',
      'bc.formA.submit': 'Submit Inquiry',
      'bc.confirmA.title': 'Thank You for Reaching Out.',
      'bc.confirmA.p1': 'Your inquiry has been received.',
      'bc.confirmA.p2':
        'Our team will review your requirements and get back to you to explore potential opportunities and connections.',
      'bc.formB.title': 'Present Your Opportunity.',
      'bc.formB.sub':
        "Have a business, asset, product, or service to offer? Share your opportunity with us and let's explore the right connections.",
      'bc.formB.role': 'Your Relationship to the Opportunity *',
      'bc.formB.detailsHeading': 'Opportunity Details',
      'bc.formB.offeringType': 'What Are You Offering? *',
      'bc.formB.sector': 'Industry / Sector *',
      'bc.formB.price': 'Asking Price / Estimated Transaction Value',
      'bc.formB.describe': 'Describe Your Opportunity *',
      'bc.formB.consent':
        'I agree to the processing of my personal data for the purpose of reviewing and responding to my submission, in accordance with the Privacy Policy.',
      'bc.formB.submit': 'Submit Opportunity',
      'bc.confirmB.title': 'Thank You for Sharing Your Opportunity.',
      'bc.confirmB.p1': 'Your submission has been received.',
      'bc.confirmB.p2':
        'Our team will review the information provided and contact you if we identify a potential fit within our network.',
      'bc.disclaimer':
        '"All opportunities are subject to preliminary review. Submission does not guarantee representation, introduction, or transaction. Confidential information should only be shared following an appropriate agreement."',

      'servicesPage.eyebrow': 'CORAL SERVICES',
      'servicesPage.heroTitle': 'The right support,<br />at <em>every stage.</em>',

      'arrival.eyebrow': 'ARRIVAL',
      'arrival.heading': 'From deciding to move to feeling at home',
      'arrival.colService': 'Service',
      'arrival.colIncludes': 'What it includes',
      'arrival.s1.title': 'Discovery & Arrival Strategy',
      'arrival.s1.desc':
        'Deep dive into the client: motivations, lifestyle, family situation, priorities, budget, timeline and reasons for moving. Creation of a clear brief that guides the property search and the entire arrival process.',
      'arrival.s2.title': 'Property Search & Acquisition',
      'arrival.s2.desc':
        "Curated search based on the client's brief, including on & off-market opportunities, shortlist, viewings, property assessment, negotiation and coordination of the acquisition process through to closing.",
      'arrival.s3.title': 'Property Transformation & Renovation',
      'arrival.s3.desc':
        "Support in transforming the property after acquisition. Understanding the client's vision and needs; sourcing trusted architects, designers, contractors and suppliers; requesting and comparing quotations; coordinating decisions, budgets, timelines and works; and representing the client locally when required.",
      'arrival.s4.title': 'Investment Advisory',
      'arrival.s4.desc':
        'For clients buying primarily as an investment. Market and area analysis, investment strategy, property assessment, potential returns, opportunity selection and support in making an informed acquisition.',
      'arrival.s5.title': 'Relocation & Logistics',
      'arrival.s5.desc':
        "Coordination of the practical side of the move through CORAL's trusted network: visas, NIF, banking, insurance, moving, utilities and other relocation needs. CORAL remains the client's point of coordination while specialist partners execute their respective areas.",

      'belonging.eyebrow': 'QUICK SERVICES · BELONGING',
      'belonging.heading': 'From living here to building a life here.',
      'belonging.peopleLabel': 'PEOPLE',
      'belonging.supportLabel': 'SUPPORT',
      'belonging.colFit': 'Best-fit structure',
      'belonging.p1.title': 'Integration & Community',
      'belonging.p1.desc':
        "Curated introductions to people, communities, clubs, activities and environments aligned with the client's interests and lifestyle.",
      'belonging.p1.fit': '3 / 6 / 12-month package',
      'belonging.p2.title': 'CORAL Community',
      'belonging.p2.desc':
        'Access to selected CORAL gatherings, introductions, collaborations and community experiences.',
      'belonging.p2.fit': 'Included in selected packages / membership later',
      'belonging.p3.title': 'Personal Introductions',
      'belonging.p3.desc':
        "Specific introductions based on the client's profile, interests or current needs. Not contact lists — curated connections.",
      'belonging.p3.fit': 'Included within Belonging packages',
      'belonging.s1.title': 'Trusted Network & Local Support',
      'belonging.s1.desc':
        "Access to CORAL's network of trusted professionals and services across home, legal, finance, family, health, lifestyle and everyday needs.",
      'belonging.s1.fit': 'Included in Belonging package / coordination fee for complex requests',
      'belonging.s2.title': 'Home & Lifestyle Coordination',
      'belonging.s2.desc':
        'Finding and coordinating professionals or services required by the client after the move.',
      'belonging.s2.fit': 'Flat coordination fee / project fee',
      'belonging.s3.title': 'Ongoing Local Support',
      'belonging.s3.desc':
        'A continued point of contact for clients who want someone local to turn to as new needs arise.',
      'belonging.s3.fit': 'Monthly retainer / 6–12 month package',

      'network.eyebrow': 'THE CORAL NETWORK',
      'network.title': 'Access to the network is part of the CORAL experience.',
      'network.p1':
        "We don't charge clients for an introduction. When we know someone who can help, we make the connection.",
      'network.p2':
        "A separate fee only applies when the client's request requires CORAL to move beyond the introduction and actively research, source, compare, negotiate, coordinate or manage on their behalf.",
      'network.closing':
        'The connection is part of the relationship.<br />The work around it is the service.',

      'collectionPage.heroTitle': 'Coral <em>Collection.</em>',
      'collectionPage.privateBtn': 'Request private selection',
      'collectionPage.criteriaEyebrow': 'CURATION CRITERIA',
      'collectionPage.criteriaTitle':
        'Architecture, location, history, or the way of living they offer. Every choice has a reason. And every home deserves to find the <em>right person.</em>',
      'collectionPage.filterAll': 'All',
      'collectionPage.filterInvest': 'Investment',
      'collectionPage.filterOffMarket': 'Off Market',
      'collectionPage.tagCurated': 'OPEN LISTING',
      'collectionPage.tagHeritage': 'HERITAGE & GARDEN',
      'collectionPage.tagRehab': 'RENOVATED',
      'collectionPage.tagSea': 'SEA VIEW',
      'collectionPage.viewProperty': 'View property',
      'collectionPage.requestDossier': 'Request Dossier',
      'collectionPage.p1.desc':
        'Natural stone architecture overlooking the water, with wind-sheltered terraces and walking access to Cascais historic centre.',
      'collectionPage.p2.desc':
        'Classic manor house surrounded by century-old trees, where complete privacy meets proximity to international schools.',
      'collectionPage.p3.desc':
        'Noble-floor residence with generous ceilings, original stonework, and east-to-west natural light overlooking a quiet square.',
      'collectionPage.p4.desc':
        'Contemporary residence minutes from the beach, designed for those who value light, quiet, and year-round outdoor living.',
      'collectionPage.off1.title': 'Private Estate · Cascais',
      'collectionPage.off1.desc':
        'Discreet architectural villa on a secluded plot near golf and coastline. Full details shared exclusively upon request.',
      'collectionPage.off2.title': 'Private Townhouse · Lisboa',
      'collectionPage.off2.desc':
        'Rare private townhouse with walled garden and strong long-term investment profile. Dossier available upon qualification.',

      'bc.metaTitle': 'Business Connections | Coral Living',
      'bc.eyebrow': 'CORAL BUSINESS CONNECTIONS',
      'bc.heroTitle': 'Connecting Businesses.<br /><em>Creating Opportunities.</em>',
      'bc.heroSubtitle':
        'We connect buyers, sellers, investors, and businesses across industries and international markets.',
      'bc.whatEyebrow': 'WHAT WE CONNECT',
      'bc.statement': 'The right connection <em>changes everything.</em>',
      'bc.introBody':
        "Whether you're looking to acquire a business, find a supplier, explore investment opportunities, or establish strategic partnerships, Coral connects you with the right people and opportunities.",
      'bc.p1.title': 'Business Acquisitions',
      'bc.p1.desc': 'Connecting potential buyers with business owners and acquisition opportunities.',
      'bc.p2.title': 'Global Sourcing',
      'bc.p2.desc': 'Connecting businesses with suppliers, manufacturers, and sourcing opportunities.',
      'bc.p3.title': 'Investment Opportunities',
      'bc.p3.desc': 'Facilitating connections around investment and asset acquisition opportunities.',
      'bc.p4.title': 'Strategic Partnerships',
      'bc.p4.desc': 'Bringing together businesses and professionals with complementary goals.',
      'bc.connectEyebrow': "LET'S CONNECT",
      'bc.connectTitle': 'Looking for an opportunity? Or bringing one to the table?',
      'bc.connectSub': "Tell us what you're looking for. We'll explore the right connections.",
      'bc.switcherTitle': 'How can we connect you?',
      'bc.optSeeking': "I'm looking for an opportunity / supplier",
      'bc.optOffering': 'I have an opportunity / business to offer',
      'bc.formA.title': "Let's Find the Right Connection.",
      'bc.formA.sub':
        "Tell us what you're looking for. We'll explore the right opportunities, partners, and connections for your business.",
      'bc.field.fullName': 'Full Name *',
      'bc.field.company': 'Company / Organization',
      'bc.field.email': 'Email Address *',
      'bc.field.country': 'Country *',
      'bc.formA.lookingFor': 'What are you looking for? *',
      'bc.formA.budget': 'Estimated Budget / Transaction Value',
      'bc.formA.timeline': 'Expected Timeline',
      'bc.formA.details': 'Tell Us More About Your Requirements *',
      'bc.formA.consent':
        'I agree to the processing of my personal data for the purpose of responding to my inquiry, in accordance with the Privacy Policy.',
      'bc.formA.submit': 'Submit Inquiry',
      'bc.confirmA.title': 'Thank You for Reaching Out.',
      'bc.confirmA.p1': 'Your inquiry has been received.',
      'bc.confirmA.p2':
        'Our team will review your requirements and get back to you to explore potential opportunities and connections.',
      'bc.formB.title': 'Present Your Opportunity.',
      'bc.formB.sub':
        "Have a business, asset, product, or service to offer? Share your opportunity with us and let's explore the right connections.",
      'bc.formB.role': 'Your Relationship to the Opportunity *',
      'bc.formB.detailsHeading': 'Opportunity Details',
      'bc.formB.offeringType': 'What Are You Offering? *',
      'bc.formB.sector': 'Industry / Sector *',
      'bc.formB.price': 'Asking Price / Estimated Transaction Value',
      'bc.formB.describe': 'Describe Your Opportunity *',
      'bc.formB.consent':
        'I agree to the processing of my personal data for the purpose of reviewing and responding to my submission, in accordance with the Privacy Policy.',
      'bc.formB.submit': 'Submit Opportunity',
      'bc.confirmB.title': 'Thank You for Sharing Your Opportunity.',
      'bc.confirmB.p1': 'Your submission has been received.',
      'bc.confirmB.p2':
        'Our team will review the information provided and contact you if we identify a potential fit within our network.',
      'bc.disclaimer':
        '"All opportunities are subject to preliminary review. Submission does not guarantee representation, introduction, or transaction. Confidential information should only be shared following an appropriate agreement."',

      'svc1.title': 'Real Estate Advisory',
      'svc1.desc': 'Property opportunities, acquisitions, and tailored real estate guidance.',
      'svc1.detail':
        'Strategic advisory across buying, selling, renting, and real estate investment with curated off-market and on-market opportunities.',

      'svc2.title': 'Business Connections',
      'svc2.desc': 'Connecting buyers, sellers, suppliers, and businesses across international markets.',
      'svc2.detail':
        'Connecting international investors, founders, suppliers, and trusted local partners to unlock new cross-border opportunities.',

      'svc3.title': 'Relocation & Integration',
      'svc3.desc': 'Making international transitions simpler through trusted partners and personal guidance.',
      'svc3.detail':
        'End-to-end support with arrival logistics, legal and tax partner coordination, schools, and settling smoothly into life in Portugal.',

      'svc4.title': 'Project & Lifestyle',
      'svc4.desc': 'Coordinating trusted professionals, projects, and personalized experiences.',
      'svc4.detail':
        'Tailored coordination of architects, interior designers, project managers, and concierge services built around your lifestyle.',

      'svc5.title': 'Community & Experiences',
      'svc5.desc': 'Creating meaningful connections, experiences, and a sense of belonging.',
      'svc5.detail':
        'Curated introductions, local gatherings, and cultural experiences that turn a new destination into a true home.',

      'collection.eyebrow': 'CORAL COLLECTION',
      'collection.title': 'Coral <em>Collection.</em>',
      'collection.desc':
        'A curated collection of homes and real estate opportunities we know and study in depth. The architecture, the location, the story, or the lifestyle they offer. Every choice has a purpose—and every home deserves to find the right person.',
      'collection.sub':
        'The collection evolves throughout the year with new discoveries and opportunities.',
      'collection.cta': 'Explore the Collection',

      'business.eyebrow': 'BUSINESS CONNECTIONS',
      'business.quote':
        'Feeling at home also depends on who you meet. A new chapter takes shape through the people and partners who become part of it.',
      'business.author':
        'We share a carefully vetted network of partners, professionals, and local contacts to streamline processes, unlock international business opportunities, and help you find your place.',

      'founders.metaTitle': 'The Founders | Coral Living',
      'founders.eyebrow': 'THE FOUNDERS',
      'founders.heading': 'Two women.<br />One shared vision.',
      'founders.lead':
        'Meet Anne and Constança and the vision behind Coral: guiding every client with closeness, deep local knowledge, and meaningful connections.',
      'founders.cta': 'Discover our story',
      'founders.role': 'CO-FOUNDER · CORAL LIVING',
      'founders.anneBio':
        "I'm Anne, and I have worked in real estate for 27 years. Having lived in several countries, I know from personal experience the challenges of integrating into different cultures, including my own.<br /><br />At Coral Living, I guide each person in a close and personalised way, helping them find a house and truly feel at home.",
      'founders.constancaBio':
        'With deep knowledge of Cascais and Lisbon, Constança combines real estate judgement, process rigour, and a trusted network of local and international relationships built over years.',
      'founders.faqEyebrow': 'FREQUENTLY ASKED QUESTIONS',
      'founders.faqHeading': 'What we are<br />asked most.',
      'founders.q1': 'How does working with Coral begin?',
      'founders.a1':
        'Everything starts with an unhurried conversation. First, we get to know who is arriving, your way of living, and your priorities. Only then do we design the right path.',
      'founders.q2': 'Why a special focus on Cascais and Lisbon?',
      'founders.a2':
        'These are territories we know and study street by street—from the architecture and light of each neighbourhood to the rhythm of schools, communities, and off-market opportunities.',
      'founders.q3': 'Do you also advise investors and property sellers?',
      'founders.a3':
        'Yes. We curate and analyse real estate opportunities aligned with your goals, and provide dedicated representation when selling properties.',

      'aboutPage.metaTitle': 'About Us | Coral Living',
      'aboutPage.heroTitle': 'First, we <em>get to know</em><br />who is arriving.',
      'aboutPage.heroSubtitle':
        'Before looking for a home or planning a move, we want to understand your way of living, your priorities, and what you wish to build.',
      'aboutPage.philEyebrow': 'OUR PHILOSOPHY',
      'aboutPage.p1.title': 'Listening before searching',
      'aboutPage.p1.desc':
        'Every transition has its own rhythm. We understand routines, architectural preferences, schools, and business goals before selecting any address or partner.',
      'aboutPage.p2.title': 'Reading the territory',
      'aboutPage.p2.desc':
        'We study Cascais, Lisbon, and international markets closely—evaluating natural light, surroundings, neighbourhood dynamics, and lasting value.',
      'aboutPage.p3.title': 'Real integration',
      'aboutPage.p3.desc':
        'Our work continues well beyond choosing a property, connecting clients with legal partners, local services, and everyday life in Portugal.',

      'territory.eyebrow': 'TERRITORY',
      'territory.heroTitle': 'Cascais &amp; Lisbon,<br /><em>with close attention.</em>',
      'territory.heroSubtitle':
        'Two complementary ways of living in Portugal. Atlantic light, historic neighbourhoods, international schools, and a rhythm that invites you to stay.',
      'territory.c1.eyebrow': 'CASCAIS & ESTORIL',
      'territory.c1.title': 'Atlantic light and outdoor living',
      'territory.c1.desc':
        'Between the historic village, bay, and seafront promenade, Cascais blends coastal calm, international schools, and year-round quality of life.',
      'territory.c2.eyebrow': 'LISBOA',
      'territory.c2.title': 'Neighbourhoods with soul and urban rhythm',
      'territory.c2.desc':
        'Lapa, Estrela, Príncipe Real, and Chiado bring classic architecture, culture, gastronomy, and hillside viewpoints overlooking the Tagus.',
      'territory.c3.eyebrow': 'COASTLINE',
      'territory.c3.title': 'The sea as an extension of home',
      'territory.c3.desc':
        'From sheltered coves to surfing beaches, the Atlantic sets the daily pace with morning light and open horizons.',
      'territory.c4.eyebrow': 'HERITAGE',
      'territory.c4.title': 'Architecture with history',
      'territory.c4.desc':
        'Traditional stonework, manor estates, and contemporary renovations coexisting in natural balance with the surrounding landscape.',

      'aboutClosing.eyebrow': 'ABOUT US',
      'aboutClosing.heading':
        "We're connectors. Problem-solvers.<br /><em>People who make things happen.</em>",
      'aboutClosing.p1':
        'Coral Living is an international consultancy built on the belief that the right connections make all the difference.',
      'aboutClosing.p2':
        'We bridge the gap between people, places, businesses, and opportunities, bringing together trusted partners and tailored solutions.',
      'aboutClosing.p3':
        'From real estate and relocation to international business and lifestyle, we connect, coordinate, and guide.',
      'aboutClosing.tagline': 'Different needs. One trusted connection.',

      'footer.eyebrow': 'GET IN TOUCH',
      'footer.heading': 'What would you like to<br />build in <em>Portugal?</em>',
      'footer.lead':
        'Tell us what you are looking for, what you envision, and what you need to clarify. The first step is getting to know each other.',
      'footer.territoryLabel': 'TERRITORY',
      'footer.contactLabel': 'DIRECT CONTACT',
      'footer.hoursLabel': 'AVAILABILITY',
      'footer.daysValue': 'Monday to Friday',
      'footer.scheduleLabel': 'HOURS',
      'footer.copyright': '© 2026 Coral. All rights reserved.',

      'modal.eyebrow': 'CORAL · INTERNATIONAL CONSULTANCY',
      'modal.title': 'The first step is <em>getting to know each other.</em>',
      'modal.desc':
        'Tell us what you are looking for, what you envision, and what you need to clarify. Anne and Constança reply personally.',
      'modal.nameLabel': 'Full name',
      'modal.emailLabel': 'Email address',
      'modal.topicLabel': 'How can we help?',
      'modal.optInitial': 'Initial Conversation',
      'modal.optServices': 'Explore Our Services',
      'modal.optRelocation': 'Relocation',
      'modal.optBuy': 'Buying',
      'modal.optSell': 'Selling',
      'modal.optRent': 'Renting',
      'modal.optInvest': 'Investment',
      'modal.optConcierge': 'Concierge',
      'modal.optBusiness': 'Business Connections',
      'modal.optCollection': 'Explore Coral Collection',
      'modal.optAbout': 'About Us & Founders',
      'modal.submit': 'Send message',
    },

    pt: {
      'meta.homeTitle': 'Coral Living | Consultoria Internacional',
      'meta.homeDesc':
        'Ligamos pessoas e empresas às oportunidades certas, parceiros de confiança e soluções à medida — em Portugal e além-fronteiras.',

      'nav.home': 'Início',
      'nav.about': 'Sobre Nós',
      'nav.services': 'Serviços',
      'nav.collection': 'Coral Collection',
      'nav.business': 'Business Connections',
      'nav.top': 'Topo ↑',

      'cta.getInTouch': 'Fale connosco!',

      'hero.eyebrow': 'Consultoria Internacional',
      'hero.title':
        '<span class="line-mask"><span class="line-mask__inner is-visible" data-hero-line>Ligar Pessoas,</span></span><span class="line-mask"><span class="line-mask__inner is-visible" data-hero-line>Lugares &amp; <em>Oportunidades.</em></span></span>',
      'hero.subtitle':
        'Ligamos pessoas e empresas às oportunidades certas, parceiros de confiança e soluções à medida — em Portugal e além-fronteiras.',

      'about.eyebrow': 'SOBRE NÓS',
      'about.statement':
        'Mais do que Ligações. <em>Soluções Reais.</em><br />Cada oportunidade começa por compreender o que realmente importa.',
      'about.caption2': 'PERCURSO À MEDIDA',
      'about.note':
        'Na Coral Living, combinamos visão estratégica, parcerias de confiança e acompanhamento personalizado para ligar pessoas e empresas às soluções certas.<br />Da procura de uma casa à identificação de oportunidades de negócio internacionais, fazemos acontecer as ligações certas.',
      'about.stat1': 'Percurso à sua medida',
      'about.stat2': 'Acompanhamento de perto',

      'services.eyebrow': 'SERVIÇOS',
      'services.heading': 'Tudo desde a primeira conversa até se sentir verdadeiramente em casa.',
      'services.intro':
        'Da preparação da mudança à escolha de uma casa, dos primeiros passos em Portugal às ligações que ajudam a sentir-se parte da comunidade.',
      'services.cta': 'Conhecer os serviços <span>→</span>',

      'servicesPage.eyebrow': 'SERVIÇOS CORAL',
      'servicesPage.heroTitle': 'O apoio certo,<br />em <em>cada momento.</em>',

      'arrival.eyebrow': 'CHEGADA',
      'arrival.heading': 'Da decisão de mudar até se sentir em casa',
      'arrival.colService': 'Serviço',
      'arrival.colIncludes': 'O que inclui',
      'arrival.s1.title': 'Descoberta & Estratégia de Chegada',
      'arrival.s1.desc':
        'Análise aprofundada do cliente: motivações, estilo de vida, situação familiar, prioridades, orçamento, calendário e razões da mudança. Criação de um briefing claro que orienta a procura de imóvel e todo o processo de chegada.',
      'arrival.s2.title': 'Procura & Aquisição de Imóvel',
      'arrival.s2.desc':
        'Procura selecionada com base no briefing do cliente, incluindo oportunidades dentro e fora de mercado, shortlist, visitas, avaliação do imóvel, negociação e coordenação do processo de aquisição até à escritura.',
      'arrival.s3.title': 'Transformação & Renovação de Imóvel',
      'arrival.s3.desc':
        'Apoio na transformação do imóvel após a aquisição. Compreensão da visão e necessidades do cliente; seleção de arquitetos, designers, empreiteiros e fornecedores de confiança; pedido e comparação de orçamentos; coordenação de decisões, orçamentos, prazos e obra; e representação local do cliente quando necessário.',
      'arrival.s4.title': 'Consultoria de Investimento',
      'arrival.s4.desc':
        'Para clientes que compram sobretudo como investimento. Análise de mercado e zona, estratégia de investimento, avaliação do imóvel, rentabilidade potencial, seleção de oportunidades e apoio numa aquisição informada.',
      'arrival.s5.title': 'Relocation & Logística',
      'arrival.s5.desc':
        'Coordenação da parte prática da mudança através da rede de confiança da CORAL: vistos, NIF, banca, seguros, mudanças, serviços essenciais e outras necessidades de relocation. A CORAL mantém-se como ponto único de coordenação enquanto parceiros especialistas executam cada área.',

      'belonging.eyebrow': 'SERVIÇOS RÁPIDOS · PERTENÇA',
      'belonging.heading': 'De viver aqui a construir uma vida aqui.',
      'belonging.peopleLabel': 'PESSOAS',
      'belonging.supportLabel': 'APOIO',
      'belonging.colFit': 'Estrutura recomendada',
      'belonging.p1.title': 'Integração & Comunidade',
      'belonging.p1.desc':
        'Apresentações selecionadas a pessoas, comunidades, clubes, atividades e ambientes alinhados com os interesses e estilo de vida do cliente.',
      'belonging.p1.fit': 'Pacote de 3 / 6 / 12 meses',
      'belonging.p2.title': 'Comunidade CORAL',
      'belonging.p2.desc':
        'Acesso a encontros selecionados da CORAL, apresentações, colaborações e experiências em comunidade.',
      'belonging.p2.fit': 'Incluído em pacotes selecionados / adesão futura',
      'belonging.p3.title': 'Apresentações Pessoais',
      'belonging.p3.desc':
        'Apresentações específicas com base no perfil, interesses ou necessidades atuais do cliente. Não são listas de contactos — são ligações curadas.',
      'belonging.p3.fit': 'Incluído nos pacotes Belonging',
      'belonging.s1.title': 'Rede de Confiança & Apoio Local',
      'belonging.s1.desc':
        'Acesso à rede CORAL de profissionais e serviços de confiança nas áreas de casa, jurídico, finanças, família, saúde, lifestyle e necessidades do dia a dia.',
      'belonging.s1.fit': 'Incluído no pacote Belonging / taxa de coordenação para pedidos complexos',
      'belonging.s2.title': 'Coordenação de Casa & Lifestyle',
      'belonging.s2.desc':
        'Identificação e coordenação de profissionais ou serviços necessários após a mudança.',
      'belonging.s2.fit': 'Taxa fixa de coordenação / taxa por projeto',
      'belonging.s3.title': 'Acompanhamento Local Contínuo',
      'belonging.s3.desc':
        'Um ponto de contacto contínuo para clientes que desejam ter alguém local a quem recorrer à medida que surgem novas necessidades.',
      'belonging.s3.fit': 'Avença mensal / pacote de 6–12 meses',

      'network.eyebrow': 'A REDE CORAL',
      'network.title': 'O acesso à rede faz parte da experiência CORAL.',
      'network.p1':
        'Não cobramos aos clientes por uma apresentação. Quando conhecemos alguém que pode ajudar, fazemos a ligação.',
      'network.p2':
        'Apenas se aplica um honorário separado quando o pedido exige que a CORAL vá além da apresentação e pesquise, selecione, compare, negocie, coordene ou faça a gestão em seu nome.',
      'network.closing':
        'A ligação faz parte da relação.<br />O trabalho em torno dela é o serviço.',

      'collectionPage.heroTitle': 'Coral <em>Collection.</em>',
      'collectionPage.privateBtn': 'Pedir seleção privada',
      'collectionPage.criteriaEyebrow': 'CRITÉRIO DE CURADORIA',
      'collectionPage.criteriaTitle':
        'A arquitetura, a localização, a história ou a forma de viver que proporcionam. Cada escolha tem um motivo. E cada casa merece encontrar a <em>pessoa certa.</em>',
      'collectionPage.filterAll': 'Todas',
      'collectionPage.filterInvest': 'Investimento',
      'collectionPage.filterOffMarket': 'Off Market',
      'collectionPage.tagCurated': 'DISPONÍVEL',
      'collectionPage.tagHeritage': 'HISTÓRIA & JARDIM',
      'collectionPage.tagRehab': 'REABILITADO',
      'collectionPage.tagSea': 'VISTA MAR',
      'collectionPage.viewProperty': 'Ver imóvel',
      'collectionPage.requestDossier': 'Solicitar dossier',
      'collectionPage.p1.desc':
        'Arquitetura de pedra natural debruçada sobre a água, com terraços abrigados do vento e acesso pedonal ao centro histórico de Cascais.',
      'collectionPage.p2.desc':
        'Moradia de traça clássica rodeada por arvoredo centenário, onde a privacidade convive com a proximidade a escolas internacionais.',
      'collectionPage.p3.desc':
        'Piso nobre com pé-direito generoso, cantarias originais e luz de nascente a poente sobre praça tranquila.',
      'collectionPage.p4.desc':
        'Apartamento de linha contemporânea a poucos minutos da praia, pensado para quem valoriza luz, silêncio e vida ao ar livre todo o ano.',
      'collectionPage.off1.title': 'Propriedade Privada · Cascais',
      'collectionPage.off1.desc':
        'Moradia de arquitetura discreta em lote reservado perto de golfe e costa. Informação completa partilhada mediante pedido.',
      'collectionPage.off2.title': 'Moradia Privada · Lisboa',
      'collectionPage.off2.desc':
        'Rara moradia urbana com jardim murado e forte perfil de investimento a longo prazo. Dossier disponível após qualificação.',

      'bc.metaTitle': 'Business Connections | Coral Living',
      'bc.eyebrow': 'CORAL BUSINESS CONNECTIONS',
      'bc.heroTitle': 'Ligar Empresas.<br /><em>Criar Oportunidades.</em>',
      'bc.heroSubtitle':
        'Ligamos compradores, vendedores, investidores e empresas entre setores e mercados internacionais.',
      'bc.whatEyebrow': 'O QUE LIGAMOS',
      'bc.statement': 'A ligação certa <em>muda tudo.</em>',
      'bc.introBody':
        'Quer procure adquirir uma empresa, encontrar um fornecedor, explorar oportunidades de investimento ou estabelecer parcerias estratégicas, a Coral liga-o às pessoas e oportunidades certas.',
      'bc.p1.title': 'Aquisições de Empresas',
      'bc.p1.desc': 'Ligamos potenciais compradores a proprietários de empresas e oportunidades de aquisição.',
      'bc.p2.title': 'Sourcing Global',
      'bc.p2.desc': 'Ligamos empresas a fornecedores, fabricantes e oportunidades de aprovisionamento.',
      'bc.p3.title': 'Oportunidades de Investimento',
      'bc.p3.desc': 'Facilitamos ligações em torno de oportunidades de investimento e aquisição de ativos.',
      'bc.p4.title': 'Parcerias Estratégicas',
      'bc.p4.desc': 'Unimos empresas e profissionais com objetivos complementares.',
      'bc.connectEyebrow': 'VAMOS LIGAR-NOS',
      'bc.connectTitle': 'Procura uma oportunidade? Ou traz uma oportunidade à mesa?',
      'bc.connectSub': 'Diga-nos o que procura. Exploraremos as ligações certas.',
      'bc.switcherTitle': 'Como podemos ligá-lo?',
      'bc.optSeeking': 'Procuro uma oportunidade / fornecedor',
      'bc.optOffering': 'Tenho uma oportunidade / empresa para apresentar',
      'bc.formA.title': 'Vamos Encontrar a Ligação Certa.',
      'bc.formA.sub':
        'Diga-nos o que procura. Exploraremos as oportunidades, parceiros e ligações certas para o seu negócio.',
      'bc.field.fullName': 'Nome Completo *',
      'bc.field.company': 'Empresa / Organização',
      'bc.field.email': 'Endereço de Email *',
      'bc.field.country': 'País *',
      'bc.formA.lookingFor': 'O que procura? *',
      'bc.formA.budget': 'Orçamento Estimado / Valor da Transação',
      'bc.formA.timeline': 'Prazo Esperado',
      'bc.formA.details': 'Fale-nos Mais Sobre os Seus Requisitos *',
      'bc.formA.consent':
        'Concordo com o tratamento dos meus dados pessoais para responder ao meu pedido, de acordo com a Política de Privacidade.',
      'bc.formA.submit': 'Enviar Pedido',
      'bc.confirmA.title': 'Obrigado pelo Seu Contacto.',
      'bc.confirmA.p1': 'O seu pedido foi recebido.',
      'bc.confirmA.p2':
        'A nossa equipa irá analisar os seus requisitos e entrar em contacto consigo para explorar potenciais oportunidades e ligações.',
      'bc.formB.title': 'Apresente a Sua Oportunidade.',
      'bc.formB.sub':
        'Tem uma empresa, ativo, produto ou serviço para oferecer? Partilhe a sua oportunidade connosco e exploraremos as ligações certas.',
      'bc.formB.role': 'A Sua Relação com a Oportunidade *',
      'bc.formB.detailsHeading': 'Detalhes da Oportunidade',
      'bc.formB.offeringType': 'O Que Está a Oferecer? *',
      'bc.formB.sector': 'Indústria / Setor *',
      'bc.formB.price': 'Preço Pedido / Valor Estimado da Transação',
      'bc.formB.describe': 'Descreva a Sua Oportunidade *',
      'bc.formB.consent':
        'Concordo com o tratamento dos meus dados pessoais para análise e resposta à minha submissão, de acordo com a Política de Privacidade.',
      'bc.formB.submit': 'Submeter Oportunidade',
      'bc.confirmB.title': 'Obrigado por Partilhar a Sua Oportunidade.',
      'bc.confirmB.p1': 'A sua submissão foi recebida.',
      'bc.confirmB.p2':
        'A nossa equipa irá analisar a informação fornecida e contactá-lo caso identifiquemos um potencial enquadramento na nossa rede.',
      'bc.disclaimer':
        '"Todas as oportunidades estão sujeitas a análise preliminar. A submissão não garante representação, apresentação ou transação. Informação confidencial só deve ser partilhada após acordo apropriado."',

      'servicesPage.eyebrow': 'SERVIÇOS CORAL',
      'servicesPage.heroTitle': 'O apoio certo,<br />em <em>cada momento.</em>',

      'arrival.eyebrow': 'CHEGADA',
      'arrival.heading': 'Da decisão de mudar até se sentir em casa',
      'arrival.colService': 'Serviço',
      'arrival.colIncludes': 'O que inclui',
      'arrival.s1.title': 'Descoberta & Estratégia de Chegada',
      'arrival.s1.desc':
        'Análise aprofundada do cliente: motivações, estilo de vida, situação familiar, prioridades, orçamento, calendário e razões da mudança. Criação de um briefing claro que orienta a procura de imóvel e todo o processo de chegada.',
      'arrival.s2.title': 'Procura & Aquisição de Imóvel',
      'arrival.s2.desc':
        'Procura selecionada com base no briefing do cliente, incluindo oportunidades dentro e fora de mercado, shortlist, visitas, avaliação do imóvel, negociação e coordenação do processo de aquisição até à escritura.',
      'arrival.s3.title': 'Transformação & Renovação de Imóvel',
      'arrival.s3.desc':
        'Apoio na transformação do imóvel após a aquisição. Compreensão da visão e necessidades do cliente; seleção de arquitetos, designers, empreiteiros e fornecedores de confiança; pedido e comparação de orçamentos; coordenação de decisões, orçamentos, prazos e obra; e representação local do cliente quando necessário.',
      'arrival.s4.title': 'Consultoria de Investimento',
      'arrival.s4.desc':
        'Para clientes que compram sobretudo como investimento. Análise de mercado e zona, estratégia de investimento, avaliação do imóvel, rentabilidade potencial, seleção de oportunidades e apoio numa aquisição informada.',
      'arrival.s5.title': 'Relocation & Logística',
      'arrival.s5.desc':
        'Coordenação da parte prática da mudança através da rede de confiança da CORAL: vistos, NIF, banca, seguros, mudanças, serviços essenciais e outras necessidades de relocation. A CORAL mantém-se como ponto único de coordenação enquanto parceiros especialistas executam cada área.',

      'belonging.eyebrow': 'SERVIÇOS RÁPIDOS · PERTENÇA',
      'belonging.heading': 'De viver aqui a construir uma vida aqui.',
      'belonging.peopleLabel': 'PESSOAS',
      'belonging.supportLabel': 'APOIO',
      'belonging.colFit': 'Estrutura recomendada',
      'belonging.p1.title': 'Integração & Comunidade',
      'belonging.p1.desc':
        'Apresentações selecionadas a pessoas, comunidades, clubes, atividades e ambientes alinhados com os interesses e estilo de vida do cliente.',
      'belonging.p1.fit': 'Pacote de 3 / 6 / 12 meses',
      'belonging.p2.title': 'Comunidade CORAL',
      'belonging.p2.desc':
        'Acesso a encontros selecionados da CORAL, apresentações, colaborações e experiências em comunidade.',
      'belonging.p2.fit': 'Incluído em pacotes selecionados / adesão futura',
      'belonging.p3.title': 'Apresentações Pessoais',
      'belonging.p3.desc':
        'Apresentações específicas com base no perfil, interesses ou necessidades atuais do cliente. Não são listas de contactos — são ligações curadas.',
      'belonging.p3.fit': 'Incluído nos pacotes Belonging',
      'belonging.s1.title': 'Rede de Confiança & Apoio Local',
      'belonging.s1.desc':
        'Acesso à rede CORAL de profissionais e serviços de confiança nas áreas de casa, jurídico, finanças, família, saúde, lifestyle e necessidades do dia a dia.',
      'belonging.s1.fit': 'Incluído no pacote Belonging / taxa de coordenação para pedidos complexos',
      'belonging.s2.title': 'Coordenação de Casa & Lifestyle',
      'belonging.s2.desc':
        'Identificação e coordenação de profissionais ou serviços necessários após a mudança.',
      'belonging.s2.fit': 'Taxa fixa de coordenação / taxa por projeto',
      'belonging.s3.title': 'Acompanhamento Local Contínuo',
      'belonging.s3.desc':
        'Um ponto de contacto contínuo para clientes que desejam ter alguém local a quem recorrer à medida que surgem novas necessidades.',
      'belonging.s3.fit': 'Avença mensal / pacote de 6–12 meses',

      'network.eyebrow': 'A REDE CORAL',
      'network.title': 'O acesso à rede faz parte da experiência CORAL.',
      'network.p1':
        'Não cobramos aos clientes por uma apresentação. Quando conhecemos alguém que pode ajudar, fazemos a ligação.',
      'network.p2':
        'Apenas se aplica um honorário separado quando o pedido exige que a CORAL vá além da apresentação e pesquise, selecione, compare, negocie, coordene ou faça a gestão em seu nome.',
      'network.closing':
        'A ligação faz parte da relação.<br />O trabalho em torno dela é o serviço.',

      'collectionPage.heroTitle': 'Coral <em>Collection.</em>',
      'collectionPage.privateBtn': 'Pedir seleção privada',
      'collectionPage.criteriaEyebrow': 'CRITÉRIO DE CURADORIA',
      'collectionPage.criteriaTitle':
        'A arquitetura, a localização, a história ou a forma de viver que proporcionam. Cada escolha tem um motivo. E cada casa merece encontrar a <em>pessoa certa.</em>',
      'collectionPage.filterAll': 'Todas',
      'collectionPage.filterInvest': 'Investimento',
      'collectionPage.filterOffMarket': 'Off Market',
      'collectionPage.tagCurated': 'DISPONÍVEL',
      'collectionPage.tagHeritage': 'HISTÓRIA & JARDIM',
      'collectionPage.tagRehab': 'REABILITADO',
      'collectionPage.tagSea': 'VISTA MAR',
      'collectionPage.viewProperty': 'Ver imóvel',
      'collectionPage.requestDossier': 'Solicitar dossier',
      'collectionPage.p1.desc':
        'Arquitetura de pedra natural debruçada sobre a água, com terraços abrigados do vento e acesso pedonal ao centro histórico de Cascais.',
      'collectionPage.p2.desc':
        'Moradia de traça clássica rodeada por arvoredo centenário, onde a privacidade convive com a proximidade a escolas internacionais.',
      'collectionPage.p3.desc':
        'Piso nobre com pé-direito generoso, cantarias originais e luz de nascente a poente sobre praça tranquila.',
      'collectionPage.p4.desc':
        'Apartamento de linha contemporânea a poucos minutos da praia, pensado para quem valoriza luz, silêncio e vida ao ar livre todo o ano.',
      'collectionPage.off1.title': 'Propriedade Privada · Cascais',
      'collectionPage.off1.desc':
        'Moradia de arquitetura discreta em lote reservado perto de golfe e costa. Informação completa partilhada mediante pedido.',
      'collectionPage.off2.title': 'Moradia Privada · Lisboa',
      'collectionPage.off2.desc':
        'Rara moradia urbana com jardim murado e forte perfil de investimento a longo prazo. Dossier disponível após qualificação.',

      'bc.metaTitle': 'Business Connections | Coral Living',
      'bc.eyebrow': 'CORAL BUSINESS CONNECTIONS',
      'bc.heroTitle': 'Ligar Empresas.<br /><em>Criar Oportunidades.</em>',
      'bc.heroSubtitle':
        'Ligamos compradores, vendedores, investidores e empresas entre setores e mercados internacionais.',
      'bc.whatEyebrow': 'O QUE LIGAMOS',
      'bc.statement': 'A ligação certa <em>muda tudo.</em>',
      'bc.introBody':
        'Quer procure adquirir uma empresa, encontrar um fornecedor, explorar oportunidades de investimento ou estabelecer parcerias estratégicas, a Coral liga-o às pessoas e oportunidades certas.',
      'bc.p1.title': 'Aquisições de Empresas',
      'bc.p1.desc': 'Ligamos potenciais compradores a proprietários de empresas e oportunidades de aquisição.',
      'bc.p2.title': 'Sourcing Global',
      'bc.p2.desc': 'Ligamos empresas a fornecedores, fabricantes e oportunidades de aprovisionamento.',
      'bc.p3.title': 'Oportunidades de Investimento',
      'bc.p3.desc': 'Facilitamos ligações em torno de oportunidades de investimento e aquisição de ativos.',
      'bc.p4.title': 'Parcerias Estratégicas',
      'bc.p4.desc': 'Unimos empresas e profissionais com objetivos complementares.',
      'bc.connectEyebrow': 'VAMOS LIGAR-NOS',
      'bc.connectTitle': 'Procura uma oportunidade? Ou traz uma oportunidade à mesa?',
      'bc.connectSub': 'Diga-nos o que procura. Exploraremos as ligações certas.',
      'bc.switcherTitle': 'Como podemos ligá-lo?',
      'bc.optSeeking': 'Procuro uma oportunidade / fornecedor',
      'bc.optOffering': 'Tenho uma oportunidade / empresa para apresentar',
      'bc.formA.title': 'Vamos Encontrar a Ligação Certa.',
      'bc.formA.sub':
        'Diga-nos o que procura. Exploraremos as oportunidades, parceiros e ligações certas para o seu negócio.',
      'bc.field.fullName': 'Nome Completo *',
      'bc.field.company': 'Empresa / Organização',
      'bc.field.email': 'Endereço de Email *',
      'bc.field.country': 'País *',
      'bc.formA.lookingFor': 'O que procura? *',
      'bc.formA.budget': 'Orçamento Estimado / Valor da Transação',
      'bc.formA.timeline': 'Prazo Esperado',
      'bc.formA.details': 'Fale-nos Mais Sobre os Seus Requisitos *',
      'bc.formA.consent':
        'Concordo com o tratamento dos meus dados pessoais para responder ao meu pedido, de acordo com a Política de Privacidade.',
      'bc.formA.submit': 'Enviar Pedido',
      'bc.confirmA.title': 'Obrigado pelo Seu Contacto.',
      'bc.confirmA.p1': 'O seu pedido foi recebido.',
      'bc.confirmA.p2':
        'A nossa equipa irá analisar os seus requisitos e entrar em contacto consigo para explorar potenciais oportunidades e ligações.',
      'bc.formB.title': 'Apresente a Sua Oportunidade.',
      'bc.formB.sub':
        'Tem uma empresa, ativo, produto ou serviço para oferecer? Partilhe a sua oportunidade connosco e exploraremos as ligações certas.',
      'bc.formB.role': 'A Sua Relação com a Oportunidade *',
      'bc.formB.detailsHeading': 'Detalhes da Oportunidade',
      'bc.formB.offeringType': 'O Que Está a Oferecer? *',
      'bc.formB.sector': 'Indústria / Setor *',
      'bc.formB.price': 'Preço Pedido / Valor Estimado da Transação',
      'bc.formB.describe': 'Descreva a Sua Oportunidade *',
      'bc.formB.consent':
        'Concordo com o tratamento dos meus dados pessoais para análise e resposta à minha submissão, de acordo com a Política de Privacidade.',
      'bc.formB.submit': 'Submeter Oportunidade',
      'bc.confirmB.title': 'Obrigado por Partilhar a Sua Oportunidade.',
      'bc.confirmB.p1': 'A sua submissão foi recebida.',
      'bc.confirmB.p2':
        'A nossa equipa irá analisar a informação fornecida e contactá-lo caso identifiquemos um potencial enquadramento na nossa rede.',
      'bc.disclaimer':
        '"Todas as oportunidades estão sujeitas a análise preliminar. A submissão não garante representação, apresentação ou transação. Informação confidencial só deve ser partilhada após acordo apropriado."',

      'svc1.title': 'Consultoria Imobiliária',
      'svc1.desc': 'Oportunidades imobiliárias, aquisições e acompanhamento à medida.',
      'svc1.detail':
        'Acompanhamento estratégico na compra, venda, arrendamento e investimento imobiliário com oportunidades selecionadas.',

      'svc2.title': 'Business Connections',
      'svc2.desc': 'Ligamos compradores, vendedores, fornecedores e empresas entre mercados internacionais.',
      'svc2.detail':
        'Ligamos investidores internacionais, fundadores, fornecedores e parceiros locais de confiança para criar novas oportunidades além-fronteiras.',

      'svc3.title': 'Relocation & Integração',
      'svc3.desc': 'Tornamos as transições internacionais mais simples através de parceiros de confiança e acompanhamento pessoal.',
      'svc3.detail':
        'Apoio completo na logística de chegada, coordenação jurídica e fiscal com parceiros, escolas e integração tranquila em Portugal.',

      'svc4.title': 'Projetos & Lifestyle',
      'svc4.desc': 'Coordenação de profissionais de confiança, projetos e experiências personalizadas.',
      'svc4.detail':
        'Coordenação à medida de arquitetos, designers de interiores, gestores de projeto e serviços de concierge pensados para o seu estilo de vida.',

      'svc5.title': 'Comunidade & Experiências',
      'svc5.desc': 'Criamos ligações com significado, experiências e sentido de pertença.',
      'svc5.detail':
        'Apresentações selecionadas, encontros locais e experiências culturais que transformam um novo destino numa verdadeira casa.',

      'collection.eyebrow': 'CORAL COLLECTION',
      'collection.title': 'Coral <em>Collection.</em>',
      'collection.desc':
        'Uma coleção de casas e oportunidades escolhidas a dedo, que conhecemos e estudamos em profundidade. A arquitetura, a localização, a história ou a forma de viver que proporcionam. Cada escolha tem um motivo. E cada casa merece encontrar a pessoa certa.',
      'collection.sub':
        'A coleção evolui ao longo do ano, com novas descobertas e oportunidades.',
      'collection.cta': 'Explorar a Collection',

      'business.eyebrow': 'BUSINESS CONNECTIONS',
      'business.quote':
        'Sentir-se em casa também passa por quem encontra. Uma nova etapa ganha forma através das pessoas e parceiros que passam a fazer parte dela.',
      'business.author':
        'Partilhamos uma rede cuidadosamente selecionada de parceiros, profissionais e contactos locais para facilitar processos, criar oportunidades de negócio internacionais e ajudá-lo a encontrar o seu lugar.',

      'founders.metaTitle': 'As Fundadoras | Coral Living',
      'founders.eyebrow': 'SOBRE AS FUNDADORAS',
      'founders.heading': 'Duas mulheres.<br />Uma visão partilhada.',
      'founders.lead':
        'Conheça a Anne e a Constança e a visão que dá origem à Coral: acompanhar cada pessoa com proximidade, conhecer o território em profundidade e criar ligações com significado.',
      'founders.cta': 'Conhecer a nossa história',
      'founders.role': 'COFUNDADORA · CORAL LIVING',
      'founders.anneBio':
        'Sou a Anne e trabalho no setor imobiliário há 27 anos. Vivi em vários países e conheço, por experiência própria, os desafios de me integrar em diferentes culturas, incluindo a minha.<br /><br />Na Coral Living, acompanho cada pessoa de forma próxima e personalizada, ajudando-a a encontrar uma casa e a sentir-se em casa.',
      'founders.constancaBio':
        'Com profundo conhecimento de Cascais e Lisboa, a Constança alia critério imobiliário, rigor nos processos e uma rede sólida de relações locais e internacionais construída ao longo de anos.',
      'founders.faqEyebrow': 'PERGUNTAS FREQUENTES',
      'founders.faqHeading': 'O que mais nos<br />perguntam.',
      'founders.q1': 'Como começa o acompanhamento na Coral?',
      'founders.a1':
        'Tudo começa numa conversa tranquila. Primeiro, conhecemos quem chega, a sua forma de viver e as suas prioridades. Só depois desenhamos o percurso certo.',
      'founders.q2': 'Porquê especial atenção a Cascais e Lisboa?',
      'founders.a2':
        'São territórios que conhecemos e estudamos rua a rua, desde a arquitetura e a luz de cada bairro ao ritmo de vida das escolas, comunidades e oportunidades fora do circuito óbvio.',
      'founders.q3': 'Acompanham também investidores e processos de venda?',
      'founders.a3':
        'Sim. Realizamos seleção e análise de oportunidades imobiliárias alinhadas com os seus objetivos, bem como acompanhamento dedicado na venda de imóveis.',

      'aboutPage.metaTitle': 'Sobre Nós | Coral Living',
      'aboutPage.heroTitle': 'Primeiro, <em>conhecemos</em><br />quem chega.',
      'aboutPage.heroSubtitle':
        'Antes de procurar uma casa ou planear uma mudança, queremos conhecer a sua forma de viver, as suas prioridades e o que deseja construir.',
      'aboutPage.philEyebrow': 'A NOSSA FILOSOFIA',
      'aboutPage.p1.title': 'Escutar antes de procurar',
      'aboutPage.p1.desc':
        'Cada mudança tem o seu ritmo. Compreendemos rotinas, preferências arquitetónicas, escolas e objetivos antes de selecionar qualquer morada ou parceiro.',
      'aboutPage.p2.title': 'Ler o território',
      'aboutPage.p2.desc':
        'Estudamos Cascais, Lisboa e mercados internacionais em profundidade — avaliando luz natural, envolvente, dinâmica de bairro e valor duradouro.',
      'aboutPage.p3.title': 'Integração real',
      'aboutPage.p3.desc':
        'O nosso trabalho continua muito além da escolha de um imóvel, ligando os clientes a parceiros jurídicos, serviços locais e à vida quotidiana em Portugal.',

      'territory.eyebrow': 'TERRITÓRIO',
      'territory.heroTitle': 'Cascais &amp; Lisboa,<br /><em>com atenção especial.</em>',
      'territory.heroSubtitle':
        'Duas formas complementares de viver Portugal. Luz atlântica, bairros históricos, escolas internacionais e um ritmo de vida que convida a ficar.',
      'territory.c1.eyebrow': 'CASCAIS & ESTORIL',
      'territory.c1.title': 'Luz atlântica e vida ao ar livre',
      'territory.c1.desc':
        'Entre a vila histórica, a baía e o paredão junto ao mar, Cascais combina tranquilidade costeira, escolas internacionais e qualidade de vida todo o ano.',
      'territory.c2.eyebrow': 'LISBOA',
      'territory.c2.title': 'Bairros com alma e ritmo urbano',
      'territory.c2.desc':
        'Lapa, Estrela, Príncipe Real e Chiado oferecem arquitetura clássica, cultura, gastronomia e miradouros sobre o Tejo.',
      'territory.c3.eyebrow': 'LINHA DE COSTA',
      'territory.c3.title': 'O mar como extensão da casa',
      'territory.c3.desc':
        'De enseadas abrigadas a praias de surf, o Atlântico marca o ritmo dos dias com luz de manhã cedo e horizonte aberto.',
      'territory.c4.eyebrow': 'PATRIMÓNIO',
      'territory.c4.title': 'Arquitetura com história',
      'territory.c4.desc':
        'Cantarias tradicionais, quintas históricas e projetos contemporâneos de reabilitação em equilíbrio natural com a paisagem.',

      'aboutClosing.eyebrow': 'SOBRE NÓS',
      'aboutClosing.heading':
        'Somos criadores de ligações. Solucionadores.<br /><em>Pessoas que fazem acontecer.</em>',
      'aboutClosing.p1':
        'A Coral Living é uma consultora internacional construída na convicção de que as ligações certas fazem toda a diferença.',
      'aboutClosing.p2':
        'Criamos pontes entre pessoas, lugares, negócios e oportunidades, reunindo parceiros de confiança e soluções à medida.',
      'aboutClosing.p3':
        'Do imobiliário e relocation aos negócios internacionais e lifestyle, ligamos, coordenamos e acompanhamos.',
      'aboutClosing.tagline': 'Necessidades diferentes. Uma ligação de confiança.',

      'footer.eyebrow': 'CONTACTO',
      'footer.heading': 'O que gostaria de<br />construir em <em>Portugal?</em>',
      'footer.lead':
        'Conte-nos o que procura, o que imagina e o que precisa de esclarecer. O primeiro passo é conhecermo-nos.',
      'footer.territoryLabel': 'TERRITÓRIO',
      'footer.contactLabel': 'CONTACTO DIRETO',
      'footer.hoursLabel': 'ATENDIMENTO',
      'footer.daysValue': 'Segunda a Sexta',
      'footer.scheduleLabel': 'HORÁRIO',
      'footer.copyright': '© 2026 Coral. Todos os direitos reservados.',

      'modal.eyebrow': 'CORAL · CONSULTORIA INTERNACIONAL',
      'modal.title': 'O primeiro passo é <em>conhecermo-nos.</em>',
      'modal.desc':
        'Conte-nos o que procura, o que imagina e o que precisa de esclarecer. A Anne e a Constança respondem pessoalmente.',
      'modal.nameLabel': 'Nome completo',
      'modal.emailLabel': 'Endereço de email',
      'modal.topicLabel': 'Em que etapa podemos ajudar?',
      'modal.optInitial': 'Conversa Inicial',
      'modal.optServices': 'Conhecer os serviços',
      'modal.optRelocation': 'Relocation',
      'modal.optBuy': 'Compra',
      'modal.optSell': 'Venda',
      'modal.optRent': 'Arrendamento',
      'modal.optInvest': 'Investimento',
      'modal.optConcierge': 'Concierge',
      'modal.optBusiness': 'Business Connections',
      'modal.optCollection': 'Explorar a Collection',
      'modal.optAbout': 'Sobre Nós e Fundadoras',
      'modal.submit': 'Enviar mensagem',
    },
  };

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'pt' || urlLang === 'en') {
      sessionStorage.setItem('coral_lang', urlLang);
      return urlLang;
    }

    const saved = sessionStorage.getItem('coral_lang');
    if (saved === 'pt' || saved === 'en') {
      return saved;
    }

    // Always open in English by default ("ABRIR SEMPRE EM INGLES")
    return 'en';
  }

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
    window.CORAL_LANG = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-content]').forEach((el) => {
      const key = el.getAttribute('data-i18n-content');
      if (dict[key] !== undefined) {
        el.setAttribute('content', dict[key]);
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang-btn') === lang);
    });

    document.dispatchEvent(new CustomEvent('coral:langchange', { detail: { lang } }));
  }

  function applyHeaderLayoutFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const headerParam = params.get('header');
    const siteHeader = document.getElementById('siteHeader');
    if (!siteHeader) return;

    if (headerParam === 'left') {
      siteHeader.classList.remove('site-header--centered');
    } else if (headerParam === 'center') {
      siteHeader.classList.add('site-header--centered');
    }
  }

  const initialLang = getInitialLang();
  applyLanguage(initialLang);
  applyHeaderLayoutFromUrl();

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang-btn');
      if (targetLang !== 'en' && targetLang !== 'pt') return;
      sessionStorage.setItem('coral_lang', targetLang);
      applyLanguage(targetLang);
    });
  });
})();
