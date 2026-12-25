import type { ServiceId } from "@/content/services";

type Text = { de: string; uk: string };

export type StoryPoint = { label: Text; text: Text };

export type StorySection = { title: Text; text: Text; points: StoryPoint[] };

export type ServiceStory = {
  /** Chapter heading. Without it the page shows `messages.serviceStory`. */
  heading?: Text;
  /** Italic line above the intro. */
  title?: Text;
  intro?: Text;
  sections?: StorySection[];
  note?: { title: Text; text: Text };
};

/** Wording supplied by the salon (December 2026); Ukrainian is our translation of it. */
export const serviceStories: Record<ServiceId, ServiceStory> = {
  nails: {
    intro: {
      de: "Gepflegte Hände und Füße sind Teil eines ruhigen, präzisen Auftritts. Bei uns steht Ihr Wohlbefinden in Kombination mit höchster handwerklicher Qualität und strengen Hygienestandards im Mittelpunkt.",
      uk: "Доглянуті руки й стопи — частина спокійного, бездоганного образу. Для нас головне — ваш комфорт, найвища якість роботи й суворі стандарти гігієни.",
    },
    sections: [
      {
        title: { de: "Maniküre & Nageldesign", uk: "Манікюр і дизайн нігтів" },
        text: {
          de: "Wir setzen Ihre Wünsche präzise um – ob kurz, rund, Ballerina oder Square, ganz natürlich oder verstärkt.",
          uk: "Точно втілюємо ваші побажання: коротка форма, кругла, балерина чи квадрат, натуральні нігті або зміцнені.",
        },
        points: [
          {
            label: { de: "Gel-Lack & Gel-Modellage", uk: "Гель-лак і моделювання гелем" },
            text: { de: "Für langanhaltende, makellose Ergebnisse.", uk: "Для стійкого, бездоганного результату." },
          },
          {
            label: { de: "Beliebte Designs", uk: "Улюблені дизайни" },
            text: {
              de: "Professionelle Umsetzung von Klassikern wie French oder Babyboomer.",
              uk: "Професійно виконуємо класику: френч або babyboomer.",
            },
          },
        ],
      },
      {
        title: { de: "Professionelle Pediküre", uk: "Професійний педикюр" },
        text: {
          de: "Für perfekt gepflegte Füße bieten wir maßgeschneiderte und absolut hygienische Behandlungen an.",
          uk: "Для ідеально доглянутих стоп пропонуємо індивідуальні та абсолютно гігієнічні процедури.",
        },
        points: [
          {
            label: { de: "Individuelle Methoden", uk: "Індивідуальні методи" },
            text: {
              de: "Wählen Sie zwischen apparativer Pediküre, Kombi-Behandlung oder klassischer Pflege.",
              uk: "Оберіть апаратний педикюр, комбіновану процедуру або класичний догляд.",
            },
          },
          {
            label: { de: "Finish nach Wunsch", uk: "Покриття за бажанням" },
            text: {
              de: "Auf Wunsch runden wir die Pflege mit klassischem Lack oder langanhaltendem Gel-Lack ab.",
              uk: "За бажанням завершимо догляд звичайним лаком або стійким гель-лаком.",
            },
          },
        ],
      },
      {
        title: { de: "Unsere Verantwortung: Hygiene & Gesundheit", uk: "Наша відповідальність: гігієна і здоров’я" },
        text: {
          de: "Ihre Sicherheit steht bei jeder Behandlung an erster Stelle.",
          uk: "Ваша безпека на першому місці під час кожної процедури.",
        },
        points: [
          {
            label: { de: "Maximale Sauberkeit", uk: "Максимальна чистота" },
            text: {
              de: "Alle Werkzeuge werden nach jeder Anwendung konsequent desinfiziert und sterilisiert.",
              uk: "Усі інструменти після кожної процедури дезінфікуємо і стерилізуємо.",
            },
          },
          {
            label: { de: "Fachliche Grenzen", uk: "Межі нашої компетенції" },
            text: {
              de: "Eine medizinische Diagnose ersetzen wir nicht. Bei besonderen Fußsituationen stimmen wir uns im Sinne Ihrer Gesundheit gerne mit Fachpersonal ab.",
              uk: "Медичного діагнозу ми не замінюємо. Якщо зі стопою щось особливе, заради вашого здоров’я порадимося з фахівцями.",
            },
          },
        ],
      },
    ],
  },
  "lashes-brows": {
    title: {
      de: "Brow- & Lashlifting & Augenbrauenverdichtung",
      uk: "Ліфтинг брів і вій та ущільнення брів",
    },
    intro: {
      de: "Bringen Sie Ihre Augen zum Strahlen. Wir arbeiten mit Ihren natürlichen Gegebenheiten und optimieren Form, Schwung und Dichte für einen perfekt gepflegten Look.",
      uk: "Нехай ваші очі сяють. Працюємо з тим, що дала природа, і покращуємо форму, вигин і густоту, щоб погляд був бездоганно доглянутим.",
    },
    sections: [
      {
        title: { de: "Brow- & Lashlifting", uk: "Ліфтинг брів і вій" },
        text: {
          de: "Bei dieser Behandlung wird ausschließlich mit Ihren eigenen Härchen gearbeitet, um ihnen maximale Form, Schwung und Pflege zu verleihen.",
          uk: "Працюємо лише з вашими власними волосками, щоб надати їм форми, вигину і догляду.",
        },
        points: [
          {
            label: { de: "Der Effekt", uk: "Ефект" },
            text: {
              de: "Perfekt geformte Augenbrauen mit einem sehr natürlichen Färbeergebnis sowie tiefschwarz gefärbte Wimpern mit ausdrucksstarkem Schwung.",
              uk: "Брови ідеальної форми з дуже природним відтінком і насичено-чорні вії з виразним вигином.",
            },
          },
          {
            label: { de: "Die Pflege", uk: "Догляд" },
            text: {
              de: "Jede Behandlung schließt mit einer reichhaltigen Pflege (unter anderem Keratin) ab, um die Härchen zu stärken.",
              uk: "Кожну процедуру завершуємо поживним доглядом (зокрема з кератином), щоб зміцнити волоски.",
            },
          },
          {
            label: { de: "Dauer & Haltbarkeit", uk: "Тривалість і стійкість" },
            text: {
              de: "Die Behandlung dauert etwa 45–60 Minuten; das Ergebnis bleibt ca. 6–8 Wochen sichtbar.",
              uk: "Процедура триває приблизно 45–60 хвилин, ефект тримається близько 6–8 тижнів.",
            },
          },
        ],
      },
      {
        title: {
          de: "Augenbrauenverdichtung (Einzelhaar-Methode)",
          uk: "Ущільнення брів (поволоскова техніка)",
        },
        text: {
          de: "Für vollere, perfekt definierte Brauen – ideal bei Lücken, unregelmäßigem Wuchs oder sehr feinen Härchen.",
          uk: "Для густіших брів із чіткою формою. Ідеально, якщо є прогалини, волоски ростуть нерівномірно або дуже тонкі.",
        },
        points: [
          {
            label: { de: "Maßgeschneiderte Präzision", uk: "Індивідуальна точність" },
            text: {
              de: "Durch das Applizieren von feinen Einzelhärchen füllen wir lichte Stellen optisch auf und korrigieren die Form.",
              uk: "Кріпимо тонкі окремі волоски, візуально заповнюємо прогалини і коригуємо форму.",
            },
          },
          {
            label: { de: "Individuelle Farbanpassung", uk: "Індивідуальний підбір кольору" },
            text: {
              de: "Wir arbeiten mit feinen Härchen in verschiedenen Nuancen, die exakt auf Ihre natürliche Haarfarbe abgestimmt werden.",
              uk: "Працюємо з тонкими волосками різних відтінків і точно підбираємо їх під ваш природний колір.",
            },
          },
          {
            label: { de: "Das Ergebnis", uk: "Результат" },
            text: {
              de: "Ein absolut natürlicher, dichter und harmonischer Look mit sofort sichtbarem Volumeneffekt.",
              uk: "Абсолютно природний, густий і гармонійний вигляд з ефектом об’єму, помітним одразу.",
            },
          },
        ],
      },
    ],
    note: {
      title: { de: "Wichtiger Pflegehinweis für die ersten 24 Stunden", uk: "Важливо в перші 24 години" },
      text: {
        de: "Für ein optimales und langanhaltendes Ergebnis dürfen die behandelten Partien in den ersten 24 Stunden nach der Anwendung nicht mit Wasser, Dampf oder Make-up in Berührung kommen.",
        uk: "Щоб результат був найкращим і тримався довго, перші 24 години після процедури оброблені ділянки не мочіть, бережіть від пари і не наносьте макіяж.",
      },
    },
  },
  "lash-extensions": {
    title: {
      de: "Wimpernverlängerung mit vielen Lash Designs",
      uk: "Нарощування вій із багатьма дизайнами",
    },
    intro: {
      de: "Ein faszinierender Augenaufschlag, exakt nach Ihren Wünschen. Von zeitloser Eleganz bis hin zu trendigen Effekten kreieren wir den perfekten Look für Ihre Augen.",
      uk: "Чарівний погляд саме такий, як ви хочете. Від позачасової елегантності до трендових ефектів — створимо ідеальний образ для ваших очей.",
    },
    sections: [
      {
        title: { de: "Die große Lash Color Bar", uk: "Велика Lash Color Bar" },
        text: {
          de: "Vergessen Sie standardisiertes Schwarz – wir passen die Wimpernfarbe harmonisch an Ihren Typ an. Unsere Verlängerungen gibt es in vielen edlen Nuancen.",
          uk: "Забудьте про стандартний чорний: гармонійно підберемо колір вій під ваш типаж. Маємо багато шляхетних відтінків.",
        },
        points: [],
      },
      {
        title: { de: "Vielseitige Techniken & Effekte", uk: "Різні техніки й ефекти" },
        text: {
          de: "Egal ob dezent oder dramatisch: Die genaue Auswahl des Effekts besprechen wir ganz individuell direkt während Ihrer Behandlung. Unsere Techniken umfassen:",
          uk: "Стримано чи драматично — точний ефект обираємо разом, індивідуально, просто під час процедури. Наші техніки:",
        },
        points: [
          {
            label: { de: "Classic & Wet Lashes", uk: "Classic і Wet Lashes" },
            text: { de: "Für einen frischen, leicht feuchten Mascara-Look.", uk: "Свіжий, злегка вологий ефект туші." },
          },
          {
            label: { de: "Volume & Wispy Lashes", uk: "Volume і Wispy Lashes" },
            text: {
              de: "Für traumhafte Dichte mit lebendiger, gezackter Textur.",
              uk: "Казкова густота з живою, нерівною текстурою.",
            },
          },
          {
            label: { de: "Cat Eye & Fox Eye", uk: "Cat Eye і Fox Eye" },
            text: {
              de: "Für optisch gestreckte, verführerische Mandelaugen.",
              uk: "Візуально витягнутий, спокусливий мигдалеподібний розріз.",
            },
          },
          {
            label: { de: "Anime & Lami-Effect", uk: "Anime і Lami-Effect" },
            text: {
              de: "Für trendige, definierte Styles mit Wow-Garantie.",
              uk: "Трендові, чіткі образи з гарантованим вау-ефектом.",
            },
          },
        ],
      },
      {
        title: { de: "Auffüllen & Entfernen", uk: "Корекція і зняття" },
        text: {
          de: "Damit Ihre Wimpern dauerhaft makellos aussehen, bieten wir maßgeschneiderte Pflege-Services an:",
          uk: "Щоб вії завжди виглядали бездоганно, пропонуємо:",
        },
        points: [
          {
            label: { de: "Professionelles Auffüllen", uk: "Професійна корекція" },
            text: {
              de: "Wir empfehlen einen Refill-Termin nach 21 Tagen, um die perfekte Fülle zu erhalten.",
              uk: "Радимо корекцію через 21 день, щоб зберегти ідеальну густоту.",
            },
          },
          {
            label: { de: "Sicheres Entfernen", uk: "Безпечне зняття" },
            text: {
              de: "Ein komplettes und schonendes Ablösen der Extensions finden Sie ebenfalls auf unserer Preisliste.",
              uk: "Повне й делікатне зняття нарощених вій теж є в нашому прайсі.",
            },
          },
        ],
      },
    ],
  },
  hair: {
    sections: [
      {
        title: { de: "Schnitt & Styling", uk: "Стрижка й укладка" },
        text: {
          de: "Ob zeitloser Klassiker oder moderner Trend – wir bringen Ihr Haar in die perfekte Form.",
          uk: "Позачасова класика чи сучасний тренд — надамо вашому волоссю ідеальної форми.",
        },
        points: [
          {
            label: { de: "Präzise Haarschnitte", uk: "Точні стрижки" },
            text: { de: "Maßgeschneiderter Damenschnitt.", uk: "Індивідуальна жіноча стрижка." },
          },
          {
            label: { de: "Perfektes Finish", uk: "Ідеальне завершення" },
            text: {
              de: "Professionelles Föhnen und Styling für jeden Anlass.",
              uk: "Професійна сушка й укладка для будь-якої нагоди.",
            },
          },
        ],
      },
      {
        title: { de: "Advanced Color Techniques", uk: "Advanced Color Techniques" },
        text: {
          de: "Von der klassischen Auffrischung bis hin zu modernsten, fließenden Farbeffekten mit professionellen Haarfarben:",
          uk: "Від класичного освіження кольору до найсучасніших плавних переходів — професійними фарбами:",
        },
        points: [
          {
            label: { de: "Klassische Farbarbeit", uk: "Класичне фарбування" },
            text: {
              de: "Präzise Ansatzfärbung und veredelndes Glossing für maximalen Glanz.",
              uk: "Точне фарбування коренів і глосинг для максимального блиску.",
            },
          },
          {
            label: { de: "Spezial- & Strähnentechniken", uk: "Спеціальні техніки й пасма" },
            text: {
              de: "Individuelle Balayage, Babylights, Low Lights und die hochpräzise Airtouch-Technik.",
              uk: "Індивідуальний балаяж, babylights, low lights і надточна техніка airtouch.",
            },
          },
        ],
      },
      {
        title: { de: "Pflege & Rekonstruktion", uk: "Догляд і реконструкція" },
        text: {
          de: "Ein luxuriöses Verwöhnprogramm, das die Gesundheit Ihrer Haare und Ihrer Kopfhaut von Grund auf wiederherstellt.",
          uk: "Розкішний догляд, який від основи відновлює здоров’я волосся і шкіри голови.",
        },
        points: [
          {
            label: { de: "Tiefenwirksame Rekonstruktion", uk: "Глибока реконструкція" },
            text: {
              de: "Intensive VIART-Rekonstruktion, luxuriöse HADAT-Rekonstruktion sowie kalte Rekonstruktion zur Reparatur der Haarstruktur.",
              uk: "Інтенсивна реконструкція VIART, розкішна реконструкція HADAT і холодна реконструкція, щоб відновити структуру волосся.",
            },
          },
          {
            label: { de: "Kopfhaut-Wellness", uk: "Велнес для шкіри голови" },
            text: {
              de: "Aktivierendes Kopfhaut-Peeling für eine gesunde Basis und starkes Haarwachstum.",
              uk: "Активувальний пілінг шкіри голови — здорова основа і сильний ріст волосся.",
            },
          },
        ],
      },
    ],
  },
  "hair-extensions": {
    intro: {
      de: "Eine individuelle, luxuriöse und absolut unsichtbare Haarverlängerung auf höchstem Niveau. Wir fertigen Ihre Extensions von Hand an und passen sie perfekt an Ihr Eigenhaar an.",
      uk: "Індивідуальне, розкішне й абсолютно непомітне нарощування найвищого рівня. Виготовляємо пасма вручну й ідеально підбираємо їх до вашого волосся.",
    },
    sections: [
      {
        title: { de: "Von Hand gefertigte Mikrokapseln", uk: "Мікрокапсули ручної роботи" },
        text: {
          de: "Bei uns erhalten Sie keine standardisierte Massenware. Jede einzelne Strähne ist ein Unikat.",
          uk: "У нас немає стандартного масового продукту. Кожне пасмо унікальне.",
        },
        points: [
          {
            label: { de: "Selbst gebondete Mikrokapseln", uk: "Мікрокапсули власного виготовлення" },
            text: {
              de: "Wir fertigen die Extensions in präziser Handarbeit exakt für Sie an.",
              uk: "Виготовляємо пасма вручну, точно під вас.",
            },
          },
          {
            label: { de: "Absolut unsichtbar", uk: "Абсолютно непомітно" },
            text: {
              de: "Durch die extrem feine Verarbeitung der Kapseln sind die Verbindungsstellen im Eigenhaar kaum zu sehen – für maximalen Tragekomfort und einen völlig natürlichen Fall.",
              uk: "Капсули дуже тонкі, тому місця кріплення у волоссі майже не видно: носити максимально комфортно, а волосся спадає цілком природно.",
            },
          },
        ],
      },
      {
        title: {
          de: "Perfekte Anpassung an Haarstruktur & Haarfarbe",
          uk: "Ідеальний підбір за структурою і кольором",
        },
        text: {
          de: "Jedes Haar ist einzigartig. Deshalb wählen wir die Extensions mit größter Sorgfalt und fachlichem Auge aus.",
          uk: "Кожне волосся неповторне. Тому добираємо пасма дуже ретельно, професійним оком.",
        },
        points: [
          {
            label: { de: "Exklusive Haarauswahl", uk: "Ексклюзивний добір волосся" },
            text: {
              de: "Wir suchen das Fremdhaar explizit und individuell passend zu Ihrer eigenen Haarstruktur aus (z. B. feines, kräftiges, glattes oder gewelltes Haar).",
              uk: "Добираємо волосся індивідуально під структуру вашого: тонке, густе, пряме чи хвилясте.",
            },
          },
          {
            label: { de: "Harmonische Farbmischung", uk: "Гармонійне поєднання кольорів" },
            text: {
              de: "Die Haarfarbe wird nuancengenau auf Ihr Eigenhaar abgestimmt. Durch das Mischen verschiedener Farbtöne erzielen wir ein fließendes, natürliches Gesamtergebnis ohne sichtbare Übergänge.",
              uk: "Колір підбираємо точно до відтінку вашого волосся. Змішуємо різні тони й отримуємо плавний, природний результат без видимих переходів.",
            },
          },
        ],
      },
    ],
  },
  skin: {
    heading: { de: "Ästhetische Kosmetik & Skin Care", uk: "Естетична косметологія і догляд за шкірою" },
    intro: {
      de: "Maßgeschneiderte Behandlungen für Ihre Haut. Wir verzichten auf Pauschallösungen und kreieren individuelle Beauty-Programme, die exakt auf Ihren Hauttyp und Ihre persönlichen Wünsche abgestimmt sind.",
      uk: "Процедури, створені саме для вашої шкіри. Без шаблонних рішень: складаємо індивідуальні beauty-програми точно під ваш тип шкіри й побажання.",
    },
    sections: [
      {
        title: { de: "Individuelle Beauty-Programme", uk: "Індивідуальні beauty-програми" },
        text: {
          de: "Jede Haut hat ihre eigenen Bedürfnisse – ob Straffung, Regeneration oder ein frischer Glow.",
          uk: "Кожна шкіра має свої потреби: підтягнути, відновити чи додати свіжого сяйва.",
        },
        points: [
          {
            label: { de: "Hauttyp-spezifisch", uk: "Під ваш тип шкіри" },
            text: {
              de: "Wir analysieren Ihre Haut präzise und stellen ein maßgeschneidertes Pflege- und Behandlungskonzept für Sie zusammen.",
              uk: "Уважно аналізуємо шкіру і складаємо для вас індивідуальний план догляду та процедур.",
            },
          },
          {
            label: { de: "Individuelle Kombination", uk: "Індивідуальне поєднання" },
            text: {
              de: "Für maximale Ergebnisse kombinieren wir High-End-Wirkstoffe mit modernsten kosmetischen Technologien.",
              uk: "Для найкращого результату поєднуємо високоякісні активні речовини з найсучаснішими косметичними технологіями.",
            },
          },
        ],
      },
      {
        title: { de: "Hydrafacial & Tiefenreinigung", uk: "Hydrafacial і глибока чистка" },
        text: {
          de: "Für ein sofort verfeinertes Hautbild und eine tiefenwirksame Erfrischung.",
          uk: "Шкіра одразу виглядає рівнішою і глибоко освіженою.",
        },
        points: [
          {
            label: { de: "Manuelle oder kombinierte Tiefenreinigung", uk: "Ручна або комбінована глибока чистка" },
            text: {
              de: "Ergänzt durch klassische, präzise Ausreinigung für eine rundum reine Haut.",
              uk: "Доповнюємо класичним ретельним очищенням, щоб шкіра була справді чистою.",
            },
          },
        ],
      },
      {
        title: { de: "Verschiedene Peelings", uk: "Різні пілінги" },
        text: {
          de: "Gezielte Zellerneuerung und Hautbildverbesserung durch hocheffektive Säuren.",
          uk: "Цілеспрямоване оновлення клітин і рівніша шкіра завдяки високоефективним кислотам.",
        },
        points: [
          {
            label: { de: "Maßgeschneiderte Auswahl", uk: "Індивідуальний вибір" },
            text: {
              de: "Je nach Hautbedürfnis wählen wir das passende Peeling.",
              uk: "Підбираємо пілінг відповідно до потреб шкіри.",
            },
          },
          {
            label: { de: "Sanfte Alternativen", uk: "М’які альтернативи" },
            text: {
              de: "Enzym-Peelings für besonders empfindliche Hauttypen, um abgestorbene Hautschüppchen schonend abzutragen.",
              uk: "Ензимні пілінги для особливо чутливої шкіри делікатно знімають відмерлі клітини.",
            },
          },
        ],
      },
      {
        title: { de: "Meso-Therapie & Microneedling", uk: "Мезотерапія і мікронідлінг" },
        text: {
          de: "Modernste Anti-Aging- und Regenerationstechniken für langanhaltende Elastizität.",
          uk: "Найсучасніші anti-age техніки й методи відновлення для тривалої пружності.",
        },
        points: [
          {
            label: { de: "Meso- & Bio-Revitalisierung", uk: "Мезотерапія і біоревіталізація" },
            text: {
              de: "Tiefenwirksame Versorgung der Haut mit essenziellen Wirkstoffen, Vitaminen und Antioxidantien.",
              uk: "Глибоке живлення шкіри важливими активними речовинами, вітамінами й антиоксидантами.",
            },
          },
          {
            label: { de: "Microneedling", uk: "Мікронідлінг" },
            text: {
              de: "Gezielte Stimulation der hauteigenen Kollagen- und Elastinproduktion für ein strafferes, glatteres Hautbild.",
              uk: "Стимулює власне вироблення колагену й еластину, щоб шкіра була пружнішою і гладшою.",
            },
          },
        ],
      },
    ],
    note: {
      title: { de: "Wichtiger Hinweis zur Erstbehandlung", uk: "Важливо перед першою процедурою" },
      text: {
        de: "Um das perfekte Beauty-Programm für Sie zu ermitteln, führen wir vorab eine fundierte Hautanalyse durch. Die Hautberatung wird als eigene Position auf unserer Preisliste geführt.",
        uk: "Щоб підібрати ідеальну beauty-програму, спершу робимо ґрунтовний аналіз шкіри. Консультація стоїть у прайсі окремим пунктом.",
      },
    },
  },
  laser: {
    intro: {
      de: "Erleben Sie das Gefühl von dauerhaft glatter Haut. Mit modernster Lasertechnologie bieten wir Ihnen eine besonders schmerzarme, hocheffektive und sichere Methode, um lästige Haare dauerhaft zu entfernen.",
      uk: "Відчуйте, як це — гладка шкіра надовго. Сучасна лазерна технологія дає змогу майже безболісно, дуже ефективно й безпечно позбутися небажаного волосся на тривалий час.",
    },
    sections: [
      {
        title: { de: "Besonders schmerzarme & effektive Technologie", uk: "Майже безболісна й ефективна технологія" },
        text: {
          de: "Unsere fortschrittlichen Lasergeräte ermöglichen Ihnen optimale Ergebnisse bei höchstem Komfort.",
          uk: "Наші сучасні лазерні апарати дають оптимальний результат із максимальним комфортом.",
        },
        points: [
          {
            label: { de: "Für alle Körperareale", uk: "Для всіх ділянок тіла" },
            text: {
              de: "Präzise und schonende Behandlung von Gesicht, Achseln, Intimbereich, Beinen, Armen und dem Rücken.",
              uk: "Точно й делікатно обробляємо обличчя, пахви, інтимну зону, ноги, руки і спину.",
            },
          },
          {
            label: { de: "Sanft zur Haut", uk: "Дбайливо до шкіри" },
            text: {
              de: "Die moderne Kühl- und Lasertechnologie sorgt für eine besonders schmerzarme und gleichzeitig hochwirksame Haarentfernung.",
              uk: "Сучасне охолодження і лазерна технологія роблять епіляцію майже безболісною і водночас дуже дієвою.",
            },
          },
        ],
      },
      {
        title: { de: "Behandlungen für Damen & Herren", uk: "Процедури для жінок і чоловіків" },
        text: {
          de: "Jeder Körper ist anders – wir passen die Laser-Einstellungen individuell an Ihre Haarstruktur und Ihren Hauttyp an.",
          uk: "Кожне тіло інше, тому налаштовуємо лазер індивідуально під структуру волосся і тип шкіри.",
        },
        points: [
          {
            label: { de: "Maßgeschneiderte Anwendung", uk: "Індивідуальний підхід" },
            text: {
              de: "Unser Service richtet sich gleichermaßen an Damen und Herren, um haarfreie Ergebnisse an den gewünschten Zonen zu erzielen.",
              uk: "Працюємо і з жінками, і з чоловіками, щоб потрібні зони були без волосся.",
            },
          },
        ],
      },
      {
        title: { de: "Einzelzonen & individuelle Pakete", uk: "Окремі зони й індивідуальні пакети" },
        text: {
          de: "Flexibilität für Ihre persönlichen Beauty-Ziele und Ihr Budget.",
          uk: "Гнучкий вибір під ваші цілі й бюджет.",
        },
        points: [
          {
            label: { de: "Flexible Auswahl", uk: "Гнучкий вибір" },
            text: {
              de: "Sie können sich für die Behandlung einzelner Zonen entscheiden oder von unseren individuell zusammengestellten Paketangeboten profitieren.",
              uk: "Можна обрати окремі зони або скористатися нашими індивідуально складеними пакетами.",
            },
          },
          {
            label: { de: "Haltbarkeit & Behandlungsablauf", uk: "Стійкість і перебіг процедур" },
            text: {
              de: "Da sich Haare in unterschiedlichen Wachstumsphasen befinden, sind für ein optimales, dauerhaftes Ergebnis mehrere Sitzungen üblich. Die genaue Anzahl besprechen wir in Ihrem Beratungsgespräch.",
              uk: "Волоски перебувають у різних фазах росту, тому для оптимального тривалого результату зазвичай потрібно кілька сеансів. Точну кількість обговоримо на консультації.",
            },
          },
        ],
      },
    ],
  },
  pmu: {
    intro: {
      de: "Puder-Permanent-Make-up für einen weichen Schattierungseffekt an Augenbrauen, Lippen und Lidstrich. Auf der Preisliste: Powder Brows, Aquarell Lips, Eyeliner und Shading Eyeliner sowie Laser-Tattoo- und PMU-Remover-Behandlungen. Lippenmodellierung und Gesichtskorrektur stehen als ästhetische Positionen daneben.",
      uk: "Пудровий перманент дає м’яку тінь на бровах, губах і повіці. У прайсі є пудрові брови, акварельні губи, стрілка і стрілка з розтушовкою, а також лазерне виведення тату і зняття перманенту. Окремо можна зробити моделювання губ і корекцію обличчя.",
    },
  },
  makeup: {
    intro: {
      de: "Professionelles Make-up und Hairstyling für Alltag, Shooting, Feier oder Hochzeit. Preise gelten für Make-up, Haarstyling, die Kombination und Brautstyling.",
      uk: "Зробимо макіяж і укладку на день, зйомку, свято чи весілля. У прайсі є макіяж, укладка, обидва разом і весільний образ.",
    },
  },
};
