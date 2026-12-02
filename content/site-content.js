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
          "Personlig och professionell service med fokus på kvalitet, främst för små och medelstora företag.",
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
          "Berifors Redovisning AB är ett nystartat företag som hjälper företag att effektivisera sin ekonomi genom personlig och professionell service med fokus på kvalitet, främst inriktat på små och medelstora företag.",
        "about.role": "Affärsinriktad redovisningsekonom",
        "about.summary":
          "Som nystartad företagare inom redovisning och ekonomi är jag entusiastisk och motiverad att använda mina akademiska kunskaper, färdigheter och erfarenheter för att bidra till effektiva ekonomiska processer samt stödja kundens mål och tillväxt.",
        "about.skills": "Färdigheter",
        "about.skill1": "Analytiska färdigheter",
        "about.skill2": "Detaljorientering",
        "about.skill3": "Kommunikation",
        "about.skill4": "Problemlösning",
        "values.heading": "Våra värderingar",
        "values.trust": "Trygghet",
        "values.care": "Omtanke",
        "values.quality": "Kvalitet",
        "contact.heading": "Kontakta oss",
        "contact.invitation":
          "Tack för att du överväger mina redovisningstjänster! Jag ser fram emot möjligheten att arbeta med dig och hjälpa dig att skapa klarhet, stabilitet och struktur i din företagsekonomi.",
        "contact.phoneLabel": "Telefon",
        "contact.emailLabel": "E-post",
        "contact.addressLabel": "Besöksadress",
        "footer.rights": "Alla rättigheter förbehållna."
      },
      lt: {
        "meta.title": "Berifors Redovisning AB — Asmeninės apskaitos paslaugos",
        "meta.description":
          "Asmeninės apskaitos paslaugos su rūpesčiu, atsidavimu ir dėmesiu kokybei. Patikimi finansai. Daugiau laiko jūsų verslui.",
        "a11y.skip": "Pereiti prie turinio",
        "a11y.mainNav": "Pagrindinė navigacija",
        "a11y.footerNav": "Poraštės navigacija",
        "a11y.home": "Berifors Redovisning AB — į puslapio pradžią",
        "a11y.menuOpen": "Atverti meniu",
        "a11y.menuClose": "Uždaryti meniu",
        "a11y.language": "Pasirinkti kalbą",
        "nav.services": "Paslaugos",
        "nav.about": "Apie mus",
        "nav.contact": "Susisiekite",
        "hero.eyebrow": "JŪSŲ ASMENINĖ APSKAITOS ĮMONĖ",
        "hero.title": "Patikimi finansai.",
        "hero.titleEm": "Daugiau laiko jūsų verslui.",
        "hero.lead":
          "Asmeninės apskaitos paslaugos su rūpesčiu, atsidavimu ir dėmesiu kokybei.",
        "hero.book": "Susitarkime dėl susitikimo",
        "hero.services": "Mūsų paslaugos",
        "services.heading": "Kuo galime jums padėti",
        "services.intro":
          "Asmeninės ir profesionalios paslaugos, daug dėmesio skiriant kokybei, pirmiausia mažoms ir vidutinėms įmonėms.",
        "services.accounting.title": "Apskaita ir ataskaitos",
        "services.accounting.item1": "Buhalterinė ir finansinė apskaita",
        "services.accounting.item2": "Finansinių ataskaitų rengimas",
        "services.tax.title": "PVM ir deklaracijos",
        "services.tax.item1": "PVM ir darbdavio deklaracijos",
        "services.control.title": "Finansų valdymas ir vidaus kontrolė",
        "services.control.item1": "Finansų valdymas",
        "services.control.item2": "Vidaus kontrolė ir rizikos valdymas",
        "services.software": "Darbas su apskaitos sistemomis",
        "about.heading": "Finansai su rūpesčiu.",
        "about.intro":
          "Berifors Redovisning AB – naujai įsteigta įmonė, padedanti verslui efektyviau valdyti finansus teikiant asmenines ir profesionalias paslaugas, daug dėmesio skiriant kokybei. Pirmiausia dirbame su mažomis ir vidutinėmis įmonėmis.",
        "about.role": "Į verslą orientuota apskaitos specialistė",
        "about.summary":
          "Kaip neseniai veiklą pradėjusi apskaitos ir finansų srities verslininkė, esu entuziastinga ir motyvuota pritaikyti akademines žinias, įgūdžius ir patirtį, kad padėčiau užtikrinti veiksmingus finansinius procesus bei prisidėčiau prie klientų tikslų įgyvendinimo ir augimo.",
        "about.skills": "Įgūdžiai",
        "about.skill1": "Analitiniai įgūdžiai",
        "about.skill2": "Atidumas detalėms",
        "about.skill3": "Bendravimas",
        "about.skill4": "Problemų sprendimas",
        "values.heading": "Mūsų vertybės",
        "values.trust": "Patikimumas",
        "values.care": "Rūpestis",
        "values.quality": "Kokybė",
        "contact.heading": "Susisiekite su mumis",
        "contact.invitation":
          "Dėkoju, kad svarstote galimybę pasinaudoti mano apskaitos paslaugomis! Laukiu galimybės dirbti su jumis ir padėti užtikrinti aiškumą, stabilumą bei tvarką jūsų įmonės finansuose.",
        "contact.phoneLabel": "Telefonas",
        "contact.emailLabel": "El. paštas",
        "contact.addressLabel": "Biuro adresas",
        "footer.rights": "Visos teisės saugomos."
      },
      en: {
        "meta.title": "Berifors Redovisning AB — Your personal accounting firm",
        "meta.description":
          "Personal accounting with care, dedication and quality. Financial peace of mind. More time for your business.",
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
        "hero.lead": "Personal accounting with care, dedication and quality.",
        "hero.book": "Book a meeting",
        "hero.services": "Our services",
        "services.heading": "How we can help",
        "services.intro":
          "Personal, professional service with a focus on quality, primarily for small and medium-sized businesses.",
        "services.accounting.title": "Accounting and reporting",
        "services.accounting.item1": "Bookkeeping and accounting",
        "services.accounting.item2": "Financial reporting",
        "services.tax.title": "VAT and declarations",
        "services.tax.item1": "VAT and employer declarations",
        "services.control.title": "Financial management and internal control",
        "services.control.item1": "Financial management",
        "services.control.item2": "Internal control and risk management",
        "services.software": "Software skills",
        "about.heading": "Finance with care.",
        "about.intro":
          "Berifors Redovisning AB is a newly established firm helping businesses streamline their finances through personal, professional service focused on quality, primarily serving small and medium-sized businesses.",
        "about.role": "Business-oriented accounting professional",
        "about.summary":
          "As a new business owner in accounting and finance, I am enthusiastic and motivated to apply my academic knowledge, skills and experience to help create efficient financial processes and support clients’ goals and growth.",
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
        "contact.addressLabel": "Visiting address",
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
