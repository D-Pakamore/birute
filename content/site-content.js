(function (global) {
  "use strict";

  var CONTENT = {
    shared: {
      "company.name": "Berifors Redovisning AB",
      "founder.name": "Birute Sofia Baniene",
      "contact.phoneDisplay": "070 096 3393",
      "contact.phoneHref": "tel:+46700963393",
      "contact.email": "birute.sofia@beriforsredovisning.se",
      "contact.emailHref": "mailto:birute.sofia@beriforsredovisning.se",
      "contact.streetAddress": "Låsfjädersgatan 11",
      "contact.addressArea": "Hackefors",
      "contact.postalCode": "589 41",
      "contact.addressLocality": "Linköping",
      "contact.addressCountry": "SE",
      "contact.addressLines": ["Låsfjädersgatan 11", "Hackefors", "589 41 Linköping"],
      "software.names": ["Visma Spcs", "Visma eEkonomi", "Pyramid", "Fortnox", "Excel"],
      languages: {
        lt: "Lietuvių (LT)",
        en: "English (EN)",
        sv: "Svenska (SE)"
      }
    },
    locales: {
      sv: {
        "meta.title": "Berifors Redovisning AB — Din personliga redovisningsbyrå",
        "meta.description":
          "Personlig redovisning med omtanke, engagemang och kvalitet. Trygg ekonomi. Mer tid för ditt företag.",
        "a11y.skip": "Hoppa till innehåll",
        "a11y.mainNav": "Huvudnavigation",
        "a11y.footerNav": "Sidfotens navigation",
        "a11y.home": "Berifors Redovisning AB — till toppen",
        "a11y.menuOpen": "Öppna meny",
        "a11y.menuClose": "Stäng meny",
        "a11y.language": "Välj språk",
        "nav.services": "Tjänster",
        "nav.about": "Om oss",
        "nav.contact": "Kontakta oss",
        "hero.eyebrow": "DIN PERSONLIGA REDOVISNINGSBYRÅ",
        "hero.title": "Trygg ekonomi.",
        "hero.titleEm": "Mer tid för ditt företag.",
        "hero.lead": "Personlig redovisning med omtanke, engagemang och kvalitet.",
        "hero.book": "Boka ett möte",
        "hero.services": "Våra tjänster",
        "services.heading": "Vi hjälper dig med",
        "services.intro":
          "Personlig och professionell service med fokus på kvalitet för framför allt små och medelstora företag.",
        "services.accounting.title": "Redovisning och rapportering",
        "services.accounting.item1": "Bokföring och redovisning",
        "services.accounting.item2": "Ekonomisk rapportering",
        "services.tax.title": "Moms och deklarationer",
        "services.tax.item1": "Moms- och arbetsgivaredeklarationer",
        "services.control.title": "Ekonomistyrning och internkontroll",
        "services.control.item1": "Ekonomistyrning",
        "services.control.item2": "Internkontroll och riskhantering",
        "services.software": "Systemkompetens",
        "about.heading": "Ekonomi med omtanke.",
        "about.intro":
          "Berifors Redovisning AB är en nystartad redovisningsbyrå som hjälper främst små och medelstora företag att effektivisera sin ekonomihantering genom personlig och professionell service med fokus på kvalitet.",
        "about.role": "Affärsinriktad redovisningsekonom",
        "about.summary":
          "Jag har nyligen startat eget inom redovisning och ekonomi och vill använda mina akademiska kunskaper, färdigheter och erfarenheter för att bidra till effektiva ekonomiska processer och stödja mina kunders mål och tillväxt.",
        "about.skills": "Färdigheter",
        "about.skill1": "Analytiska färdigheter",
        "about.skill2": "Noggrannhet",
        "about.skill3": "Kommunikation",
        "about.skill4": "Problemlösning",
        "values.heading": "Våra värderingar",
        "values.trust": "Trygghet",
        "values.care": "Omtanke",
        "values.quality": "Kvalitet",
        "contact.heading": "Kontakta oss",
        "contact.invitation":
          "Tack för att du överväger att anlita mig! Jag ser fram emot möjligheten att arbeta med dig och hjälpa dig att skapa klarhet, stabilitet och struktur i företagets ekonomi.",
        "contact.phoneLabel": "Telefon",
        "contact.emailLabel": "E-post",
        "contact.addressLabel": "Besöksadress",
        "footer.rights": "Alla rättigheter förbehållna."
      },
      lt: {
        "meta.title": "Berifors Redovisning AB — Individualiai pritaikytos apskaitos paslaugos",
        "meta.description":
          "Individualiai pritaikytos apskaitos paslaugos, teikiamos rūpestingai, atsakingai ir kokybiškai. Patikimi finansai. Daugiau laiko jūsų verslui.",
        "a11y.skip": "Pereiti prie turinio",
        "a11y.mainNav": "Pagrindinė navigacija",
        "a11y.footerNav": "Naršymas puslapio apačioje",
        "a11y.home": "Berifors Redovisning AB — į puslapio pradžią",
        "a11y.menuOpen": "Atidaryti meniu",
        "a11y.menuClose": "Uždaryti meniu",
        "a11y.language": "Pasirinkti kalbą",
        "nav.services": "Paslaugos",
        "nav.about": "Apie mus",
        "nav.contact": "Susisiekite",
        "hero.eyebrow": "JŪSŲ APSKAITOS PARTNERIS",
        "hero.title": "Patikimi finansai.",
        "hero.titleEm": "Daugiau laiko jūsų verslui.",
        "hero.lead":
          "Individualiai pritaikytos apskaitos paslaugos, teikiamos rūpestingai, atsakingai ir kokybiškai.",
        "hero.book": "Susitarti dėl susitikimo",
        "hero.services": "Mūsų paslaugos",
        "services.heading": "Kuo galime jums padėti",
        "services.intro":
          "Individualiai pritaikytos profesionalios paslaugos, daug dėmesio skiriant kokybei. Jos skirtos pirmiausia mažoms ir vidutinėms įmonėms.",
        "services.accounting.title": "Apskaita ir finansinės ataskaitos",
        "services.accounting.item1": "Buhalterinės apskaitos tvarkymas",
        "services.accounting.item2": "Finansinių ataskaitų rengimas",
        "services.tax.title": "PVM ir deklaracijos",
        "services.tax.item1": "PVM ir darbdavio mokesčių deklaracijos",
        "services.control.title": "Finansų valdymas ir vidaus kontrolė",
        "services.control.item1": "Finansų valdymas",
        "services.control.item2": "Vidaus kontrolė ir rizikos valdymas",
        "services.software": "Darbas su apskaitos programomis",
        "about.heading": "Dėmesys jūsų finansams.",
        "about.intro":
          "Berifors Redovisning AB – naujai įsteigta apskaitos įmonė, padedanti verslui efektyviau tvarkyti finansus. Teikiame profesionalias, individualiai pritaikytas paslaugas, daug dėmesio skiriame kokybei ir daugiausia dirbame su mažomis bei vidutinėmis įmonėmis.",
        "about.role": "Į verslo poreikius orientuota apskaitos specialistė",
        "about.summary":
          "Neseniai pradėjau savarankišką veiklą apskaitos ir finansų srityje. Noriu pritaikyti akademines žinias, įgūdžius ir patirtį, kad padėčiau klientams efektyviau tvarkyti finansus, siekti užsibrėžtų tikslų ir augti.",
        "about.skills": "Įgūdžiai",
        "about.skill1": "Analitiniai įgūdžiai",
        "about.skill2": "Kruopštumas",
        "about.skill3": "Bendravimas",
        "about.skill4": "Problemų sprendimas",
        "values.heading": "Mūsų vertybės",
        "values.trust": "Patikimumas",
        "values.care": "Rūpestis",
        "values.quality": "Kokybė",
        "contact.heading": "Susisiekite su mumis",
        "contact.invitation":
          "Dėkoju, kad svarstote galimybę pasinaudoti mano apskaitos paslaugomis! Tikiuosi, kad turėsime galimybę bendradarbiauti ir kartu užtikrinti daugiau aiškumo, stabilumo bei tvarkos jūsų įmonės finansuose.",
        "contact.phoneLabel": "Telefonas",
        "contact.emailLabel": "El. paštas",
        "contact.addressLabel": "Adresas",
        "footer.rights": "Visos teisės saugomos."
      },
      en: {
        "meta.title": "Berifors Redovisning AB — Your personal accounting firm",
        "meta.description":
          "Personalised accounting services delivered with care, dedication and a focus on quality. Financial peace of mind. More time for your business.",
        "a11y.skip": "Skip to content",
        "a11y.mainNav": "Main navigation",
        "a11y.footerNav": "Footer navigation",
        "a11y.home": "Berifors Redovisning AB — back to top",
        "a11y.menuOpen": "Open menu",
        "a11y.menuClose": "Close menu",
        "a11y.language": "Choose language",
        "nav.services": "Services",
        "nav.about": "About us",
        "nav.contact": "Contact us",
        "hero.eyebrow": "YOUR PERSONAL ACCOUNTING FIRM",
        "hero.title": "Financial peace of mind.",
        "hero.titleEm": "More time for your business.",
        "hero.lead": "Personalised accounting services delivered with care, dedication and a focus on quality.",
        "hero.book": "Book a meeting",
        "hero.services": "Our services",
        "services.heading": "How we can help",
        "services.intro":
          "Personalised, professional services with a focus on quality, primarily for small and medium-sized businesses.",
        "services.accounting.title": "Accounting and reporting",
        "services.accounting.item1": "Bookkeeping and accounting",
        "services.accounting.item2": "Financial reporting",
        "services.tax.title": "VAT and tax returns",
        "services.tax.item1": "VAT and employer tax returns",
        "services.control.title": "Financial management and internal control",
        "services.control.item1": "Financial management",
        "services.control.item2": "Internal control and risk management",
        "services.software": "Software proficiency",
        "about.heading": "Finance with a personal touch.",
        "about.intro":
          "Berifors Redovisning AB is a newly established accounting firm helping primarily small and medium-sized businesses manage their finances more efficiently through personalised, professional service with a focus on quality.",
        "about.role": "Business-focused accounting professional",
        "about.summary":
          "Having recently started my own business in accounting and finance, I am keen to put my academic knowledge, skills and experience to work, helping clients improve their financial processes, achieve their goals and grow.",
        "about.skills": "Skills",
        "about.skill1": "Analytical skills",
        "about.skill2": "Attention to detail",
        "about.skill3": "Communication",
        "about.skill4": "Problem-solving",
        "values.heading": "Our values",
        "values.trust": "Trust",
        "values.care": "Care",
        "values.quality": "Quality",
        "contact.heading": "Contact us",
        "contact.invitation":
          "Thank you for considering my accounting services! I look forward to the opportunity to work with you and help bring clarity, stability and structure to your business finances.",
        "contact.phoneLabel": "Phone",
        "contact.emailLabel": "Email",
        "contact.addressLabel": "Office address",
        "footer.rights": "All rights reserved."
      }
    }
  };

  Object.freeze(CONTENT.shared.languages);
  Object.freeze(CONTENT.shared["software.names"]);
  Object.freeze(CONTENT.shared["contact.addressLines"]);
  Object.freeze(CONTENT.shared);
  Object.freeze(CONTENT.locales.sv);
  Object.freeze(CONTENT.locales.lt);
  Object.freeze(CONTENT.locales.en);
  Object.freeze(CONTENT.locales);
  Object.freeze(CONTENT);

  global.BERIFORS_CONTENT = CONTENT;
})(typeof window !== "undefined" ? window : globalThis);
