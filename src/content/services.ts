export type ServiceId =
  | "nails"
  | "lashes-brows"
  | "lash-extensions"
  | "hair"
  | "hair-extensions"
  | "skin"
  | "laser"
  | "pmu"
  | "makeup";

/** Home gallery, in the existing service order. PMU and styling keep their own pages. */
export const homeServiceIds = [
  "nails",
  "lashes-brows",
  "lash-extensions",
  "hair",
  "hair-extensions",
  "skin",
  "laser",
] as const satisfies readonly ServiceId[];

export type HomeServiceId = (typeof homeServiceIds)[number];

export type Service = {
  id: ServiceId;
  image: string;
  imageAlt: { de: string; uk: string };
  objectPosition?: string;
  gallery?: { src: string; alt: { de: string; uk: string }; objectPosition?: string }[];
  name: { de: string; uk: string };
  /** Gallery text and page lead. `*…*` marks the accent (see `RichText`). */
  short: { de: string; uk: string };
  /** Page lead when it differs from the gallery text. */
  lead?: { title: { de: string; uk: string }; text: { de: string; uk: string } };
  /** Empty: the page goes straight to the story. */
  treatments: { de: string; uk: string }[];
};

export const services: Service[] = [
  {
    id: "nails",
    image: "/photos/services/nails.jpg",
    imageAlt: {
      de: "Maniküre im Salon LV Beauty World",
      uk: "Манікюр у салоні LV Beauty World",
    },
    objectPosition: "center 42%",
    gallery: [
      {
        src: "/photos/services/nails.jpg",
        alt: {
          de: "Maniküre im Salon LV Beauty World",
          uk: "Манікюр у салоні LV Beauty World",
        },
        objectPosition: "center 42%",
      },
      {
        src: "/photos/services/pedicure.jpg",
        alt: {
          de: "Pediküre im Salon LV Beauty World",
          uk: "Педикюр у салоні LV Beauty World",
        },
        objectPosition: "center",
      },
    ],
    name: { de: "Maniküre & Pediküre", uk: "Манікюр і педикюр" },
    short: {
      de: "Klassisch, Gel-Lack oder Neumodellage — inklusive individueller Designs, Babyboomer u. v. m. *Wir kreieren Trends.*",
      uk: "Класика, гель-лак або нарощування — з індивідуальним дизайном, babyboomer тощо. *Ми створюємо тренди.*",
    },
    treatments: [
      { de: "Klassische Maniküre & Gel-Lack", uk: "Класичний манікюр і гель-лак" },
      { de: "Nagelmodellage: verschiedene Techniken für individuellen Einsatz", uk: "Моделювання нігтів: різні техніки під ваші потреби" },
      { de: "Trendige Designs: Babyboomer, Soft French, Chrome u. v. m.", uk: "Трендові дизайни: babyboomer, soft french, chrome тощо" },
      { de: "Hygiene-, Kombi- und apparative Pediküre", uk: "Гігієнічний, комбінований і апаратний педикюр" },
    ],
  },
  {
    id: "lashes-brows",
    image: "/photos/services/lashes-brows.jpg",
    imageAlt: {
      de: "Wimpern- und Augenbrauenbehandlung",
      uk: "Догляд за віями та бровами",
    },
    name: { de: "Wimpern & Augenbrauen", uk: "Вії та брови" },
    short: {
      de: "Augenbrauenverdichtung, Wimpern- und Brauenlaminierung, Formen und Färben, natürlicher Effekt, der die Routine erleichtert.",
      uk: "Ущільнення брів, ламінування вій і брів, форма та фарбування — природний ефект, який полегшує щоденний догляд.",
    },
    treatments: [
      { de: "Augenbrauenverdichtung", uk: "Ущільнення брів" },
      { de: "Lash Lifting & Brow Lifting", uk: "Ліфтинг вій і брів" },
      { de: "Formen und Färben", uk: "Форма та фарбування" },
    ],
  },
  {
    id: "lash-extensions",
    image: "/photos/services/lash-extensions.jpg",
    imageAlt: {
      de: "Wimpernverlängerung",
      uk: "Нарощування вій",
    },
    name: { de: "Wimpernverlängerung", uk: "Нарощування вій" },
    short: {
      de: "Verschiedene Effekte von Classic über Wet-Look bis zu Wispy Lashes — die größte *LASH COLOR BAR* für individuelle Wimpernverlängerung.",
      uk: "Різні ефекти: від Classic і Wet-Look до Wispy Lashes — найбільша *LASH COLOR BAR* для індивідуального нарощування вій.",
    },
    treatments: [
      { de: "Verschiedene Effekte: Volume, Cat Eye, Fox Eye, Wispy Lashes", uk: "Різні ефекти: Volume, Cat Eye, Fox Eye, Wispy Lashes" },
      { de: "Die größte LASH COLOR BAR", uk: "Найбільша LASH COLOR BAR" },
      { de: "Auffüllen und Entfernen", uk: "Корекція та зняття" },
    ],
  },
  {
    id: "hair",
    image: "/photos/services/hair.jpg",
    imageAlt: {
      de: "Haarfärbung und Pflege",
      uk: "Фарбування та догляд за волоссям",
    },
    name: { de: "Haar", uk: "Волосся" },
    short: {
      de: "*ADVANCED COLOR TECHNIQUES*, Schnitt, Farbe, Pflege — individuelle, harmonische, luxuriöse Haarbehandlungen.",
      uk: "*ADVANCED COLOR TECHNIQUES*, стрижка, фарбування, догляд — індивідуальні, гармонійні, розкішні процедури для волосся.",
    },
    lead: {
      title: {
        de: "Advanced Color Techniques, Schnitt, Farbe und exklusive Pflege.",
        uk: "Advanced Color Techniques, стрижка, фарбування й ексклюзивний догляд.",
      },
      text: {
        de: "Wir kreieren individuelle, harmonische und luxuriöse Haarbehandlungen, die perfekt auf Ihre Persönlichkeit abgestimmt sind.",
        uk: "Створюємо індивідуальні, гармонійні й розкішні процедури для волосся, які ідеально пасують вашій особистості.",
      },
    },
    treatments: [],
  },
  {
    id: "hair-extensions",
    image: "/photos/services/hair-extensions.jpg",
    imageAlt: {
      de: "Haarverlängerung: langes, gewelltes blondes Haar",
      uk: "Нарощування волосся: довге хвилясте світле волосся",
    },
    objectPosition: "center 20%",
    name: { de: "Haarverlängerung", uk: "Нарощування волосся" },
    short: {
      de: "Unsichtbare Haarverlängerung in Mikrokapsel-Technik, individuell abgestimmt auf Haarstruktur und Haarfarbe.",
      uk: "Непомітне нарощування на мікрокапсулах — індивідуально під структуру і колір вашого волосся.",
    },
    treatments: [
      { de: "Selbst gebondete Mikrokapseln", uk: "Мікрокапсули власного виготовлення" },
      { de: "Anpassung an Haarstruktur und Haarfarbe", uk: "Підбір за структурою і кольором волосся" },
    ],
  },
  {
    id: "skin",
    image: "/photos/services/skin.jpg",
    imageAlt: {
      de: "Gesichtsbehandlung",
      uk: "Догляд за обличчям",
    },
    name: { de: "Haut & Kosmetik", uk: "Догляд за шкірою" },
    short: {
      de: "Ästhetische Kosmetik, abgestimmt auf den Hauttyp. Individuelle Beauty-Programme, Peelings, Meso-Therapie, Hydrafacial.",
      uk: "Естетична косметологія під ваш тип шкіри. Індивідуальні beauty-програми, пілінги, мезотерапія, Hydrafacial.",
    },
    treatments: [
      { de: "Hydrafacial & manuelle Tiefenreinigung", uk: "Hydrafacial і ручна глибока чистка" },
      { de: "Individuelle Beauty-Programme", uk: "Індивідуальні beauty-програми" },
      { de: "Mesotherapie / Microneedling-Behandlung", uk: "Мезотерапія / мікронідлінг" },
    ],
  },
  {
    id: "laser",
    image: "/photos/services/laser.jpg",
    imageAlt: {
      de: "Laser-Haarentfernung",
      uk: "Лазерна епіляція",
    },
    name: { de: "Laser-Haarentfernung", uk: "Лазерна епіляція" },
    short: {
      de: "Besonders schmerzarme Laser-Haarentfernung — alle Zonen und verschiedene Pakete für Damen und Herren.",
      uk: "Майже безболісна лазерна епіляція — усі зони й різні пакети для жінок і чоловіків.",
    },
    treatments: [
      { de: "Besonders schmerzarme, effektive Laser-Haarentfernung", uk: "Майже безболісна, ефективна лазерна епіляція" },
      { de: "Individuelle Pakete", uk: "Індивідуальні пакети" },
      { de: "Behandlungen für Damen und Herren", uk: "Процедури для жінок і чоловіків" },
    ],
  },
  {
    id: "pmu",
    image: "/photos/services/pmu.jpg",
    imageAlt: {
      de: "Permanent Make-up",
      uk: "Перманентний макіяж",
    },
    name: { de: "Permanent Make-up", uk: "Перманентний макіяж" },
    short: {
      de: "Puder-Brauen, Lippen, Lidstrich — plus Entfernung auf der Preisliste.",
      uk: "Пудрові брови, губи і стрілка. Зняття теж є в прайсі.",
    },
    treatments: [
      { de: "Powder Brows", uk: "Пудрові брови" },
      { de: "Lippen (Aquarell)", uk: "Акварельні губи" },
      { de: "Lidstrich / Shading Eyeliner", uk: "Стрілка і стрілка з розтушовкою" },
    ],
  },
  {
    id: "makeup",
    image: "/photos/services/makeup.jpg",
    imageAlt: {
      de: "Make-up und Haarstyling",
      uk: "Макіяж та укладка",
    },
    name: { de: "Make-up & Styling", uk: "Макіяж і укладка" },
    short: {
      de: "Alltag, Event und Braut — Make-up, Haar oder beides.",
      uk: "На кожен день, на свято і на весілля — макіяж, укладка або разом.",
    },
    treatments: [
      { de: "Make-up", uk: "Макіяж" },
      { de: "Haarstyling", uk: "Укладка" },
      { de: "Brautstyling", uk: "Весільний образ" },
    ],
  },
];

export const getService = (id: string) => services.find((item) => item.id === id);

export const homeServices = () =>
  homeServiceIds.flatMap((id) => {
    const service = getService(id);
    return service ? [service] : [];
  });

/** Photo for the home gallery. Each service uses its own file, including skin care. */
export const serviceGalleryImage = (service: Service): string | null => service.image;
