/* Hoofdstukken van het levensboek van meneer Pieters. Antwoorden staan NIET hier (zie data.js, versleuteld). */
window.STATIONS = {
  1: {
    title: "Wie ben ik?", icon: "🧬",
    story: "Hoofdstuk 1 gaat over het karakter en temperament van meneer Pieters. Zijn vrouw schreef op wat ze in hem zag. Maar wat is aangeboren en wat heeft hij in zijn leven geleerd?",
    blocks: [
      { type: "html", html: '<p class="page">Uit het levensboek: <i>"Mijn man is al van jongs af aan snel geïrriteerd. Zijn vader leerde hem dat je je werk altijd netjes afmaakt. Hij is van nature een rustige, trage man. Afspraak is afspraak, dat heeft hij thuis meegekregen."</i></p><p><b>Temperament</b> of <b>karakter</b>?</p>' },
      { type: "select", label: "Hij is al van jongs af aan snel geïrriteerd en reageert fel.", options: ["Temperament", "Karakter"] },
      { type: "select", label: "Hij maakt zijn werk altijd netjes af. Dat leerde hij van zijn vader.", options: ["Temperament", "Karakter"] },
      { type: "select", label: "Hij heeft van nature een rustig, traag tempo.", options: ["Temperament", "Karakter"] },
      { type: "select", label: "Hij vindt dat je afspraken nakomt. Dat kreeg hij thuis mee.", options: ["Temperament", "Karakter"] },
      { type: "mc", label: "⚖️ Waardenvraag: meneer Pieters zegt: 'Ik heb nog nooit iemand om hulp hoeven vragen.' Welke waarde zit hier waarschijnlijk achter?",
        options: ["Gezelligheid", "Zelfstandigheid", "Avontuur", "Rechtvaardigheid"] }
    ],
    hints: [
      "Temperament is aangeboren: hoe je van nature reageert. Karakter wordt gevormd door opvoeding en ervaring.",
      "Let op de woorden 'van jongs af aan' en 'van nature' tegenover 'leerde hem' en 'meegekregen'."
    ],
    uitleg: "Temperament is aangeboren (bijvoorbeeld snel geprikkeld of juist rustig). Karakter ontstaat door opvoeding, omgeving en ervaring. Achter zijn moeite met hulp vragen zit de waarde zelfstandigheid. Dat helpt je begrijpen waarom afhankelijk zijn van zorg zo zwaar voor hem is."
  },
  2: {
    title: "Wat anderen over mij zeggen", icon: "🗣️",
    story: "In de overdracht praten collega's over meneer Pieters. Hoofdstuk 2 laat zien hoe anderen hem zien, en waar dat beeld niet klopt.",
    blocks: [
      { type: "html", html: '<p><b>Vink alle uitspraken aan die hokjesdenken of een vooroordeel zijn.</b></p>' },
      { type: "check", label: "'Hij is 79, die leert toch geen nieuwe ademhalingstechniek meer.'" },
      { type: "check", label: "'Hij zat vanmiddag alleen op zijn kamer. Ik heb gevraagd of hij dat prettig vond.'" },
      { type: "check", label: "'Mannen van die generatie praten niet over verdriet, dus daar hoeven we niet naar te vragen.'" },
      { type: "check", label: "'Hij was na de fysiotherapie kortademig en moest twee keer rusten.'" },
      { type: "check", label: "'COPD-patiënten zijn altijd lastig en klagen veel.'" },
      { type: "mc", label: "Meneer Pieters laadt op als hij alleen een boek leest. De drukke huiskamer vindt hij vermoeiend. Hij is waarschijnlijk meer…",
        options: ["Introvert", "Extravert", "Ambivert"] },
      { type: "mc", label: "⚖️ Waardenvraag: welke waarde schend je het meest met hokjesdenken?",
        options: ["Veiligheid", "Efficiëntie", "Respect voor de unieke persoon", "Gehoorzaamheid"] }
    ],
    hints: [
      "Een observatie beschrijft wat je ziet of hoort. Een vooroordeel zegt iets over een hele groep, zoals ouderen, mannen of COPD-patiënten.",
      "Er zijn 3 vooroordelen. Introverte mensen krijgen energie van tijd alleen."
    ],
    uitleg: "Hokjesdenken is iemand beoordelen vanuit een groep (leeftijd, geslacht, ziekte) in plaats van als persoon. Daarmee mis je wat iemand écht nodig heeft. Houd observatie en interpretatie uit elkaar en vraag het de cliënt zelf."
  },
  3: {
    title: "Mijn persoonlijkheid", icon: "🧩",
    story: "In hoofdstuk 3 beschreef zijn vrouw zijn persoonlijkheid. Koppel elke beschrijving aan een dimensie van de Big Five (OCEAN).",
    blocks: [
      { type: "select", label: "Hij houdt van vaste tijden en legt zijn inhalers elke avond precies klaar.", options: ["Openheid", "Consciëntieusheid", "Extraversie", "Meegaandheid", "Neuroticisme"] },
      { type: "select", label: "Hij piekert veel en raakt in paniek als hij benauwd wordt.", options: ["Openheid", "Consciëntieusheid", "Extraversie", "Meegaandheid", "Neuroticisme"] },
      { type: "select", label: "Hij wil geen nieuwe activiteiten proberen: 'Doe maar wat ik ken.'", options: ["Openheid", "Consciëntieusheid", "Extraversie", "Meegaandheid", "Neuroticisme"] },
      { type: "select", label: "Hij werkt goed mee met de fysiotherapeut en is vriendelijk tegen iedereen.", options: ["Openheid", "Consciëntieusheid", "Extraversie", "Meegaandheid", "Neuroticisme"] },
      { type: "select", label: "Hij gaat niet naar groepsactiviteiten en praat liever één op één.", options: ["Openheid", "Consciëntieusheid", "Extraversie", "Meegaandheid", "Neuroticisme"] },
      { type: "mc", label: "Waarom gebruik je de Big Five niet als 'hokje'?",
        options: ["Omdat de test niet betrouwbaar is", "Omdat iedereen op elke schaal een positie heeft: het zijn gradaties, geen vaste types", "Omdat ouderen geen persoonlijkheid meer ontwikkelen", "Omdat alleen een psycholoog hem mag gebruiken"] }
    ],
    hints: [
      "OCEAN: Openheid (nieuwsgierig ↔ vertrouwd), Consciëntieusheid (planmatig ↔ flexibel), Extraversie (sociaal ↔ teruggetrokken), Meegaandheid (coöperatief ↔ kritisch), Neuroticisme (stressgevoelig ↔ stabiel).",
      "Elke dimensie gebruik je precies één keer. Laag scoren op een dimensie hoort ook bij die dimensie."
    ],
    uitleg: "De Big Five beschrijft vijf dimensies waarop iedereen ergens scoort. Hoog of laag is niet goed of fout. Weet je dat meneer Pieters hoog scoort op neuroticisme, dan blijf je extra rustig bij benauwdheid en leg je stap voor stap uit wat je doet."
  },
  4: {
    title: "Wie ik was en wie ik ben", icon: "🏠",
    story: "Hoofdstuk 4 gaat over zijn identiteit. Door het verlies van zijn vrouw, zijn huis en zijn gezondheid wankelen veel bouwstenen. Welke bouwsteen hoort bij welke situatie?",
    blocks: [
      { type: "select", label: "Door zijn benauwdheid kan hij niet meer zelf lopen en zich wassen.", options: ["Lichamelijkheid", "Bezit, eigendom", "Plaatselijke afkomst", "Lidmaatschap van groepen", "Godsdienst"] },
      { type: "select", label: "Bij de verhuizing moest hij zijn huis en de meeste spullen achterlaten.", options: ["Lichamelijkheid", "Bezit, eigendom", "Plaatselijke afkomst", "Lidmaatschap van groepen", "Godsdienst"] },
      { type: "select", label: "Hij woont niet meer in zijn eigen dorp, maar in een verpleeghuis ver weg.", options: ["Lichamelijkheid", "Bezit, eigendom", "Plaatselijke afkomst", "Lidmaatschap van groepen", "Godsdienst"] },
      { type: "select", label: "Hij kan niet meer naar zijn biljartclub.", options: ["Lichamelijkheid", "Bezit, eigendom", "Plaatselijke afkomst", "Lidmaatschap van groepen", "Godsdienst"] },
      { type: "select", label: "Hij bidt elke avond, zoals hij altijd met zijn vrouw deed.", options: ["Lichamelijkheid", "Bezit, eigendom", "Plaatselijke afkomst", "Lidmaatschap van groepen", "Godsdienst"] },
      { type: "mc", label: "⚖️ Welke zorgactie ondersteunt zijn identiteit het best?",
        options: ["Zijn kamer standaard inrichten, dat is hygiënischer", "Niet over zijn vrouw praten om verdriet te voorkomen", "Samen met hem vertrouwde spullen en foto's een plek geven op zijn kamer", "Hem verplicht laten meedoen aan alle activiteiten"] }
    ],
    hints: [
      "Identiteit bestaat uit 12 bouwstenen, zoals lichamelijkheid, bezit, plaatselijke afkomst, lidmaatschap van groepen en godsdienst.",
      "Elke bouwsteen gebruik je precies één keer. Een club is een groep."
    ],
    uitleg: "Ziekte, verlies en verhuizing raken meerdere bouwstenen van iemands identiteit tegelijk. Als zorgverlener kun je bouwstenen helpen herstellen: vertrouwde spullen, rituelen zoals bidden, contact met oude groepen en ruimte om over zijn vrouw te praten."
  },
  5: {
    title: "Wat mij drijft", icon: "🔥",
    story: "Hoofdstuk 5 gaat over motivatie. Het team wil dat meneer Pieters gemotiveerd blijft voor zijn revalidatie. Welke basisbehoefte uit de zelfdeterminatietheorie ondersteunt elke actie?",
    blocks: [
      { type: "select", label: "Hij mag zelf kiezen of hij zijn ademhalingsoefeningen 's ochtends of 's middags doet.", options: ["Autonomie", "Competentie", "Verbondenheid"] },
      { type: "select", label: "Na elke week fysiotherapie laat je hem zien hoeveel meter verder hij kan lopen.", options: ["Autonomie", "Competentie", "Verbondenheid"] },
      { type: "select", label: "Je regelt dat zijn oude vriend elke dinsdag op bezoek kan komen.", options: ["Autonomie", "Competentie", "Verbondenheid"] },
      { type: "select", label: "Hij krijgt eerst een kleine, haalbare oefening, zodat het hem lukt.", options: ["Autonomie", "Competentie", "Verbondenheid"] },
      { type: "mc", label: "Een collega zegt: 'Pieters is gewoon niet gemotiveerd.' Wat is de professionele reactie?",
        options: ["'Klopt, dan stoppen we met de revalidatie.'", "'\u201CNiet gemotiveerd\u201D is een interpretatie. Laten we vragen wat erachter zit, zoals vermoeidheid, angst of rouw.'", "'Dan geven we hem een beloning als hij meedoet.'", "'Dan laten we de fysiotherapeut hem streng toespreken.'"] }
    ],
    hints: [
      "Autonomie = zelf kiezen. Competentie = ervaren dat het lukt. Verbondenheid = contact met anderen.",
      "Twee acties horen bij competentie."
    ],
    uitleg: "Volgens de zelfdeterminatietheorie groeit motivatie als drie basisbehoeften vervuld zijn: autonomie, competentie en verbondenheid. 'Ongemotiveerd' is een interpretatie. Achter gedrag kunnen vermoeidheid, angst, rouw of eerdere ervaringen zitten."
  },
  6: {
    title: "Hoe ik mezelf zie", icon: "🪞",
    story: "In hoofdstuk 6 staan uitspraken van meneer Pieters zelf. Gaan ze over zijn huidige zelfbeeld of over zijn ideale zelfbeeld?",
    blocks: [
      { type: "select", label: "'Ik ben een oude, nutteloze man geworden.'", options: ["Zelfbeeld (nu)", "Ideaal zelfbeeld (gewenst)"] },
      { type: "select", label: "'Ik wil weer zelf naar de tuin kunnen lopen.'", options: ["Zelfbeeld (nu)", "Ideaal zelfbeeld (gewenst)"] },
      { type: "select", label: "'Ik ben een last voor de zusters.'", options: ["Zelfbeeld (nu)", "Ideaal zelfbeeld (gewenst)"] },
      { type: "select", label: "'Ik wil de man zijn waar mijn vrouw trots op zou zijn.'", options: ["Zelfbeeld (nu)", "Ideaal zelfbeeld (gewenst)"] },
      { type: "mc", label: "Welke vraag past het best om met hem in gesprek te gaan?",
        options: ["'Waarom bent u toch zo negatief?'", "'Hoe ziet u zichzelf nu, en hoe zou u zichzelf willen zien?'", "'U moet gewoon wat positiever denken.'", "'Zal ik u opbeuren met een grapje?'"] }
    ],
    hints: [
      "Zelfbeeld = hoe iemand zichzelf nú ziet. Ideaal zelfbeeld = wie iemand graag zou willen zijn.",
      "Uitspraken met 'ik wil' gaan over het gewenste beeld."
    ],
    uitleg: "Een grote afstand tussen zelfbeeld en ideaal zelfbeeld kan somberheid en schaamte geven, maar ook richting en motivatie. Vraag zonder oordeel hoe hij zichzelf ziet. Gebruik zijn ideaal ('zelf naar de tuin lopen') als haalbaar revalidatiedoel."
  },
  7: {
    title: "Wat ik belangrijk vind", icon: "⚖️",
    story: "Hoofdstuk 7 is het hart van het levensboek: zijn waarden en normen. Achter elke gewoonte van meneer Pieters zit een waarde. Welke?",
    blocks: [
      { type: "select", label: "Norm: hij wil om 7.00 uur opstaan en zich zelf scheren.", options: ["Zelfstandigheid", "Privacy", "Eerlijkheid", "Betrouwbaarheid"] },
      { type: "select", label: "Norm: hij staat erop dat je klopt voordat je binnenkomt.", options: ["Zelfstandigheid", "Privacy", "Eerlijkheid", "Betrouwbaarheid"] },
      { type: "select", label: "Norm: hij wil dat je eerlijk zegt hoe het met zijn longen gaat.", options: ["Zelfstandigheid", "Privacy", "Eerlijkheid", "Betrouwbaarheid"] },
      { type: "select", label: "Norm: hij vindt dat je een afspraak die je maakt ook nakomt.", options: ["Zelfstandigheid", "Privacy", "Eerlijkheid", "Betrouwbaarheid"] },
      { type: "mc", label: "Welke van deze is een NORM, en geen waarde?",
        options: ["Respect", "Autonomie", "Eerst toestemming vragen voordat je een cliënt aanraakt", "Veiligheid"] },
      { type: "mc", label: "Meneer Pieters wil zijn ademhalingsoefeningen vandaag overslaan, omdat hij moe en verdrietig is. Welke twee waarden botsen?",
        options: ["Privacy en eerlijkheid", "Autonomie en weldoen", "Rechtvaardigheid en hygiëne", "Gezelligheid en veiligheid"] }
    ],
    hints: [
      "Waarde = een ideaal dat richting geeft. Norm = een concrete gedragsregel die uit een waarde volgt.",
      "Zelf beslissen (autonomie) staat tegenover bijdragen aan zijn welzijn (weldoen)."
    ],
    uitleg: "Waarden (zoals autonomie, privacy en eerlijkheid) worden zichtbaar in normen: concrete gedragsregels. Botsen waarden, zoals autonomie en weldoen, dan zoek je samen met de cliënt naar een afweging. Vraag: 'Wat is voor u belangrijk, en wat verwacht u van de zorg?'"
  },
  8: {
    title: "Mijn wens", icon: "🌹",
    story: "Het laatste hoofdstuk. Over een week is het precies een jaar geleden dat zijn vrouw overleed. Meneer Pieters wil die dag alleen naar haar graf, ongeveer 1 km verderop, met zijn rollator. Het team vindt dat te riskant, omdat hij snel benauwd en moe wordt. Los dit ethische dilemma op met het stappenplan.",
    blocks: [
      { type: "html", html: '<p><b>Zet de 6 stappen van het stappenplan in de goede volgorde.</b></p>' },
      { type: "select", label: "Stap 1", options: ["Neem een beslissing", "Evalueer de beslissing", "Formuleer het ethische dilemma", "Voer de beslissing uit", "Verzamel oplossingen", "Verzamel de feiten en vraag collega's om hulp"] },
      { type: "select", label: "Stap 2", options: ["Neem een beslissing", "Evalueer de beslissing", "Formuleer het ethische dilemma", "Voer de beslissing uit", "Verzamel oplossingen", "Verzamel de feiten en vraag collega's om hulp"] },
      { type: "select", label: "Stap 3", options: ["Neem een beslissing", "Evalueer de beslissing", "Formuleer het ethische dilemma", "Voer de beslissing uit", "Verzamel oplossingen", "Verzamel de feiten en vraag collega's om hulp"] },
      { type: "select", label: "Stap 4", options: ["Neem een beslissing", "Evalueer de beslissing", "Formuleer het ethische dilemma", "Voer de beslissing uit", "Verzamel oplossingen", "Verzamel de feiten en vraag collega's om hulp"] },
      { type: "select", label: "Stap 5", options: ["Neem een beslissing", "Evalueer de beslissing", "Formuleer het ethische dilemma", "Voer de beslissing uit", "Verzamel oplossingen", "Verzamel de feiten en vraag collega's om hulp"] },
      { type: "select", label: "Stap 6", options: ["Neem een beslissing", "Evalueer de beslissing", "Formuleer het ethische dilemma", "Voer de beslissing uit", "Verzamel oplossingen", "Verzamel de feiten en vraag collega's om hulp"] },
      { type: "mc", label: "Welke oplossing is het meest menswaardig?",
        options: ["Verbieden: het is te gevaarlijk", "Hem alleen laten gaan: het is zijn keuze", "Samen met hem een plan maken: een vriend of vrijwilliger loopt mee, een rolstoel voor de terugweg en een telefoon mee", "Het uitstellen tot hij beter is"] },
      { type: "mc", label: "Welke vraag hoort NIET bij de vijfstappentest?",
        options: ["Is de beslissing wettig?", "Berokken ik iemand schade?", "Is dit de snelste oplossing voor het team?", "Kan ik leven met mijn beslissing?"] }
    ],
    hints: [
      "Je begint met het probleem helder krijgen en eindigt met terugkijken.",
      "Eerst feiten verzamelen, dán oplossingen bedenken, dán kiezen en pas daarna uitvoeren."
    ],
    uitleg: "Het stappenplan: 1) formuleer het dilemma, 2) verzamel feiten en vraag collega's om hulp, 3) verzamel oplossingen, 4) neem een beslissing, 5) voer uit, 6) evalueer. Kies de menswaardigste oplossing die past bij je beroepscode en je geweten. Een verbod schaadt zijn autonomie, alleen gaan schaadt zijn veiligheid. Samen een plan maken doet recht aan allebei."
  }
};
