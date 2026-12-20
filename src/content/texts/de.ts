/*
  ТЕКСТИ САЙТУ НІМЕЦЬКОЮ. Будова — як в основному файлі uk.ts, пояснення до кожного тексту — там.
  Змінюйте лише те, що в лапках.
*/

import type { PluralForms } from '../../utils/countdown';
import type { Texts } from '../../utils/i18n';

/* ---------- Загальне ---------- */

export const site = {
  name: 'Von den Karpaten nach Seoul',
  nameAccents: ['Karpaten', 'Seoul'],
  title: 'Von den Karpaten nach Seoul — die Pilgerreise der Jugend von Uschhorod zum Weltjugendtag 2027',
  description:
    'Jugendliche der neokatechumenalen Gemeinschaften Uschhorods sammeln Spenden für die Pilgerreise zum Weltjugendtag in Seoul (3.–8. August 2027). So können Sie helfen.',
  shareTitle: 'Pilgerreise der Jugend von Uschhorod zum WJT 2027',
  shareDescription: 'Seoul, 3.–8. August 2027. Unterstützen Sie unsere Reise.',
  helpButton: 'Helfen',
  giftsButton: 'Geschenke',
  homeLabel: 'zum Seitenanfang',
  skipLink: 'Zum Inhalt springen',
  newTab: '(öffnet in einem neuen Tab)',
  menu: {
    label: 'Hauptmenü',
    open: 'Menü öffnen',
    close: 'Menü schließen',
  },
  languages: 'Sprache der Website',
};

export const nav = [
  { label: 'Wer wir sind', href: '#about' },
  { label: 'Die Reise', href: '#wyd' },
  { label: 'Wie Sie helfen können', href: '#help' },
  { label: 'Dank', href: '#thanks' },
  { label: 'Kontakt', href: '#contacts' },
];

/* ---------- 1. Заголовок і вступ ---------- */

export const hero = {
  eventLine: ['Pilgerreise 2027', 'Seoul', '3.–8. August'],
  lead: 'Wir sammeln Spenden für unsere Pilgerreise nach Seoul im August 2027. Diese Reise beginnt schon heute, und wir laden Sie ein, Teil unserer Mission zu werden: Ihre Unterstützung macht diese Reise möglich, und wir tragen Ihre Anliegen dankbar mit nach Südkorea.',
  note: 'Mehr über die Veranstaltung selbst erfahren Sie auf der [offiziellen Website des Weltjugendtags 2027](https://wydseoul.org/en). Bitte beachten Sie: Dies ist die Website unserer Jugendgruppe und keine offizielle Seite der Veranstaltung.',
  buttons: {
    help: 'Wie Sie helfen können',
    about: 'Wer wir sind',
    wyd: 'Was ist der Weltjugendtag',
  },
  sticker: ['Seoul', '2027'],

  countdown: {
    title: 'Bis zum Treffen in Seoul bleiben',
    done: 'Das Treffen in Seoul hat begonnen. Danke an alle, die uns geholfen haben, hierherzukommen!',
    units: {
      days: { one: 'Tag', other: 'Tage' },
      hours: { one: 'Stunde', other: 'Stunden' },
      minutes: { one: 'Minute', other: 'Minuten' },
      seconds: { one: 'Sekunde', other: 'Sekunden' },
    } as Record<'days' | 'hours' | 'minutes' | 'seconds', PluralForms>,
  },
};

/* ---------- 2. Хто ми ---------- */

export const about = {
  eyebrow: 'Wer wir sind',
  title: 'Eine Gemeinschaft, in der wir Christus begegnen',
  text: 'Wir sind die Jugendlichen der neokatechumenalen Gemeinschaften von Uschhorod. Wir haben die Einladung von Papst Leo XIV. angenommen, nach Seoul aufzubrechen. Für uns ist diese Pilgerreise ein sehr ernster Moment der Begegnung mit Gott selbst. Wir möchten Licht für unsere Berufung und unsere Sendung empfangen, was in dieser Zeit so vieler Ängste und Unsicherheiten für uns entscheidend ist.',
  note: 'Mehr über diesen Weg der christlichen Initiation erfahren Sie auf der [offiziellen Website des Neokatechumenalen Weges](https://neocatechumenaleiter.org/de/).',

  video: {
    title: 'Die Einladung von Papst Leo\u00a0XIV.',
    text: 'Videobotschaft des Heiligen Vaters an die Jugendlichen zum Start der Anmeldung für den Weltjugendtag in Seoul.',
    play: 'Video ansehen',
  },

  organizer: {
    eyebrow: 'Organisator der Spendenaktion',
    name: 'Campomar Hernando Francisco Javier',
    text: 'Koordiniert die Spendenaktion. Bei Fragen wenden Sie sich gerne an ihn: die Kontaktdaten finden Sie im Abschnitt „Kontakt“.',
    link: 'Zu den Kontakten',
  },

  gallery: {
    title: 'Unsere Fotos',
    hint: 'Klicken Sie auf ein Foto, um es zu vergrößern.',
  },
};

/* ---------- 3. Що таке Всесвітній день молоді ---------- */

export const wyd = {
  eyebrow: 'Die Reise',
  title: 'Was ist der Weltjugendtag',
  text: [
    'Der Weltjugendtag (WJT) ist eine große internationale Wallfahrt, die Papst Johannes Paul II. 1985 ins Leben gerufen hat. Es ist die Zeit, in der die Kirche junge Menschen aus aller Welt zusammen mit dem Nachfolger Petri (dem Papst) versammelt, um sie durch das Hören des Wortes, das gemeinsame Gebet und die Eucharistie im Glauben zu stärken. Nach Lissabon (2023) ist die nächste Station Seoul (Südkorea) im August 2027.',
  ],
  facts: [
    { label: 'Wo', value: 'Seoul, Südkorea' },
    { label: 'Wann', value: '3.–8. August 2027' },
  ],

  why: {
    title: 'Warum das für uns wichtig ist',
    items: [
      {
        title: 'Licht für unser Leben empfangen',
        text: 'Wir leben in einer Zeit des Krieges, der Ungewissheit und der Herausforderungen. Gerade in solchen Zeiten ist es besonders wichtig, die Hoffnung nicht zu verlieren.',
      },
      {
        title: 'Unsere Berufung entdecken',
        text: 'Jeder von uns sucht Antworten auf wichtige Fragen: Wer bin ich? Wofür lebe ich? Welchen Platz hat Gott in dieser Welt für mich vorbereitet?',
      },
      {
        title: 'Von der Ukraine erzählen',
        text: 'Wir nehmen Transkarpatien und die Ukraine mit nach Seoul – und unser Gebet um Frieden. Wir möchten Zeugnis davon geben, dass Gott uns nicht verlässt und dass das Leben selbst mitten im Leid einen Sinn hat und die Hoffnung nicht stirbt.',
      },
      {
        title: 'Zurückkehren und das Empfangene weitergeben',
        text: 'Ein solcher Weg verändert uns. Was wir dort empfangen, möchten wir mit nach Hause nehmen und mit unseren Familien, Gemeinden und unserer Stadt teilen.',
      },
    ],
  },

  cost: {
    title: 'Was das kostet',
    prefix: 'etwa',
    value: '2.000 €',
    label: 'pro Person',
    includesTitle: 'Woraus sich der Betrag zusammensetzt',
    includes: ['Flug', 'Unterkunft', 'Anmeldung', 'Visum', 'Verpflegung'],
    text: [
      'Für Schülerinnen, Schüler und Studierende ist das sehr viel Geld. Viele Familien können eine solche Reise nicht allein bezahlen.',
      'Deshalb sammeln wir gemeinsam. Alles, was zusammenkommt, verringert den Eigenanteil jedes Teilnehmers.',
    ],
  },
};

/* ---------- 4. Як допомогти ---------- */

export const help = {
  eyebrow: 'Unterstützung',
  title: 'Wie Sie uns helfen können, nach Seoul zu kommen',
  text: [
    'Es gibt keine Zielsumme, und es gibt keine Spende, die „zu klein“ wäre. Jede Hrywnja ist ein Baustein unseres Weges nach Seoul.',
    'Die Spendenaktion läuft bis zum 20. Dezember 2026. Der Spendenzeitraum kann bei Bedarf verlängert werden; die entsprechenden Informationen werden dann aktualisiert. Nach der Reise veröffentlichen wir auf dieser Website einen Bericht: wie viel wir gesammelt haben, wofür wir es ausgegeben haben und wie wir einen eventuellen Restbetrag verwendet haben.',
    '**Spenden nehmen wir ausschließlich in bar bei einem persönlichen Treffen entgegen, überall in Transkarpatien.** Wir freuen uns, Ihnen persönlich danken zu können.',
  ],
  button: 'Kontakt aufnehmen',

  steps: {
    title: 'So läuft es ab',
    items: [
      {
        title: 'Nehmen Sie Kontakt auf',
        text: 'Rufen Sie an oder schreiben Sie über den Messenger Ihrer Wahl. Die Kontaktdaten finden Sie weiter unten auf dieser Seite.',
      },
      {
        title: 'Wir vereinbaren ein Treffen',
        text: 'Wir treffen uns dort, wo es Ihnen passt, überall in Transkarpatien.',
      },
      {
        title: 'Übergeben Sie Ihre Spende',
        text: 'Sie übergeben Ihre Spende in bar, wir tragen sie auf dem Abschnitt der Karte ein, und Sie erhalten eine Pilgerkarte.',
      },
    ],
    stub: 'Auf dem Abschnitt der Karte notieren wir Ihren Namen, Ihre Telefonnummer, den Betrag und das Datum. Der Abschnitt bleibt bei uns – so behalten wir den Überblick über die Spenden. Ihre Telefonnummer brauchen wir nur, um Sie zum Dankesabend einzuladen; danach löschen wir sie.',
    notice:
      'Auf dieser Website stehen keine Karten- oder Kontonummern, und das wird auch so bleiben. Mit Unterstützern im Ausland sprechen wir alles persönlich ab. Wenn Sie unsicher sind, ob eine Nachricht wirklich von uns stammt, fragen Sie über die Kontakte unten nach.',
  },

  fundraising: {
    eyebrow: 'Wir bitten nicht nur',
    title: 'Wie wir selbst Geld sammeln',
    lead: 'Wir warten nicht darauf, dass andere alles für uns tun. Wir arbeiten selbst dafür, dass diese Reise zustande kommt.',
    events: [
      {
        title: 'Benefizkonzert',
        text: 'Wir singen und spielen für alle, die uns unterstützen möchten.',
        note: 'Dankesabend: 1. Januar 2027 um 19:45 Uhr, griechisch-katholische Kathedrale der Kreuzerhöhung in Uschhorod.',
      },
      {
        title: 'Märkte',
        text: 'Wir verkaufen Dinge, die wir selbst gemacht haben.',
        note: 'Termine und Orte der Märkte geben wir später bekannt.',
      },
    ],
  },

  other: {
    title: 'Andere Möglichkeiten zu helfen',
    items: [
      {
        title: 'Kommen Sie zum Konzert oder zum Markt',
        text: 'Hören Sie uns singen oder kaufen Sie etwas, das wir selbst gemacht haben.',
      },
      {
        title: 'Teilen Sie die Website',
        text: 'Schicken Sie den Link an Freunde und Familie. Je mehr Menschen von uns erfahren, desto besser.',
      },
      {
        title: 'Helfen Sie bei der Organisation',
        text: 'Haben Sie einen Saal, Technik oder eine gute Idee für eine Veranstaltung? Schreiben Sie uns.',
      },
    ],
  },
};

/* ---------- 5. Наша подяка ---------- */

export const thanks = {
  eyebrow: 'Unser Dank',
  title: 'Gemeinsam aufbrechen: die Pilgerkarte',
  intro: 'Wir wollen nicht einfach nur um Hilfe bitten: Wir möchten unsere Freude mit Ihnen teilen.',
  text: 'Allen, die unseren Weg mit einer Spende ab 200 UAH (etwa 4 €) unterstützen, schenken wir eine **Pilgerkarte**. Sie ist das Zeichen dafür, dass Sie geistlich mit uns unterwegs sind.',
  rule: 'Je 200 UAH Spende eine Karte',
  evening:
    'Sobald wir unsere Spendenaktion abgeschlossen haben, laden wir alle, die uns unterstützt haben, zum **Dankesabend** ein – unserem Benefizkonzert, das am 1. Januar 2027 um 19:45 Uhr in der griechisch-katholischen Kathedrale der Kreuzerhöhung in Uschhorod stattfinden wird. Die Ergebnisse der Spendenaktion veröffentlichen wir auf dieser Website.',
  mockup: {
    thanks: 'Danke!',
    note: 'Hier kommt das Design der Karte hin!',
    alt: 'Pilgerkarte',
    open: 'Vergrößern',
  },
};

/* ---------- 5а. Подарунки від благодійників ---------- */

export const gifts = {
  eyebrow: 'Geschenke',
  title: 'Geschenke von unseren Unterstützern und Wohltätern',
  intro: 'Dank der Unterstützung unserer Sponsoren und Wohltäter haben wir ganz besondere Geschenke erhalten:',
  items: {
    vacuum: 'Saugroboter',
    projector: 'Projektor',
    more: 'Und weitere schöne Überraschungen',
  },
  text:
    'Jedes dieser Geschenke steht für die Großzügigkeit von Menschen und Unternehmen, die an unsere Initiative glauben und uns helfen, unserem Ziel näherzukommen – der Reise junger Menschen nach Seoul. Diese Geschenke wurden am 20. Dezember 2026 offline bei einem Treffen der jungen Menschen, die an der Verteilung der Pilgerkarten beteiligt waren, unter ihnen verlost.',
  evening:
    'Außerdem bereiten wir als Dank an alle unsere Unterstützer anstelle eines Online-Dankesabends ein Weihnachtskonzert mit Weihnachtsliedern in verschiedenen Sprachen vor. Wir möchten die Freude der Weihnacht teilen und allen für ihre Hilfe danken. Das Konzert findet am 1. Januar 2027 um 19:45 Uhr in der griechisch-katholischen Kathedrale der Kreuzerhöhung in Uschhorod statt.',
  thanks: 'Wir möchten allen unseren Sponsoren und Wohltätern von Herzen für ihre Großzügigkeit, ihr Vertrauen und ihre Bereitschaft danken, sich an dieser Initiative zu beteiligen – unabhängig von der Höhe der Spende!',
  motto: 'Gemeinsam können wir viel mehr erreichen!',
  alt: 'Ein offener goldener Geschenkkarton mit Saugroboter, Projektor, Kamera und Restaurantgutschein',
  certificates: {
    toggle: 'Viele verschiedene Gutscheine',
    hint: 'Zum Ansehen antippen',
    note: 'Tippen Sie auf einen Gutschein, um ihn größer zu sehen.',
    label: 'Gutschein',
    items: {
      dinner: 'Abendessen für zwei im Restaurant Old Continent',
      photo: 'Professionelles Fotoshooting',
      english: 'Englisch-Intensivkurs, 10 Stunden',
      cake: 'Torte bis 3 kg',
      honey: 'Ein Glas transkarpatischer Bio-Honig',
      water: '100 Liter Trinkwasser',
    },
  },
  results: {
    title: 'Ergebnisse der Geschenkverlosung',
    intro:
      'Die Geschenke unserer Wohltäter wurden am 20.\u00a0Dezember 2026 beim Jugendtreffen unter den Teilnehmern verlost, die die Pilgerkarten verteilt haben. Herzlichen Glückwunsch den Gewinnern!',
    columns: { number: 'Wohltäter Nr.', gift: 'Geschenk' },
    items: {
      '0054': 'Gutschein für eine Torte (bis 3\u00a0kg)',
      '0058': 'Gutschein für Kärcher-Geräte im Wert von 5.000\u00a0UAH',
      '0130': 'Zunmark-Messer',
      '0226': 'Eastpak-Rucksack',
      '0235': 'Projektor TOPTRO TR80',
      '0252': 'Gutschein für ein professionelles Fotoshooting',
      '0421': 'Saugroboter Braava jet m6',
      '0466': 'Drucker HP LaserJet Pro M15w',
      '0487': 'Gutschein für einen Intensivkurs Englisch',
      '0528': 'Gutschein für ein Glas transkarpatischen Bio-Honig',
      '0794': 'Gutschein für ein Abendessen für zwei im Restaurant Old Continent',
      '0800': 'Gutschein für 100\u00a0l Trinkwasser',
    },
    concert: {
      eyebrow: 'Einladung',
      title: 'Weihnachtskonzert',
      subtitle: 'Weihnachtslieder in verschiedenen Sprachen',
      text: 'Wir freuen uns, Sie zu einem Konzert einzuladen, um Ihnen für Ihre Hilfe zu danken',
      date: '1.\u00a0Januar 2027 · 19:45\u00a0Uhr',
      place: 'Griechisch-katholische Kathedrale der Kreuzerhöhung in Uschhorod',
    },
    thanks: 'Wir danken allen Sponsoren und Wohltätern herzlich für ihre Großzügigkeit und ihr Vertrauen! Gemeinsam schaffen wir mehr!',
  },
};

/* ---------- 6. Контакти ---------- */

export const contacts = {
  eyebrow: 'Kontakt',
  title: 'Kontakte',
  lead: 'Schreiben Sie uns oder rufen Sie an, dann vereinbaren wir ein Treffen.',
  callLabel: 'Anrufen',

  abroad: {
    title: 'Sind Sie im Ausland?',
    text: 'Schreiben Sie uns, dann finden wir eine individuelle Lösung.',
    button: 'Schreiben Sie uns',
  },
};

/* ---------- 7. Підвал ---------- */

export const footer = {
  legalLang: 'de',
  about: 'Jugendliche der neokatechumenalen Gemeinschaften von Uschhorod.',
  disclaimer: 'Dies ist die Website unserer Jugendgruppe und keine offizielle Seite des Weltjugendtags.',
  navTitle: 'Abschnitte der Seite',
  privacy: 'Keine Cookies und keine Tracker: Wir zählen nur Klicks, anonym.',
  sourceLabel: 'Open Source auf GitHub',
  rights: '© 2026 · Code veröffentlicht unter der MIT-Lizenz.',
  sourceHref: 'https://github.com/quinnyaa/wyd-seoul-zakarpattya',
};

/* ---------- Фото ---------- */

export const photos = {
  alt: {
    hero: 'Gruppenfoto unserer Jugendlichen: etwa dreißig Personen stehen und sitzen zusammen in einem hellen Saal',
    community:
      'Jugendtreffen in einem Saal unter Holzbalken: etwa dreißig Personen sitzen im Halbkreis und hören zwei Moderatoren neben einer Leinwand mit einer Karte zu',
    gallery1: 'Ein Mädchen legt in der Küche mit einer Zange kandierte Orangenschalen für einen Benefizmarkt zurecht',
    gallery2: 'Jugendliche bei einer Wanderung in den Karpaten',
    gallery3: 'Jugendliche an einem Benefizmarktstand mit Gebäck in Tüten und einem Banner „Seoul 2027 für das Jugendtreffen“',
    gallery4: 'Jugendliche singen bei einem Benefizkonzert',
  },
  placeholder: 'Platz für ein Foto',
  open: 'Foto vergrößern',
  viewer: 'Fotoansicht',
  close: 'Schließen',
  prev: 'Vorheriges Foto',
  next: 'Nächstes Foto',
};

/* ---------- 404 ---------- */

export const notFound = {
  title: 'Seite nicht gefunden',
  heading: 'Hier ist nichts',
  text: 'Diese Seite hat sich wohl irgendwo zwischen den Karpaten und Seoul verlaufen.',
  button: 'Zur Startseite',
};

/* ---------- Сторінка інтенцій (/intention/) ---------- */

export const intention = {
  title: 'Ihre Gebetsanliegen',
  eyebrow: 'Gebetsanliegen',
  heading: 'Vertrauen Sie uns Ihre Gebetsanliegen an',
  lead: 'Schreiben Sie uns, für wen oder wofür wir beten sollen: Wir nehmen Ihre Anliegen mit nach Seoul.',
  back: 'Zurück',
  invite: {
    title: 'Sie haben uns schon geholfen?',
    text: 'Wir möchten für Sie beten. Vertrauen Sie uns Ihre Gebetsanliegen an – wir nehmen sie mit nach Seoul.',
    button: 'Gebetsanliegen schreiben',
  },
  fields: {
    firstName: 'Vorname',
    lastName: 'Nachname',
    phone: 'Telefon',
    phoneHint: 'Mit Ländervorwahl, z.\u00a0B. +49…',
    intention: 'Gebetsanliegen',
    intentionHint: 'Für wen oder wofür wir beten sollen.',
  },
  consent: 'Ich bin mit der Verarbeitung meiner Daten einverstanden.',
  privacyToggle: 'Welche Daten und wozu?',
  privacy:
    'Wir speichern nur, was Sie hier eintragen: Vorname, Nachname, Telefonnummer und Gebetsanliegen. Name und Anliegen brauchen wir, um zu wissen, für wen und wofür wir beten; die Telefonnummer, um Sie zum Dankesabend einzuladen. Diese Daten sehen nur die Organisatoren der Sammlung, an niemanden sonst geben wir sie weiter. Nach der Pilgerfahrt werden alle Daten gelöscht; wenn Sie es früher wünschen, schreiben Sie uns über die [Kontakte](/#contacts).',
  submit: 'Absenden',
  sending: 'Wird gesendet…',
  success: {
    title: 'Danke!',
    text: 'Wir haben Ihre Gebetsanliegen erhalten und nehmen sie mit nach Seoul.',
    button: 'Zur Startseite',
  },
  errors: {
    required: 'Bitte füllen Sie das Feld „{field}“ aus, um das Formular abzusenden.',
    consent: 'Bitte setzen Sie das Häkchen bei der Einwilligung – ohne sie können wir das Formular nicht annehmen.',
    failed: 'Das Senden hat nicht geklappt. Versuchen Sie es bitte etwas später noch einmal oder schreiben Sie uns.',
  },
};

/* ---------- Правити не потрібно ---------- */

export const texts = { site, nav, hero, about, wyd, help, thanks, gifts, contacts, footer, photos, notFound, intention };

export default texts satisfies Texts;
