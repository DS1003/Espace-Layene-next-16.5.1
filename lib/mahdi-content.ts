import type { SiteLocale } from '@/components/site-architecture'

export type MahdiSlug =
  | ''
  | 'dans-le-coran'
  | 'dans-la-sunna'
  | 'selon-les-savants'
  | 'les-signes'
  | 'apparition'
  | 'miracles'
  | 'issa'

export type MahdiEntry = {
  tag: string
  title: string
  body: string
  reference?: string
}

export type MahdiReference = {
  title: string
  author: string
  note: string
}

export type MahdiHighlight = {
  value: string
  label: string
}

export type MahdiLocalizedPage = {
  navLabel: string
  eyebrow: string
  title: string
  shortSummary: string
  lead: string
  seoDescription: string
  highlights: MahdiHighlight[]
  introParagraphs: string[]
  callout?: {
    arabic?: string
    text: string
    source: string
  }
  sectionsTitle: string
  entries: MahdiEntry[]
  referencesTitle: string
  references: MahdiReference[]
}

export type MahdiPageDefinition = {
  slug: MahdiSlug
  href: string
  heroImage: string
  heroPosition: string
  content: Record<SiteLocale, MahdiLocalizedPage>
}

export const MAHDI_UI_COPY: Record<
  SiteLocale,
  {
    breadcrumbHome: string
    breadcrumbRoot: string
    subnavLabel: string
    chaptersTitle: string
    chaptersEyebrow: string
    readChapter: string
    prevLabel: string
    nextLabel: string
    libraryLink: string
    scholarlyNoteTitle: string
    scholarlyNoteBody: string
  }
> = {
  FR: {
    breadcrumbHome: 'Accueil',
    breadcrumbRoot: 'Le Mahdi (PSL)',
    subnavLabel: 'Chapitres sur le Mahdi (PSL)',
    chaptersEyebrow: 'Parcours doctrinal',
    chaptersTitle: 'Explorer les sept chapitres',
    readChapter: 'Lire le chapitre',
    prevLabel: 'Chapitre précédent',
    nextLabel: 'Chapitre suivant',
    libraryLink: 'Consulter la bibliothèque',
    scholarlyNoteTitle: 'Repère éditorial',
    scholarlyNoteBody:
      'Ces synthèses reposent sur les sources classiques de l’islam et les ouvrages de référence de la communauté layène. Pour une étude approfondie des textes intégraux et des chaînes de transmission, référez-vous aux livres conservés dans la Bibliothèque.',
  },
  AR: {
    breadcrumbHome: 'الرئيسية',
    breadcrumbRoot: 'المهدي عليه السلام',
    subnavLabel: 'فصول ملف المهدي عليه السلام',
    chaptersEyebrow: 'مسار معرفي',
    chaptersTitle: 'استكشف الفصول السبعة',
    readChapter: 'قراءة الفصل',
    prevLabel: 'الفصل السابق',
    nextLabel: 'الفصل التالي',
    libraryLink: 'تصفح المكتبة',
    scholarlyNoteTitle: 'ملاحظة تحريرية',
    scholarlyNoteBody:
      'تستند هذه الخلاصات إلى المصادر الإسلامية الكلاسيكية وكتب المرجع لدى الجماعة اللايينية. وللاطلاع على النصوص الكاملة والأسانيد، يُنصح بالرجوع إلى المؤلفات المتاحة في قسم المكتبة.',
  },
  WO: {
    breadcrumbHome: 'Dalal',
    breadcrumbRoot: 'Al Mahdi (PSL)',
    subnavLabel: 'Pàcci ci Al Mahdi (PSL)',
    chaptersEyebrow: 'Yoonu xam-xam',
    chaptersTitle: 'Seetal juróom-ñaari pàcc yi',
    readChapter: 'Jàng pàcc bi',
    prevLabel: 'Pàcc bi jiitu',
    nextLabel: 'Pàcc bi ci topp',
    libraryLink: 'Ubbi bibliothèque bi',
    scholarlyNoteTitle: 'Seetlu ci bind mi',
    scholarlyNoteBody:
      'Xam-xam yii dañu jóge ci Alxuraan, Sunna ak téerey cosaanu Layène yi. Ngir gën a xóotal jàng bi, seetal téere yi nekk ci pàccu Bibliothèque bi.',
  },
}

export const MAHDI_PAGES: MahdiPageDefinition[] = [
  {
    slug: '',
    href: '/le-mahdi',
    heroImage: '/images/hero-mosquee-cotiere.png',
    heroPosition: 'center 62%',
    content: {
      FR: {
        navLabel: 'Vue d’ensemble',
        eyebrow: 'Dossier doctrinal · Espace Layène',
        title: 'Le Mahdi (PSL)',
        shortSummary: 'Fondements, sources et portée spirituelle de l’Appel de Seydina Limamou Lahi (PSL).',
        lead: 'Comprendre la mission de Seydina Limamou Lahi al Mahdi (PSL) à la lumière du Coran, de la Sunna, des grands savants de l’islam et des ouvrages fondateurs de la communauté layène.',
        seoDescription:
          'Dossier complet sur Seydina Limamou Lahi al Mahdi (PSL) selon les sources islamiques et les livres de la tradition layène.',
        highlights: [
          { value: '1843', label: 'Naissance à Yoff' },
          { value: '1301 H', label: 'L’Appel (1883–1884)' },
          { value: '1909', label: 'Rappel à Dieu · Yoff' },
        ],
        introParagraphs: [
          'Dans la tradition layène, Seydina Limamou Lahi al Mahdi (PSL) — fils de Mame Alassane Thiaw et de Mame Coumba Ndoye — est le guide bien guidé annoncé pour la fin des temps. Né à Yoff en 1843, il lança son appel universel aux hommes et aux djinns sous la formule « Ajîbû dâ‘iya Allâh » (Répondez à l’appelant de Dieu).',
          'Sa mission n’apporte pas une nouvelle religion : elle rappelle l’unicité absolue de Dieu (Tawhîd), la stricte observance du Coran et de la Sunna, l’égalité de tous les croyants sous le nom d’Allah (Lahi) et la purification des cœurs.',
        ],
        callout: {
          arabic: 'أَجِيبُوا دَاعِيَ اللَّهِ',
          text: '« Répondez à l’appelant de Dieu. » — Formule fondatrice de l’Appel de Seydina Limamou Lahi al Mahdi (PSL), en résonance avec la sourate Al-Ahqâf.',
          source: 'Tradition layène · Sourate Al-Ahqâf (46:31)',
        },
        sectionsTitle: 'Axes majeurs de la connaissance layène',
        entries: [
          {
            tag: 'Identité',
            title: 'Un appel au Tawhîd pur',
            body: 'L’Appel invite à délaisser toute association, superstition ou orgueil lignager pour recentrer la vie du croyant sur l’adoration exclusive d’Allah et la rectitude morale.',
            reference: 'Sermons de Seydina Limamou Lahi (PSL)',
          },
          {
            tag: 'Fraternité',
            title: 'Le nom « Lahi » comme signe d’égalité',
            body: 'En exhortant ses disciples à adopter le nom d’Allah (Lahi), le Mahdi (PSL) a aboli les distinctions de rang et de naissance au profit du seul critère coranique : la piété.',
            reference: 'Sourate Al-Hujurât (49:13)',
          },
          {
            tag: 'Continuité',
            title: 'Une mission prolongée par Issa Rohou Lahi (PSL)',
            body: 'Conformément à l’eschatologie islamique qui relie le Mahdi au retour d’‘Îsâ (Jésus), son fils aîné Seydina Issa Rohou Lahi (PSL) a confirmé, structuré et consolidé l’œuvre de son père comme premier Khalif (1909–1949).',
            reference: 'Jawâbou as-Sâ’il (1940)',
          },
        ],
        referencesTitle: 'Livres de référence de la communauté layène',
        references: [
          {
            title: 'Bouchra al-Mouhibbîna wa Tayqîzoul Jâhilîn',
            author: 'Cheikh Makhtar Lô',
            note: 'Ouvrage classique en arabe relatant la vie, la mission et les prodiges de Seydina Limamou Lahi (PSL), rédigé par un compagnon direct.',
          },
          {
            title: 'Jawâbou as-Sâ’il (Réponse à celui qui s’interroge)',
            author: 'Serigne Doune Pathé Ndoye (1940)',
            note: 'Rédigé sur instruction de Seydina Issa Rohou Lahi (PSL) pour éclairer les savants et chercheurs sur les fondements de l’Appel.',
          },
          {
            title: 'Les prophètes : Seydina Limamou le Mahdi et Seydina Issa Rohou Lahi',
            author: 'Pr. Assane Sylla (avec Imam Sakhir Gaye)',
            note: 'Synthèse historique et doctrinale de référence sur l’histoire, la pensée et le patrimoine layènes.',
          },
          {
            title: 'La vie et l’œuvre de Seydina Limamou Lahi al-Mahdi',
            author: 'Seydina Mouhamadou Lamine Lahi',
            note: 'Récit biographique et repères majeurs consacrés au parcours du Mahdi (PSL) et de sa communauté.',
          },
        ],
      },
      AR: {
        navLabel: 'نظرة عامة',
        eyebrow: 'ملف عقدي ومعرفي · فضاء لايين',
        title: 'المهدي عليه السلام',
        shortSummary: 'الأسس والمصادر والدلالة الروحية لنداء سيدنا الإمام المهدي عليه السلام.',
        lead: 'تعرّف على رسالة سيدنا الإمام المهدي عليه السلام في ضوء القرآن الكريم والسنة النبوية وأقوال كبار علماء الإسلام والكتب المرجعية للجماعة اللايينية.',
        seoDescription:
          'ملف شامل حول سيدنا الإمام المهدي عليه السلام وفق المصادر الإسلامية وكتب التراث اللاييني.',
        highlights: [
          { value: '1843', label: 'الميلاد في يوف' },
          { value: '1301 هـ', label: 'النداء (1883–1884)' },
          { value: '1909', label: 'الوفاة · يوف' },
        ],
        introParagraphs: [
          'في التقليد اللاييني، يُعدّ سيدنا الإمام المهدي (سيدنا ليمامو لاهي، نجل مامي ألاسان تياو ومامي كومبا ندوي) الإمام المنتظر الموعود في آخر الزمان. وُلد في يوف سنة 1843، وأطلق نداءه العالمي للإنس والجن بشعار «أجيبوا داعي الله».',
          'ولا تأتي رسالته بدين جديد، بل تُجدّد الدعوة إلى التوحيد الخالص، والالتزام الصارم بالقرآن والسنة، والمساواة بين المؤمنين تحت اسم الله (لاهي)، وتزكية القلوب.',
        ],
        callout: {
          arabic: 'أَجِيبُوا دَاعِيَ اللَّهِ',
          text: 'العبارة الجامعة لنداء سيدنا الإمام المهدي عليه السلام، مستلهمة من دلالة قوله تعالى في سورة الأحقاف.',
          source: 'التراث اللاييني · سورة الأحقاف (46:31)',
        },
        sectionsTitle: 'محاور المعرفة اللايينية',
        entries: [
          {
            tag: 'التوحيد',
            title: 'دعوة إلى التوحيد الخالص',
            body: 'يدعو النداء إلى نبذ الشرك والخرافة والتفاخر بالأنساب، والرجوع الصادق إلى عبادة الله وحده والاستقامة الأخلاقية.',
            reference: 'خطب سيدنا الإمام المهدي عليه السلام',
          },
          {
            tag: 'الأخوّة',
            title: 'اسم «لاهي» رمز المساواة',
            body: 'بتوجيه أتباعه إلى حمل اسم الله (لاهي)، أرسى المهدي عليه السلام المساواة بين المؤمنين وفق المعيار القرآني الوحيد: التقوى.',
            reference: 'سورة الحجرات (49:13)',
          },
          {
            tag: 'الاستمرارية',
            title: 'استكمال الرسالة بسيدنا عيسى روح الله',
            body: 'وفق البشارات التي تقرن بين المهدي ونزول عيسى عليه السلام، واصل نجله الأكبر سيدنا عيسى روح الله (أول خليفة، 1909–1949) تثبيت الدعوة وتنظيم الجماعة.',
            reference: 'جواب السائل (1940)',
          },
        ],
        referencesTitle: 'أهم الكتب المرجعية اللايينية',
        references: [
          {
            title: 'بشرى المحبين وتيقيظ الجاهلين',
            author: 'الشيخ مختار لو',
            note: 'مرجع عربي كلاسيكي يؤرخ لحياة سيدنا الإمام المهدي عليه السلام ورسالته ومناقبه، ألّفه أحد أصحابه المباشرين.',
          },
          {
            title: 'جواب السائل',
            author: 'سيرين دون باتي ندوي (1940)',
            note: 'أُلّف بتوجيه من سيدنا عيسى روح الله عليه السلام للإجابة عن تساؤلات العلماء حول أصول النداء.',
          },
          {
            title: 'الأنبياء: سيدنا ليمامو المهدي وسيدنا عيسى روح الله',
            author: 'الأستاذ أسان سيلا (بمساهمة الإمام صخير غاي)',
            note: 'دراسة تاريخية وفكرية مرجعية حول تاريخ الجماعة اللايينية وتراثها.',
          },
          {
            title: 'حياة وأعمال سيدنا ليمامو لاهي المهدي',
            author: 'سيدنا محمد الأمين لاهي',
            note: 'سيرة جامعة وأهم المحطات التاريخية في مسيرة المهدي عليه السلام.',
          },
        ],
      },
      WO: {
        navLabel: 'Gis-gis bu jëkk',
        eyebrow: 'Xam-xamu diine · Espace Layène',
        title: 'Al Mahdi (PSL)',
        shortSummary: 'Njël, téere ak maanaam Woote Seydina Limamou Lahi (PSL).',
        lead: 'Xam liggéeyu Seydina Limamou Lahi al Mahdi (PSL) ci leeru Alxuraan, Sunna, boroom xam-xam yi ak téerey cosaanu Layène yi.',
        seoDescription:
          'Xibaar yu mat ci Seydina Limamou Lahi al Mahdi (PSL) ci Alxuraan, Sunna ak téerey Layène yi.',
        highlights: [
          { value: '1843', label: 'Juddu ci Yoff' },
          { value: '1301 H', label: 'Woote bi (1883–1884)' },
          { value: '1909', label: 'Wuyuji Boroomam · Yoff' },
        ],
        introParagraphs: [
          'Ci cosaanu Layène, Seydina Limamou Lahi al Mahdi (PSL) — doomu Mame Alassane Thiaw ak Mame Coumba Ndoye — mooy imam bi ñu séentoon ci mujji jamono. Mi ngi juddu ci Yoff ci 1843, woo nit ñi ak jinne yi ci kàddu gi : « Ajîbû dâ‘iya Allâh » (Wuyuleen ki leen di woo ci Yàlla).',
          'Misinam andiwul benn diine ju bees : dafay yeesal Tawhîd bu leer, sàmm Alxuraan ak Sunna, yemoo diggante jullit ñépp ci turu Yàlla (Lahi) ak setal xol yi.',
        ],
        callout: {
          arabic: 'أَجِيبُوا دَاعِيَ اللَّهِ',
          text: '« Wuyuleen ki leen di woo ci Yàlla. » — Kàddu gu njëkk gi ci Woote Seydina Limamou Lahi al Mahdi (PSL).',
          source: 'Cosaanu Layène · Sourate Al-Ahqâf (46:31)',
        },
        sectionsTitle: 'Ponki xam-xamu Layène yi',
        entries: [
          {
            tag: 'Tawhîd',
            title: 'Woote ci Tawhîd bu sell',
            body: 'Woote bi dafay indi nit ñi ci bañ bokkaale, bàyyi caaxaan ak réy ci askan, dellu ci jaamu Yàlla kepp ak njub.',
            reference: 'Kàdduy Seydina Limamou Lahi (PSL)',
          },
          {
            tag: 'Mbokkoo',
            title: 'Tur wi « Lahi » ngir yemoo',
            body: 'Ci sant taalibe yi ñu jël turu Yàlla (Lahi), Mahdi (PSL) dafay wone ne ragal Yàlla rekk mooy njëg ci kanam Yàlla.',
            reference: 'Sourate Al-Hujurât (49:13)',
          },
          {
            tag: 'Wéy gi',
            title: 'Liggéey bu Seydina Issa Rohou Lahi (PSL) wéyal',
            body: 'Doomam bu mag Seydina Issa Rohou Lahi (PSL), Khalif bu njëkk (1909–1949), moo dëgëral te tëral liggéeyu baayam.',
            reference: 'Jawâbou as-Sâ’il (1940)',
          },
        ],
        referencesTitle: 'Téerey cosaanu Layène yi',
        references: [
          {
            title: 'Bouchra al-Mouhibbîna wa Tayqîzoul Jâhilîn',
            author: 'Cheikh Makhtar Lô',
            note: 'Téere bu araab bu njëkk bu bind ci dundu, misin ak màndargay Seydina Limamou Lahi (PSL).',
          },
          {
            title: 'Jawâbou as-Sâ’il',
            author: 'Serigne Doune Pathé Ndoye (1940)',
            note: 'Bind nañu ko ci ndigëlu Seydina Issa Rohou Lahi (PSL) ngir tontu laaji boroom xam-xam yi.',
          },
          {
            title: 'Les prophètes : Seydina Limamou le Mahdi et Seydina Issa Rohou Lahi',
            author: 'Pr. Assane Sylla (ak Imam Sakhir Gaye)',
            note: 'Téere taariix ak xalaat bu mag ci cosaanu Layène.',
          },
          {
            title: 'La vie et l’œuvre de Seydina Limamou Lahi al-Mahdi',
            author: 'Seydina Mouhamadou Lamine Lahi',
            note: 'Téere bu wone jaar-jaaru Mahdi (PSL) ak mbooloo mi.',
          },
        ],
      },
    },
  },
  {
    slug: 'dans-le-coran',
    href: '/le-mahdi/dans-le-coran',
    heroImage: '/images/bibliotheque-espace-layene.jpg',
    heroPosition: 'center 28%',
    content: {
      FR: {
        navLabel: 'Dans le Coran',
        eyebrow: 'Chapitre 01 · Sources scripturaires',
        title: 'Dans le Coran',
        shortSummary: 'Les versets coraniques mobilisés par les exégètes layènes pour éclairer l’Appel et sa portée universelle.',
        lead: 'L’approche layène lit le Saint Coran comme le socle vivant qui éclaire la réponse à l’appelant de Dieu, l’universalisme de la mission muhammadienne et l’égalité spirituelle des croyants.',
        seoDescription:
          'Les versets coraniques cités dans la tradition layène autour de Seydina Limamou Lahi al Mahdi (PSL).',
        highlights: [
          { value: '46:31', label: 'Al-Ahqâf · L’appelant' },
          { value: '62:2–3', label: 'Al-Jumu‘a · Continuité' },
          { value: '49:13', label: 'Al-Hujurât · Égalité' },
        ],
        introParagraphs: [
          'Les érudits et sermonnaires layènes ne détachent jamais l’Appel de Seydina Limamou Lahi (PSL) du texte coranique. Le Coran demeure la règle d’or, le critère de vérité et le rappel constant de ses prédications.',
          'Plusieurs sourates sont régulièrement commentées dans les sermons et dans la littérature layène pour situer la fonction du « Dâ‘î Allâh » (celui qui appelle vers Dieu), l’ouverture universelle du message et le retour à la piété authentique.',
        ],
        callout: {
          arabic: 'يَا قَوْمَنَا أَجِيبُوا دَاعِيَ اللَّهِ وَآمِنُوا بِهِ',
          text: '« Ô notre peuple ! Répondez au prédicateur d’Allah et croyez en lui : Il vous pardonnera une partie de vos péchés et vous protégera d’un châtiment douloureux. »',
          source: 'Coran · Sourate Al-Ahqâf (46:31)',
        },
        sectionsTitle: 'Versets clés commentés dans la tradition layène',
        entries: [
          {
            tag: 'Al-Ahqâf · 46:31',
            title: 'Répondre à l’appelant de Dieu (Dâ‘î Allâh)',
            body: 'Les exégètes layènes mettent en regard l’injonction coranique « Répondez au prédicateur d’Allah » avec la proclamation inaugurale de Yoff appelant les hommes et les djinns à revenir sincèrement vers le Créateur.',
            reference: 'Sourate Al-Ahqâf, verset 31',
          },
          {
            tag: 'Al-Jumu‘a · 62:2–3',
            title: '« Et à d’autres parmi eux qui ne les ont pas encore rejoints »',
            body: 'Après avoir évoqué l’envoi du Messager aux hommes de la première communauté, le verset 3 étend cette miséricorde aux générations futures. La pensée layène y voit l’annonce du renouvellement spirituel du message muhammadien à la fin des temps.',
            reference: 'Sourate Al-Jumu‘a, versets 2–3',
          },
          {
            tag: 'Al-Anfâl · 8:24',
            title: 'L’appel à ce qui fait vivre les cœurs',
            body: 'Dans les commentaires layènes, cet appel divin qui « donne vie » symbolise le réveil des consciences assoupies par l’oubli, les habitudes contraires à la foi et l’attachement excessif aux biens d’ici-bas.',
            reference: 'Sourate Al-Anfâl, verset 24',
          },
          {
            tag: 'Al-Hujurât · 49:13',
            title: 'La piété comme seule mesure de noblesse',
            body: 'Ce verset fonde la réforme sociale portée par Seydina Limamou Lahi (PSL) : effacer les hiérarchies de caste ou de lignage au profit de la fraternité musulmane, illustrée par l’adoption commune du nom « Lahi ».',
            reference: 'Sourate Al-Hujurât, verset 13',
          },
        ],
        referencesTitle: 'Sources et lectures associées',
        references: [
          {
            title: 'Le Saint Coran',
            author: 'Sourates 8, 46, 49 et 62',
            note: 'Textes sources médités et commentés dans l’exégèse layène de l’Appel.',
          },
          {
            title: 'Jawâbou as-Sâ’il',
            author: 'Serigne Doune Pathé Ndoye (1940)',
            note: 'Réponses argumentées aux questions posées sur l’Appel à la lumière des textes scripturaires.',
          },
          {
            title: 'Sermons de Seydina Limamou Lahi (PSL)',
            author: 'Transmission layène',
            note: 'Exhortations coraniques centrées sur la crainte révérencielle d’Allah, la prière, la Zakat et le Jour dernier.',
          },
        ],
      },
      AR: {
        navLabel: 'في القرآن الكريم',
        eyebrow: 'الفصل 01 · المصادر القرآنية',
        title: 'في القرآن الكريم',
        shortSummary: 'الآيات القرآنية التي يستند إليها المفسرون اللايينيون في بيان عالمية النداء ومقاصده.',
        lead: 'تقرأ المدرسة اللايينية القرآن الكريم بوصفه الأساس الحي الذي يوضّح الاستجابة لداعي الله، وعالمية الرسالة المحمدية، ومساواة المؤمنين في ميزان التقوى.',
        seoDescription:
          'الآيات القرآنية المستشهد بها في التراث اللاييني حول سيدنا الإمام المهدي عليه السلام.',
        highlights: [
          { value: '46:31', label: 'الأحقاف · داعي الله' },
          { value: '62:2–3', label: 'الجمعة · الامتداد' },
          { value: '49:13', label: 'الحجرات · المساواة' },
        ],
        introParagraphs: [
          'لا يفصل علماء الجماعة اللايينية نداء سيدنا الإمام المهدي عليه السلام عن النص القرآني، إذ يظل القرآن هو المرجع الأعلى والمعيار الثابت في خطبه وتعاليمه.',
          'وتتردد في الكتب والخطب اللايينية آيات متعددة تبيّن معنى الاستجابة لداعي الله، واستمرار رحمة الرسالة إلى الأجيال اللاحقة، والرجوع الصادق إلى التقوى.',
        ],
        callout: {
          arabic: 'يَا قَوْمَنَا أَجِيبُوا دَاعِيَ اللَّهِ وَآمِنُوا بِهِ',
          text: 'النداء القرآني الذي يرتبط به إعلان سيدنا الإمام المهدي عليه السلام في يوف.',
          source: 'القرآن الكريم · سورة الأحقاف (46:31)',
        },
        sectionsTitle: 'آيات محورية في القراءة اللايينية',
        entries: [
          {
            tag: 'الأحقاف · 46:31',
            title: 'الاستجابة لداعي الله',
            body: 'يربط المفسرون اللايينيون بين الأمر القرآني بالاستجابة لداعي الله وبين النداء الذي أطلقه سيدنا ليمامو لاهي عليه السلام للإنس والجن بالعودة إلى التوحيد الخالص.',
            reference: 'سورة الأحقاف، الآية 31',
          },
          {
            tag: 'الجمعة · 62:2–3',
            title: '«وآخرين منهم لمّا يلحقوا بهم»',
            body: 'ترى القراءة اللايينية في شمول الآية للأجيال اللاحقة بشارةً بتجدد أنوار الرسالة المحمدية وإحياء معانيها في آخر الزمان.',
            reference: 'سورة الجمعة، الآيتان 2–3',
          },
          {
            tag: 'الأنفال · 8:24',
            title: 'الدعوة إلى ما يُحيي القلوب',
            body: 'تُفهم هذه الدعوة في التراث اللاييني كإيقاظ للقلوب الغافلة وتطهير للنفوس من التعلق المفرط بزينة الدنيا.',
            reference: 'سورة الأنفال، الآية 24',
          },
          {
            tag: 'الحجرات · 49:13',
            title: 'التقوى معيار التفاضل الوحيد',
            body: 'تُرسّخ هذه الآية الإصلاح الاجتماعي الذي دعا إليه المهدي عليه السلام بتجاوز الفوارق النسبية والاجتماعية واعتماد اسم «لاهي» رمزاً للأخوّة.',
            reference: 'سورة الحجرات، الآية 13',
          },
        ],
        referencesTitle: 'المصادر والقراءات المرافقة',
        references: [
          {
            title: 'القرآن الكريم',
            author: 'السور 8 و46 و49 و62',
            note: 'النصوص الأصلية التي تُتلى وتُتدبّر في الشروح اللايينية للنداء.',
          },
          {
            title: 'جواب السائل',
            author: 'سيرين دون باتي ندوي (1940)',
            note: 'إجابات موثقة في ضوء النصوص الشرعية حول حقيقة النداء.',
          },
          {
            title: 'خطب سيدنا الإمام المهدي عليه السلام',
            author: 'التراث اللاييني',
            note: 'مواعظ قرآنية تركز على التقوى والصلاة والزكاة والاستعداد لليوم الآخر.',
          },
        ],
      },
      WO: {
        navLabel: 'Ci Alxuraan',
        eyebrow: 'Pàcc 01 · Njël yi',
        title: 'Ci Alxuraan',
        shortSummary: 'Aayey Alxuraan yi boroom xam-xami Layène yi di jëfandikoo ngir leerale Woote bi.',
        lead: 'Xam-xamu Layène dafay jàng Alxuraan ni muy njël bu dund bu wone maanaam wuyuji ki leen di woo ci Yàlla ak yemoo ci diggante jullit ñi.',
        seoDescription:
          'Aayey Alxuraan yi ñu di jëfandikoo ci cosaanu Layène ci mbirum Seydina Limamou Lahi al Mahdi (PSL).',
        highlights: [
          { value: '46:31', label: 'Al-Ahqâf · Woo bi' },
          { value: '62:2–3', label: 'Al-Jumu‘a · Wéy gi' },
          { value: '49:13', label: 'Al-Hujurât · Yemoo' },
        ],
        introParagraphs: [
          'Boroom xam-xami Layène yi duñu tàggale mukk Woote Seydina Limamou Lahi (PSL) ak Alxuraan. Alxuraan mooy royuwaay bu mag bi ci kàddoom yi yépp.',
          'Aaye yu bari lañuy faral di waxtaane ci kàddu yi ak téere yi ngir leerale misinu Dâ‘î Allâh ak njàngale mi nga xam ne dafay dundal xol yi.',
        ],
        callout: {
          arabic: 'يَا قَوْمَنَا أَجِيبُوا دَاعِيَ اللَّهِ وَآمِنُوا بِهِ',
          text: '« Éy sunu mbooloo ! Wuyuleen ki leen di woo ci Yàlla te gëm ko... »',
          source: 'Alxuraan · Sourate Al-Ahqâf (46:31)',
        },
        sectionsTitle: 'Aaye yi gën a am solo ci jàngu Layène',
        entries: [
          {
            tag: 'Al-Ahqâf · 46:31',
            title: 'Wuyuji ki leen di woo ci Yàlla',
            body: 'Aaye bi dafay dëppoo ak woote gi Seydina Limamou Lahi (PSL) defoon ci Yoff di woo nit ñi ak jinne yi ci Yàlla.',
            reference: 'Sourate Al-Ahqâf, aaye 31',
          },
          {
            tag: 'Al-Jumu‘a · 62:2–3',
            title: '« Ak ñeneen ñi ci ñoom ñu agsiwul »',
            body: 'Ci xam-xamu Layène, aaye bi dafay wone ne yërmandey Alxuraan dafay wéy ba ci ati mujji jamono yi.',
            reference: 'Sourate Al-Jumu‘a, aaye 2–3',
          },
          {
            tag: 'Al-Anfâl · 8:24',
            title: 'Woote bi di dundal xol yi',
            body: 'Woote bi dafay yee xel yi nelaw te setal xol yi ci mbir yu dul sax.',
            reference: 'Sourate Al-Anfâl, aaye 24',
          },
          {
            tag: 'Al-Hujurât · 49:13',
            title: 'Ragal Yàlla rekk mooy njëg',
            body: 'Lii moo tax Seydina Limamou Lahi (PSL) indi mbokkoo bu dëgër ci diggante jullit ñi ci turu « Lahi ».',
            reference: 'Sourate Al-Hujurât, aaye 13',
          },
        ],
        referencesTitle: 'Téere ak njël yi',
        references: [
          {
            title: 'Alxuraan bu Sell bi',
            author: 'Sourate 8, 46, 49 ak 62',
            note: 'Aaye yi ñu di faral di jàng ci xam-xamu Woote bi.',
          },
          {
            title: 'Jawâbou as-Sâ’il',
            author: 'Serigne Doune Pathé Ndoye (1940)',
            note: 'Tontu yi ñu jagleel laaj yi ci Alxuraan ak Sunna.',
          },
          {
            title: 'Kàdduy Seydina Limamou Lahi (PSL)',
            author: 'Cosaanu Layène',
            note: 'Kàddu yu jëm ci ragal Yàlla, julli, asaka ak bés pénc.',
          },
        ],
      },
    },
  },
  {
    slug: 'dans-la-sunna',
    href: '/le-mahdi/dans-la-sunna',
    heroImage: '/images/bg-horaires-mosquee.jpg',
    heroPosition: 'center 28%',
    content: {
      FR: {
        navLabel: 'Dans la Sunna',
        eyebrow: 'Chapitre 02 · Tradition prophétique',
        title: 'Dans la Sunna',
        shortSummary: 'Les hadiths rapportés dans les grands recueils (Abû Dâwûd, at-Tirmidhî, Ibn Mâjah) sur le Mahdi.',
        lead: 'Les recueils canoniques de la Sunna rapportent plusieurs traditions relatives à l’avènement du Mahdi (al-Mahdî al-Muntazar) pour rétablir l’équité, revivifier la religion et préparer la venue d’‘Îsâ (PSL).',
        seoDescription:
          'Les hadiths authentiques et reconnus sur Al-Mahdi étudiés dans la tradition layène (Abû Dâwûd, at-Tirmidhî, Ibn Mâjah).',
        highlights: [
          { value: 'Abû Dâwûd', label: 'Kitâb al-Mahdî' },
          { value: 'Tirmidhî', label: 'Signes de l’Heure' },
          { value: 'Ibn Mâjah', label: 'Justice & équité' },
        ],
        introParagraphs: [
          'La croyance en l’apparition d’un rénovateur bien guidé à la fin des temps s’appuie, dans les ouvrages layènes, sur les hadiths consignés dans les grands recueils sunnites — notamment Sunan Abî Dâwûd, Jâmi‘ at-Tirmidhî et Sunan Ibn Mâjah.',
          'Pour comprendre la formulation « Mana demb, mana tay » (« Je suis celui d’hier et d’aujourd’hui ») sans contredire le sceau de la prophétie, la tradition layène explique que le Mahdi (PSL) ne vient pas abroger la charia muhammadienne mais en réactualiser l’esprit et la pratique.',
        ],
        callout: {
          text: 'Dans le hadith rapporté d’après ‘Abdallâh ibn Mas‘ûd, le Prophète (PSL) annonce qu’Allah enverra un homme de Sa famille qui remplira la terre d’équité et de justice tout comme elle aura été remplie d’injustice.',
          source: 'Sunan Abî Dâwûd · Jâmi‘ at-Tirmidhî (sens rapporté)',
        },
        sectionsTitle: 'Repères prophétiques cités par les érudits layènes',
        entries: [
          {
            tag: 'Hadith d’Ibn Mas‘ûd',
            title: 'Le rétablissement de la justice et de la religion',
            body: 'Les compilations d’Abû Dâwûd et d’at-Tirmidhî consacrent des chapitres au Mahdi, décrit comme celui qui redresse les cœurs égarés et rétablit la droiture lorsque l’injustice se généralise.',
            reference: 'Sunan Abî Dâwûd · Kitâb al-Mahdî',
          },
          {
            tag: 'Sunan Ibn Mâjah',
            title: 'L’annonce de la venue dans un temps de troubles',
            body: 'Les chapitres eschatologiques d’Ibn Mâjah situent la mission du Mahdi à une époque marquée par les bouleversements moraux et le besoin urgent d’un rappel spirituel universel.',
            reference: 'Sunan Ibn Mâjah · Chapitres des Fitan',
          },
          {
            tag: 'Continuité spirituelle',
            title: 'La complémentarité entre le Mahdi et ‘Îsâ (PSL)',
            body: 'Plusieurs traditions prophétiques associent l’époque du Mahdi à la venue de Jésus (‘Îsâ ibn Maryam), ce que la communauté layène lit dans le lien indissociable unissant Seydina Limamou Lahi (PSL) et son fils Seydina Issa Rohou Lahi (PSL).',
            reference: 'Bouchra al-Mouhibbîna · Cheikh Makhtar Lô',
          },
          {
            tag: 'Sceau de la prophétie',
            title: 'Fidélité absolue à la loi du Prophète Muhammad (PSL)',
            body: 'Les savants layènes rappellent constamment que la mission de Seydina Limamou Lahi (PSL) confirme le Coran et la Sunna : il ne substitue aucun livre au Coran et rappelle l’accomplissement rigoureux des cinq piliers.',
            reference: 'Les prophètes · Pr. Assane Sylla',
          },
        ],
        referencesTitle: 'Sources prophétiques et commentaires layènes',
        references: [
          {
            title: 'Sunan Abî Dâwûd (Kitâb al-Mahdî)',
            author: 'Imâm Abû Dâwûd',
            note: 'Recueil de référence regroupant les principales traditions prophétiques sur le Mahdi.',
          },
          {
            title: 'Jâmi‘ at-Tirmidhî & Sunan Ibn Mâjah',
            author: 'At-Tirmidhî · Ibn Mâjah',
            note: 'Traditions classiques sur les signes de la fin des temps et le retour d’‘Îsâ (PSL).',
          },
          {
            title: 'Bouchra al-Mouhibbîna wa Tayqîzoul Jâhilîn',
            author: 'Cheikh Makhtar Lô',
            note: 'Mise en correspondance des traditions prophétiques avec la vie et l’Appel de Seydina Limamou Lahi (PSL).',
          },
        ],
      },
      AR: {
        navLabel: 'في السنة النبوية',
        eyebrow: 'الفصل 02 · الأحاديث النبوية',
        title: 'في السنة النبوية',
        shortSummary: 'الأحاديث الواردة في دواوين السنة الكبرى حول الإمام المهدي ومقاربتها اللايينية.',
        lead: 'تورد دواوين السنة النبوية عدداً من الروايات التي تبشّر بظهور الإمام المهدي لإقامة العدل وإحياء الدين في آخر الزمان ومرافقة بشارة عيسى عليه السلام.',
        seoDescription:
          'الأحاديث النبوية حول المهدي في ضوء المراجع السنية والتراث اللاييني (أبو داود والترمذي وابن ماجه).',
        highlights: [
          { value: 'أبو داود', label: 'كتاب المهدي' },
          { value: 'الترمذي', label: 'أشراط الساعة' },
          { value: 'ابن ماجه', label: 'إقامة العدل' },
        ],
        introParagraphs: [
          'تستند المؤلفات اللايينية في حديثها عن المهدي عليه السلام إلى الروايات المدوّنة في كتب السنن المعتمدة، ولا سيما سنن أبي داود وجامع الترمذي وسنن ابن ماجه.',
          'وفي بيان عبارة «أنا بالأمس وأنا اليوم» دون المساس بختم النبوة، يؤكد علماء الجماعة أن المهدي عليه السلام لم يأتِ بنسخ الشريعة المحمدية، بل لتجديد روحها وإحياء العمل بالقرآن والسنة.',
        ],
        callout: {
          text: 'في حديث عبد الله بن مسعود رضي الله عنه بشارةٌ برجلٍ من أهل بيت النبي ﷺ يملأ الأرض قسطاً وعدلاً كما مُلئت جوراً.',
          source: 'سنن أبي داود · جامع الترمذي (بالمعنى)',
        },
        sectionsTitle: 'معالم نبوية يستشهد بها علماء اللايين',
        entries: [
          {
            tag: 'حديث ابن مسعود',
            title: 'إقامة القسط وتجديد الدين',
            body: 'أفرد أبو داود والترمذي أبواباً خاصة لحديث المهدي الذي يُبعث عند اشتداد الجور ليُحيي معالم الدين ويجمع القلوب على الحق.',
            reference: 'سنن أبي داود · كتاب المهدي',
          },
          {
            tag: 'سنن ابن ماجه',
            title: 'البشارة في زمن الفتن',
            body: 'تضع أبواب الفتن في سنن ابن ماجه ظهور المهدي في مرحلة تحتاج فيها الأمة إلى تذكير روحي جامع يعيد التوازن الأخلاقي.',
            reference: 'سنن ابن ماجه · أبواب الفتن',
          },
          {
            tag: 'التكامل الروحي',
            title: 'الاقتران بين المهدي وعيسى عليهما السلام',
            body: 'تقترن بشارة المهدي في عدة روايات بنزول عيسى عليه السلام، وهو ما تقرأه الجماعة اللايينية في العلاقة المتلازمة بين سيدنا الإمام المهدي ونجله سيدنا عيسى روح الله.',
            reference: 'بشرى المحبين · الشيخ مختار لو',
          },
          {
            tag: 'ختم النبوة',
            title: 'الوفاء الكامل للقرآن والسنة',
            body: 'يشدّد علماء اللايين على أن رسالة سيدنا ليمامو لاهي عليه السلام تقرّر القرآن ولا تستبدله، وتُجدّد التمسك بأركان الإسلام الخمسة.',
            reference: 'دراسات الأستاذ أسان سيلا',
          },
        ],
        referencesTitle: 'مصادر السنة والشروح اللايينية',
        references: [
          {
            title: 'سنن أبي داود (كتاب المهدي)',
            author: 'الإمام أبو داود',
            note: 'المرجع الحديثي الأبرز في جمع روايات المهدي.',
          },
          {
            title: 'جامع الترمذي وسنن ابن ماجه',
            author: 'الترمذي · ابن ماجه',
            note: 'أبواب أشراط الساعة والفتن وبشارات آخر الزمان.',
          },
          {
            title: 'بشرى المحبين وتيقيظ الجاهلين',
            author: 'الشيخ مختار لو',
            note: 'قراءة رابطة بين الأحاديث النبوية ومسيرة نداء سيدنا الإمام المهدي عليه السلام.',
          },
        ],
      },
      WO: {
        navLabel: 'Ci Sunna',
        eyebrow: 'Pàcc 02 · Xadiisi Yonent bi',
        title: 'Ci Sunna',
        shortSummary: 'Xadiis yi nekk ci téerey Sunna yu mag yi (Abû Dâwûd, at-Tirmidhî, Ibn Mâjah) ci Al Mahdi.',
        lead: 'Téerey Sunna yu mag yi dañuy wax lu bari ci ñëwug Al Mahdi ngir dëgëral yoonu njub ak yeesal diine ci mujji jamono.',
        seoDescription:
          'Xadiis yi ñu jëfandikoo ci cosaanu Layène ci mbirum Al Mahdi (Abû Dâwûd, at-Tirmidhî, Ibn Mâjah).',
        highlights: [
          { value: 'Abû Dâwûd', label: 'Kitâb al-Mahdî' },
          { value: 'Tirmidhî', label: 'Màndargay jamono' },
          { value: 'Ibn Mâjah', label: 'Njub ak yemoo' },
        ],
        introParagraphs: [
          'Téerey cosaanu Layène dañu jël xadiis yi nekk ci Sunan Abî Dâwûd, Jâmi‘ at-Tirmidhî ak Sunan Ibn Mâjah ngir wone ñëwug Imam bi ñu séentoon.',
          'Ci wax gi « Mana demb, mana tay », boroom xam-xami Layène yi dañuy wone ne Mahdi (PSL) indiwul téere bu bees, dafay dëgëral Alxuraan ak Sunnay Yonent bi Muhammad (PSL).',
        ],
        callout: {
          text: 'Ci xadiisu ‘Abdallâh ibn Mas‘ûd, Yonent bi (PSL) dafay xamle ne Yàlla dina yónni ku jóge ci njabootam ku di feesal àdduna ak njub.',
          source: 'Sunan Abî Dâwûd · Jâmi‘ at-Tirmidhî',
        },
        sectionsTitle: 'Xadiis yi boroom xam-xami Layène yi di jëfandikoo',
        entries: [
          {
            tag: 'Xadiisu Ibn Mas‘ûd',
            title: 'Dëgëral njub ak yeesal diine',
            body: 'Abû Dâwûd ak at-Tirmidhî am nañu pàcc yu jagleel Al Mahdi, mi di jëli xol yi juum te delloo njub ci àdduna.',
            reference: 'Sunan Abî Dâwûd · Kitâb al-Mahdî',
          },
          {
            tag: 'Sunan Ibn Mâjah',
            title: 'Ñëw gi ci jamonoy coow',
            body: 'Pàcci Ibn Mâjah yi dañuy wone ne Mahdi dafay feeñ ci jamono ju metti ngir yee xol yi.',
            reference: 'Sunan Ibn Mâjah',
          },
          {
            tag: 'Wéy gi',
            title: 'Liggéey bu ànd ak Issa (PSL)',
            body: 'Xadiis yi dañuy boole ñëwug Al Mahdi ak dellug Issa (PSL) — li mbooloo mi di gis ci Seydina Limamou Lahi ak doomam Seydina Issa Rohou Lahi (PSL).',
            reference: 'Bouchra al-Mouhibbîna · Cheikh Makhtar Lô',
          },
          {
            tag: 'Sàmm Sunna',
            title: 'Dëppoo ak yoonu Yonent bi (PSL)',
            body: 'Misinam dafay dëgëral juróomi ponki Lislaam ak jàngale Alxuraan bu leer.',
            reference: 'Les prophètes · Pr. Assane Sylla',
          },
        ],
        referencesTitle: 'Téerey Sunna ak Layène yi',
        references: [
          {
            title: 'Sunan Abî Dâwûd',
            author: 'Imâm Abû Dâwûd',
            note: 'Téere xadiis bu mag ci mbirum Al Mahdi.',
          },
          {
            title: 'Jâmi‘ at-Tirmidhî & Sunan Ibn Mâjah',
            author: 'At-Tirmidhî · Ibn Mâjah',
            note: 'Xadiis yu jëm ci mujji jamono ak Issa (PSL).',
          },
          {
            title: 'Bouchra al-Mouhibbîna',
            author: 'Cheikh Makhtar Lô',
            note: 'Téere Layène bu dëppale xadiis yi ak Woote bi.',
          },
        ],
      },
    },
  },
  {
    slug: 'selon-les-savants',
    href: '/le-mahdi/selon-les-savants',
    heroImage: '/images/bg-piliers-mosquee.jpg',
    heroPosition: 'center 42%',
    content: {
      FR: {
        navLabel: 'Selon les savants',
        eyebrow: 'Chapitre 03 · Éclairages des maîtres',
        title: 'Selon les savants',
        shortSummary: 'Les clés théologiques d’Ibn ‘Arabî, d’as-Suyûtî et des savants layènes sur la wilâya et le renouvellement.',
        lead: 'Pour situer la doctrine layène dans le patrimoine intellectuel de l’islam, les auteurs de la communauté mobilisent à la fois les grands maîtres du tasawwuf et les érudits sénégalais qui ont documenté l’Appel.',
        seoDescription:
          'Analyse du Mahdi (PSL) selon les savants musulmans (Ibn Arabi, as-Suyuti) et les érudits layènes (Cheikh Makhtar Lô, Doune Pathé Ndoye, Assane Sylla).',
        highlights: [
          { value: 'Ibn ‘Arabî', label: 'Al-Futûhât al-Makkiyya' },
          { value: 'As-Suyûtî', label: 'Signes & eschatologie' },
          { value: '3 œuvres', label: 'Corpus savant layène' },
        ],
        introParagraphs: [
          'Face aux interrogations théologiques sur la notion de Mahdi et sur le sceau de la prophétie, les penseurs layènes s’appuient sur la distinction classique élaborée dans le soufisme sunnite entre prophétie législative (nubuwwat at-tashrî‘), définitivement close avec Muhammad (PSL), et missions de sainteté ou de renouvellement spirituel (wilâya).',
          'Cette démarche inscrit pleinement la réflexion layène dans le dialogue savant avec la grande tradition islamique, tout en s’appuyant sur des témoins oculaires et chercheurs sénégalais.',
        ],
        callout: {
          text: 'Dans la tradition soufie classique, la clôture de la prophétie législative n’interrompt pas la guidance divine : elle s’exprime désormais par la lumière de la sainteté et le renouveau fidèle au Coran.',
          source: 'Perspective mobilisée d’après Ibn ‘Arabî · Al-Futûhât al-Makkiyya',
        },
        sectionsTitle: 'Savants et auteurs de référence',
        entries: [
          {
            tag: 'Tasawwuf classique',
            title: 'Ibn ‘Arabî (Al-Futûhât al-Makkiyya)',
            body: 'Les exégètes layènes se réfèrent à l’œuvre monumentale d’Ibn ‘Arabî pour exposer la hiérarchie des saints (awliyâ’), le statut spirituel du Mahdi et l’articulation subtile entre wilâya et fidélité à la loi muhammadienne.',
            reference: 'Al-Futûhât al-Makkiyya',
          },
          {
            tag: 'Exégèse & hadith',
            title: 'Imâm Jalâl ad-Dîn as-Suyûtî',
            body: 'Grand polygraphe sunnite et spécialiste du hadith, l’imâm as-Suyûtî est cité dans les études layènes pour ses compilations consacrées aux signes de la fin des temps et aux récits sur le Mahdi.',
            reference: 'Travaux eschatologiques d’as-Suyûtî',
          },
          {
            tag: 'Témoin direct',
            title: 'Cheikh Makhtar Lô',
            body: 'Compagnon direct de Seydina Limamou Lahi (PSL), il consigna en arabe les faits majeurs, les arguments doctrinaux et les prodiges de l’Appel dans Bouchra al-Mouhibbîna wa Tayqîzoul Jâhilîn.',
            reference: 'Bouchra al-Mouhibbîna',
          },
          {
            tag: 'Recherche moderne',
            title: 'Serigne Doune Pathé Ndoye & Pr. Assane Sylla',
            body: 'Le premier structura en 1940 les réponses doctrinales dans Jawâbou as-Sâ’il ; le second, chercheur à l’IFAN (Université de Dakar), offrit au grand public une étude historique et culturelle rigoureuse sur la société léboue et l’Appel.',
            reference: 'Jawâbou as-Sâ’il (1940) · Les prophètes (Assane Sylla)',
          },
        ],
        referencesTitle: 'Bibliographie indicative',
        references: [
          {
            title: 'Al-Futûhât al-Makkiyya',
            author: 'Ibn ‘Arabî',
            note: 'Référence soufie classique sur la wilâya et les réalités spirituelles du Mahdi.',
          },
          {
            title: 'Jawâbou as-Sâ’il',
            author: 'Serigne Doune Pathé Ndoye (1940)',
            note: 'Traité de réponse doctrinale rédigé à la demande de Seydina Issa Rohou Lahi (PSL).',
          },
          {
            title: 'Les prophètes : Seydina Limamou le Mahdi et Seydina Issa Rohou Lahi',
            author: 'Pr. Assane Sylla',
            note: 'Étude académique et patrimoniale de référence en langue française.',
          },
        ],
      },
      AR: {
        navLabel: 'عند العلماء',
        eyebrow: 'الفصل 03 · شهادات العلماء',
        title: 'عند العلماء',
        shortSummary: 'المفاهيم العقدية لدى ابن عربي والسيوطي وعلماء الجماعة اللايينية.',
        lead: 'لوضع الفكر اللاييني داخل التراث الفكري الإسلامي الواسع، يستند كتّاب الجماعة إلى كبار أئمة التصوف والحديث إلى جانب العلماء السنغاليين الذين وثّقوا مسيرة النداء.',
        seoDescription:
          'المهدي عليه السلام عند العلماء المسلمين (ابن عربي والسيوطي) وعلماء اللايين (الشيخ مختار لو ودون باتي ندوي وأسان سيلا).',
        highlights: [
          { value: 'ابن عربي', label: 'الفتوحات المكية' },
          { value: 'السيوطي', label: 'العلامات والحديث' },
          { value: '3 مؤلفات', label: 'التراث العلمي اللاييني' },
        ],
        introParagraphs: [
          'في معالجة مسألة المهدوية وختم النبوة، يعتمد المفكرون اللايينيون التمييز الكلاسيكي في التصوف السني بين نبوة التشريع المختومة بسيدنا محمد ﷺ وبين الولاية وتجديد أنوار الهداية.',
          'ويجمع هذا المنهج بين الأصالة الإسلامية وشهادات الأصحاب المعاصرين والدراسات الجامعية الحديثة.',
        ],
        callout: {
          text: 'في التراث الصوفي الكلاسيكي لا يعني انقطاع نبوة التشريع انقطاع الفيض الإلهي، بل يستمر التجديد في ظل القرآن والسنة والولاية الصادقة.',
          source: 'قراءة مستندة إلى ابن عربي · الفتوحات المكية',
        },
        sectionsTitle: 'أعلام ومراجع بارزة',
        entries: [
          {
            tag: 'التصوف الكلاسيكي',
            title: 'محيي الدين ابن عربي',
            body: 'يستحضر الشُرّاح اللايينيون كتاب الفتوحات المكية لبيان مراتب الأولياء ومقام المهدي وصلة الولاية بالالتزام التام بالشريعة المحمدية.',
            reference: 'الفتوحات المكية',
          },
          {
            tag: 'الحديث والتفسير',
            title: 'الإمام جلال الدين السيوطي',
            body: 'يُستشهد بالإمام السيوطي في الدراسات اللايينية لما جمعه من آثار وأحاديث حول أشراط الساعة وبشارات المهدي.',
            reference: 'المؤلفات الحديثية للسيوطي',
          },
          {
            tag: 'شاهد مباشر',
            title: 'الشيخ مختار لو',
            body: 'أحد أصحاب سيدنا ليمامو لاهي المباشرين، دوّن باللغة العربية الوقائع الكبرى والحجج والمناقب في كتابه بشرى المحبين وتيقيظ الجاهلين.',
            reference: 'بشرى المحبين',
          },
          {
            tag: 'البحث الحديث',
            title: 'سيرين دون باتي ندوي والأستاذ أسان سيلا',
            body: 'ألّف الأول جواب السائل سنة 1940، وقدّم الثاني من خلال أبحاثه الجامعية دراسة تاريخية وثقافية رصينة عن المجتمع الليبو والنداء اللاييني.',
            reference: 'جواب السائل (1940) · مؤلفات أسان سيلا',
          },
        ],
        referencesTitle: 'مراجع للقراءة',
        references: [
          {
            title: 'الفتوحات المكية',
            author: 'ابن عربي',
            note: 'مرجع صوفي كلاسيكي في الولاية وحقيقة المهدي.',
          },
          {
            title: 'جواب السائل',
            author: 'سيرين دون باتي ندوي (1940)',
            note: 'رسالة علمية أُعدّت بتوجيه من سيدنا عيسى روح الله عليه السلام.',
          },
          {
            title: 'الأنبياء: سيدنا ليمامو المهدي وسيدنا عيسى روح الله',
            author: 'الأستاذ أسان سيلا',
            note: 'مرجع تاريخي وفكري بارز باللغة الفرنسية.',
          },
        ],
      },
      WO: {
        navLabel: 'Ci waxi xam-xam',
        eyebrow: 'Pàcc 03 · Boroom xam-xam yi',
        title: 'Ci waxi xam-xam',
        shortSummary: 'Xalaatu Ibn ‘Arabî, as-Suyûtî ak boroom xam-xami Layène yi ci wilâya ak yeesal diine.',
        lead: 'Ngir wone ne xam-xamu Layène dafay dëppoo ak cosaanu Lislaam bu mag, bindkat yi dañuy waxtaane Ibn ‘Arabî, as-Suyûtî ak boroom xam-xami Senegaal yi.',
        seoDescription:
          'Al Mahdi (PSL) ci waxi boroom xam-xami Lislaam ak Layène yi (Ibn Arabi, as-Suyuti, Cheikh Makhtar Lô, Assane Sylla).',
        highlights: [
          { value: 'Ibn ‘Arabî', label: 'Al-Futûhât al-Makkiyya' },
          { value: 'As-Suyûtî', label: 'Màndargay jamono' },
          { value: '3 téere', label: 'Bind yu mag yi' },
        ],
        introParagraphs: [
          'Ci laaj yi jëm ci xam-xamu Mahdi, boroom xam-xami Layène yi dañuy wone wuute gi nekk ci diggante yonent bu indi sariya bu bees ak wilâya gu yeesal Alxuraan ak Sunna.',
          'Lii dafay wone ne Woote bi dafay nekk ci biir yoonu Lislaam bu dëgër.',
        ],
        callout: {
          text: 'Ci xam-xamu tasawwuf, tëj buntu sariya bu bees tëjul leeri Yàlla : dafay wéy ci wilâya ak yeesal jàngaley Alxuraan.',
          source: 'D’après Ibn ‘Arabî · Al-Futûhât al-Makkiyya',
        },
        sectionsTitle: 'Boroom xam-xam yi',
        entries: [
          {
            tag: 'Tasawwuf',
            title: 'Ibn ‘Arabî',
            body: 'Téereem Al-Futûhât al-Makkiyya dafay leerale mbirum awliyâ’ ak darajay Al Mahdi ci biir Sunna.',
            reference: 'Al-Futûhât al-Makkiyya',
          },
          {
            tag: 'Xadiis',
            title: 'Imâm Jalâl ad-Dîn as-Suyûtî',
            body: 'Boroom xam-xam bu mag ci xadiis, bind na lu bari ci màndargay mujji jamono ak Al Mahdi.',
            reference: 'Téerey as-Suyûtî',
          },
          {
            tag: 'Seede bu njëkk',
            title: 'Cheikh Makhtar Lô',
            body: 'Nawle bu njëkk bu Seydina Limamou Lahi (PSL), moo bind Bouchra al-Mouhibbîna ci làkku araab.',
            reference: 'Bouchra al-Mouhibbîna',
          },
          {
            tag: 'Seetlu bu bees',
            title: 'Serigne Doune Pathé Ndoye ak Pr. Assane Sylla',
            body: 'Ñoom ñi bind Jawâbou as-Sâ’il (1940) ak téere taariix yu mag ci cosaanu Lébou ak Layène.',
            reference: 'Jawâbou as-Sâ’il · Pr. Assane Sylla',
          },
        ],
        referencesTitle: 'Téere yi',
        references: [
          {
            title: 'Al-Futûhât al-Makkiyya',
            author: 'Ibn ‘Arabî',
            note: 'Téere bu mag ci wilâya ak xam-xamu Mahdi.',
          },
          {
            title: 'Jawâbou as-Sâ’il',
            author: 'Serigne Doune Pathé Ndoye (1940)',
            note: 'Bind bu ñu def ci ndigëlu Seydina Issa Rohou Lahi (PSL).',
          },
          {
            title: 'Les prophètes : Seydina Limamou le Mahdi et Seydina Issa Rohou Lahi',
            author: 'Pr. Assane Sylla',
            note: 'Téere taariix bu mag ci faranse.',
          },
        ],
      },
    },
  },
  {
    slug: 'les-signes',
    href: '/le-mahdi/les-signes',
    heroImage: '/images/hero-mosquee-cotiere.png',
    heroPosition: 'center 25%',
    content: {
      FR: {
        navLabel: 'Les signes',
        eyebrow: 'Chapitre 04 · Repères cosmiques et moraux',
        title: 'Les signes',
        shortSummary: 'Signes célestes, contexte historique de 1883–1884 et traits spirituels associés à l’Appel.',
        lead: 'Les ouvrages layènes relèvent deux catégories de signes autour de la venue de Seydina Limamou Lahi (PSL) : les signes moraux et historiques d’une époque en crise, et les phénomènes célestes rapportés par les témoins.',
        seoDescription:
          'Les signes précurseurs célestes, historiques et spirituels de l’Appel de Seydina Limamou Lahi al Mahdi (PSL) selon les sources layènes.',
        highlights: [
          { value: '1882–1883', label: 'Phénomènes célestes' },
          { value: 'Cha‘bân', label: 'Mois béni de l’Appel' },
          { value: '40 ans', label: 'Âge à la proclamation' },
        ],
        introParagraphs: [
          'Dans l’historiographie layène — notamment dans Bouchra al-Mouhibbîna de Cheikh Makhtar Lô — la proclamation de l’Appel intervient dans un contexte mondial et local marqué par de profondes mutations spirituelles, sociales et cosmiques.',
          'Les maîtres layènes insistent toutefois sur un équilibre essentiel : les signes extérieurs accompagnent et éveillent l’attention, mais la preuve décisive demeure la droiture du message, la transformation des cœurs et la conformité au Coran.',
        ],
        callout: {
          text: 'Pour la tradition layène, les phénomènes du ciel ne remplacent jamais le discernement spirituel : ils annoncent l’entrée dans un temps de réveil et de retour sincère vers Allah.',
          source: 'Enseignement transmis dans la littérature layène',
        },
        sectionsTitle: 'Signes majeurs consignés dans les récits layènes',
        entries: [
          {
            tag: 'Signes célestes',
            title: 'Comètes et lueurs inhabituelles (1882–1883)',
            body: 'Les chroniques layènes évoquent l’apparition d’astres lumineux et de comètes observés à l’époque précédant l’Appel, ainsi que des ciels embrasés et perturbations atmosphériques mondiales autour de 1883.',
            reference: 'Bouchra al-Mouhibbîna · Cheikh Makhtar Lô',
          },
          {
            tag: 'Calendrier sacré',
            title: 'La centralité du mois de Cha‘bân',
            body: 'La mémoire communautaire souligne le lien fort entre Seydina Limamou Lahi (PSL) et le mois béni de Cha‘bân, période marquée par la proclamation publique de l’Appel (1er Cha‘bân 1301 H).',
            reference: 'Tradition historique layène',
          },
          {
            tag: 'Contexte moral',
            title: 'Un monde en quête de redressement',
            body: 'Au Cap-Vert de la fin du XIXᵉ siècle, entre recul de certaines pratiques religieuses et pression coloniale croissante, l’Appel répond à une soif de dignité, de justice et de pureté spirituelle.',
            reference: 'Les prophètes · Pr. Assane Sylla',
          },
          {
            tag: 'Signes intérieurs',
            title: 'La métamorphose des premiers disciples',
            body: 'L’abandon immédiat des parures, pratiques non islamiques et rivalités de rang chez les fidèles de Yoff, Cambérène et Ngor constitue, aux yeux des érudits layènes, le signe le plus tangible de l’authenticité de la mission.',
            reference: 'Jawâbou as-Sâ’il (1940)',
          },
        ],
        referencesTitle: 'Sources layènes consultées',
        references: [
          {
            title: 'Bouchra al-Mouhibbîna wa Tayqîzoul Jâhilîn',
            author: 'Cheikh Makhtar Lô',
            note: 'Récit des signes observés avant et pendant la proclamation du Mahdi (PSL).',
          },
          {
            title: 'Jawâbou as-Sâ’il',
            author: 'Serigne Doune Pathé Ndoye (1940)',
            note: 'Explication des signes moraux et spirituels de l’Appel.',
          },
          {
            title: 'La vie et l’œuvre de Seydina Limamou Lahi al-Mahdi',
            author: 'Seydina Mouhamadou Lamine Lahi',
            note: 'Mise en contexte historique des années 1880 au Sénégal.',
          },
        ],
      },
      AR: {
        navLabel: 'العلامات',
        eyebrow: 'الفصل 04 · الإشارات الكونية والروحية',
        title: 'العلامات',
        shortSummary: 'الظواهر الكونية والسياق التاريخي لسنتي 1883–1884 والدلائل الروحية المصاحبة للنداء.',
        lead: 'ترصد المصادر اللايينية نوعين من العلامات المحيطة بظهور سيدنا الإمام المهدي عليه السلام: علامات أخلاقية وتاريخية تدل على الحاجة إلى التجديد، وظواهر كونية رواها الشهود المعاصرون.',
        seoDescription:
          'العلامات الكونية والتاريخية والروحية المرافقة لنداء سيدنا الإمام المهدي عليه السلام وفق المراجع اللايينية.',
        highlights: [
          { value: '1882–1883', label: 'ظواهر كونية' },
          { value: 'شعبان', label: 'شهر النداء المبارك' },
          { value: '40 عاماً', label: 'العمر عند الإعلان' },
        ],
        introParagraphs: [
          'في المدونات اللايينية — ولا سيما بشرى المحبين للشيخ مختار لو — جاء إعلان النداء وسط تحولات روحية واجتماعية وكونية عميقة في أواخر القرن التاسع عشر.',
          'ويؤكد علماء الجماعة أن العلامات الخارجية تفتح الأنظار، غير أن الدليل الأبقى هو استقامة الدعوة، وتزكية النفوس، ومطابقة القرآن الكريم.',
        ],
        callout: {
          text: 'في الفهم اللاييني لا تغني العلامات الكونية عن البصيرة الروحية، بل تنبّه القلوب إلى دخول زمن اليقظة والعودة الصادقة إلى الله.',
          source: 'من معاني التراث اللاييني',
        },
        sectionsTitle: 'أبرز العلامات المسجلة في الرواية اللايينية',
        entries: [
          {
            tag: 'علامات كونية',
            title: 'المذنبات والأنوار السماوية (1882–1883)',
            body: 'تشير الروايات اللايينية إلى ظهور مذنبات وأجرام مضيئة في السماء قبيل النداء، وما عرفته تلك الفترة من تغيرات جوية وظواهر فلكية لافتة.',
            reference: 'بشرى المحبين · الشيخ مختار لو',
          },
          {
            tag: 'الزمن المبارك',
            title: 'مكانة شهر شعبان',
            body: 'تحفظ الذاكرة اللايينية ارتباطاً وثيقاً بين سيدنا الإمام المهدي عليه السلام وشهر شعبان المبارك الذي شهد الإعلان العلني للنداء (غرة شعبان 1301 هـ).',
            reference: 'التاريخ اللاييني',
          },
          {
            tag: 'السياق الأخلاقي',
            title: 'عصر يتطلع إلى الإصلاح',
            body: 'في شبه جزيرة الرأس الأخضر أواخر القرن التاسع عشر، جاء النداء جواباً على تراجع بعض القيم الدينية واشتداد الضغوط الاستعمارية.',
            reference: 'دراسات الأستاذ أسان سيلا',
          },
          {
            tag: 'علامات القلوب',
            title: 'تبدّل أحوال الأتباع الأوائل',
            body: 'تركُ المظاهر والعادات المخالفة للإسلام وتوحيد الصفوف في يوف وكامبيرين ونغور يُعدّ في النظر اللاييني أصدق علامة على بركة الرسالة.',
            reference: 'جواب السائل (1940)',
          },
        ],
        referencesTitle: 'المصادر اللايينية',
        references: [
          {
            title: 'بشرى المحبين وتيقيظ الجاهلين',
            author: 'الشيخ مختار لو',
            note: 'توثيق العلامات المصاحبة لبداية النداء.',
          },
          {
            title: 'جواب السائل',
            author: 'سيرين دون باتي ندوي (1940)',
            note: 'توضيح الدلائل الأخلاقية والروحية للدعوة.',
          },
          {
            title: 'حياة وأعمال سيدنا ليمامو لاهي المهدي',
            author: 'سيدنا محمد الأمين لاهي',
            note: 'سياق تاريخي لفترة ثمانينيات القرن التاسع عشر في السنغال.',
          },
        ],
      },
      WO: {
        navLabel: 'Màndarga yi',
        eyebrow: 'Pàcc 04 · Màndargay asamaan ak xol',
        title: 'Màndarga yi',
        shortSummary: 'Màndargay asamaan, taariixu 1883–1884 ak soppi xol yi ànd ak Woote bi.',
        lead: 'Téerey Layène yi dañuy wone ñaari xeeti màndarga : yi feeñ ci asamaan ak àdduna, ak yi feeñ ci njub ak soppiku xol yi.',
        seoDescription:
          'Màndargay asamaan ak xol yi ànd ak Woote Seydina Limamou Lahi al Mahdi (PSL).',
        highlights: [
          { value: '1882–1883', label: 'Màndargay asamaan' },
          { value: 'Cha‘bân', label: 'Weeru Woote bi' },
          { value: '40 at', label: 'At yi ci Woote bi' },
        ],
        introParagraphs: [
          'Ci téere Bouchra al-Mouhibbîna bu Cheikh Makhtar Lô, Woote bi feeñ na ci jamono ju am soppiku yu mag ci asamaan ak ci nit ñi.',
          'Waaye màndarga bu gën a rëy ci Layène yi mooy njubug kàddu yi ak soppiku xol yi jëm ci Yàlla.',
        ],
        callout: {
          text: 'Màndargay asamaan dañuy yee xel yi, waaye njub ak dëppoo ak Alxuraan ñoo di seede bu sax.',
          source: 'Njàngaley Layène yi',
        },
        sectionsTitle: 'Màndarga yi ñu bind ci téere yi',
        entries: [
          {
            tag: 'Asamaan',
            title: 'Biddéew yu am leer ak soppiku (1882–1883)',
            body: 'Téere yi dañuy wax ci biddéew ak leer yi feeñoon ci asamaan laata Woote bi.',
            reference: 'Bouchra al-Mouhibbîna · Cheikh Makhtar Lô',
          },
          {
            tag: 'Weer bu sell',
            title: 'Weeru Cha‘bân',
            body: 'Mbooloo mi dafay fàttaliku ne Woote bi feeñ na ci weeru Cha‘bân (1er Cha‘bân 1301 H).',
            reference: 'Taariixu Layène',
          },
          {
            tag: 'Jamonoy 1880',
            title: 'Soppiku aduna ak soxlay njub',
            body: 'Ci Cap-Vert, Woote bi ñëw na ngir delloo daraja, njub ak jaamu Yàlla bu sell.',
            reference: 'Pr. Assane Sylla',
          },
          {
            tag: 'Xol yi',
            title: 'Soppiku taalibe yu njëkk yi',
            body: 'Bàyyi caaxaan ak bokkaale ci Yoff, Cambérène ak Ngor mooy màndarga bu gën a leer.',
            reference: 'Jawâbou as-Sâ’il (1940)',
          },
        ],
        referencesTitle: 'Téere yi',
        references: [
          {
            title: 'Bouchra al-Mouhibbîna',
            author: 'Cheikh Makhtar Lô',
            note: 'Bind bu wone màndarga yi.',
          },
          {
            title: 'Jawâbou as-Sâ’il',
            author: 'Serigne Doune Pathé Ndoye (1940)',
            note: 'Tontu ci màndargay xol ak diine yi.',
          },
          {
            title: 'La vie et l’œuvre de Seydina Limamou Lahi al-Mahdi',
            author: 'Seydina Mouhamadou Lamine Lahi',
            note: 'Taariixu jamono 1880 ci Senegaal.',
          },
        ],
      },
    },
  },
  {
    slug: 'apparition',
    href: '/le-mahdi/apparition',
    heroImage: '/images/hero-unite-blanc.jpg',
    heroPosition: 'center 42%',
    content: {
      FR: {
        navLabel: 'Apparition du Mahdi',
        eyebrow: 'Chapitre 05 · Chronologie de l’Appel',
        title: 'Apparition du Mahdi',
        shortSummary: 'De la naissance à Yoff (1843) à la proclamation publique (1301 H), l’exil à Gorée (1887) et l’héritage de 1909.',
        lead: 'Retracez les grandes étapes historiques de la vie de Seydina Limamou Lahi al Mahdi (PSL) à Yoff, Ngor, Cambérène et Gorée, telles qu’elles sont transmises par les ouvrages layènes.',
        seoDescription:
          'Chronologie historique de l’apparition de Seydina Limamou Lahi al Mahdi (PSL) : Yoff 1843, l’Appel 1883–1884, Gorée 1887 et Diamalaye 1909.',
        highlights: [
          { value: 'Yoff · 1843', label: 'Origines léboues' },
          { value: '1er Cha‘bân', label: 'Proclamation (1301 H)' },
          { value: 'Gorée · 1887', label: 'Épreuve & dignité' },
        ],
        introParagraphs: [
          'Issu d’une famille léboue de Yoff — fils de Mame Alassane Thiaw et de Mame Coumba Ndoye — Seydina Limamou Lahi (PSL) mena durant quarante ans une vie sobre, humble et respectée, loin des titres mondains.',
          'Après le rappel à Dieu de sa mère et une retraite de trois jours en recueillement, il lança son Appel public au début du mois de Cha‘bân 1301 H (1883–1884), marquant l’acte fondateur de la communauté layène.',
        ],
        callout: {
          arabic: 'أَجِيبُوا دَاعِيَ اللَّهِ يَا مَعْشَرَ الْإِنْسِ وَالْجِنِّ',
          text: '« Répondez à l’appelant de Dieu, ô assemblée des hommes et des djinns ! » — Proclamation publique à Yoff marquant l’ouverture de l’Appel.',
          source: 'Chronique layène de l’Appel (1301 H)',
        },
        sectionsTitle: 'Étapes clés de sa manifestation',
        entries: [
          {
            tag: '1843 · Yoff',
            title: 'Naissance et jeunesse exemplaire',
            body: 'Élevé à Yoff dans la simplicité, la discrétion et le respect de ses parents, le jeune Limamou se distinguait par sa droiture, son calme et sa piété avant même sa proclamation publique.',
            reference: 'Les prophètes · Pr. Assane Sylla',
          },
          {
            tag: '1301 H · 1883–1884',
            title: 'La retraite et l’Appel public',
            body: 'À l’issue de trois jours d’isolement spirituel suivant le décès de sa mère Mame Coumba Ndoye, il sortit proclamer sa mission de Mahdi (PSL), appelant les habitants de Yoff puis l’humanité entière au Tawhîd et à la réforme des mœurs.',
            reference: 'Bouchra al-Mouhibbîna · Cheikh Makhtar Lô',
          },
          {
            tag: '1887 · Gorée',
            title: 'Arrestation coloniale et séjour sur l’île',
            body: 'Inquiète de son rayonnement grandissant, l’administration coloniale française le fit arrêter en septembre 1887 et conduire à Gorée. Il y demeura environ trois mois dans une maison devenue lieu de pèlerinage layène, avant d’être relâché faute de tout grief fondé.',
            reference: 'Archives coloniales & tradition layène',
          },
          {
            tag: '1909 · Diamalaye',
            title: 'Consolidation et rappel à Dieu',
            body: 'De retour parmi les siens, il affermit l’organisation de la communauté autour de Yoff, Cambérène et Ngor, formant son fils aîné Seydina Issa Rohou Lahi (PSL). Il s’éteignit à Yoff en 1909 ; son mausolée repose à Diamalaye.',
            reference: 'La vie et l’œuvre · Seydina Mouhamadou Lamine Lahi',
          },
        ],
        referencesTitle: 'Ouvrages historiques de référence',
        references: [
          {
            title: 'Bouchra al-Mouhibbîna wa Tayqîzoul Jâhilîn',
            author: 'Cheikh Makhtar Lô',
            note: 'Témoignage fondamental sur la proclamation à Yoff et les épreuves de l’Appel.',
          },
          {
            title: 'La vie et l’œuvre de Seydina Limamou Lahi al-Mahdi',
            author: 'Seydina Mouhamadou Lamine Lahi',
            note: 'Récit chronologique de la vie du Mahdi (PSL) jusqu’en 1909.',
          },
          {
            title: 'Les prophètes : Seydina Limamou le Mahdi et Seydina Issa Rohou Lahi',
            author: 'Pr. Assane Sylla',
            note: 'Contextualisation historique, sociale et culturelle de Yoff, Ngor, Cambérène et Gorée.',
          },
        ],
      },
      AR: {
        navLabel: 'ظهور المهدي',
        eyebrow: 'الفصل 05 · سيرة النداء',
        title: 'ظهور المهدي',
        shortSummary: 'من الميلاد في يوف (1843) إلى إعلان النداء (1301 هـ) والاعتقال في غوريه (1887) والوفاة سنة 1909.',
        lead: 'تعرّف على المحطات التاريخية الكبرى لظهور سيدنا الإمام المهدي عليه السلام في يوف ونغور وكامبيرين وجزيرة غوريه كما وثقتها المراجع اللايينية.',
        seoDescription:
          'التسلسل التاريخي لظهور سيدنا الإمام المهدي عليه السلام: يوف 1843، النداء 1301 هـ، غوريه 1887 وجمالاي 1909.',
        highlights: [
          { value: 'يوف · 1843', label: 'النشأة والأصول' },
          { value: 'غرة شعبان', label: 'إعلان النداء (1301 هـ)' },
          { value: 'غوريه · 1887', label: 'الابتلاء والثبات' },
        ],
        introParagraphs: [
          'وُلد سيدنا الإمام المهدي عليه السلام في أسرة ليبوية كريمة بيوف — وهو نجل مامي ألاسان تياو ومامي كومبا ندوي — وعاش أربعين سنة في تواضع واستقامة بعيداً عن مظاهر الدنيا.',
          'وبعد وفاة والدته وخلوة دامت ثلاثة أيام، خرج في مطلع شهر شعبان 1301 هـ (1883–1884) ليُعلن نداءه العلني للإنس والجن.',
        ],
        callout: {
          arabic: 'أَجِيبُوا دَاعِيَ اللَّهِ يَا مَعْشَرَ الْإِنْسِ وَالْجِنِّ',
          text: 'النداء العلني في يوف الذي دشّن ميلاد الجماعة اللايينية.',
          source: 'تاريخ النداء اللاييني (1301 هـ)',
        },
        sectionsTitle: 'المحطات التاريخية البارزة',
        entries: [
          {
            tag: '1843 · يوف',
            title: 'الميلاد والشباب القويم',
            body: 'نشأ سيدنا ليمامو لاهي في يوف معروفاً بالوقار وحسن الخلق والبر بوالديه والتقوى قبل إعلان رسالته.',
            reference: 'دراسات الأستاذ أسان سيلا',
          },
          {
            tag: '1301 هـ · 1883–1884',
            title: 'الخلوة وإعلان النداء',
            body: 'عقب اعتزاله ثلاثة أيام بعد رحيل والدته مامي كومبا ندوي، أعلن دعوته إلى التوحيد الخالص وتطهير السلوك.',
            reference: 'بشرى المحبين · الشيخ مختار لو',
          },
          {
            tag: '1887 · غوريه',
            title: 'الاعتقال الاستعماري والإقامة في الجزيرة',
            body: 'توجساً من تنامي نفوذه، أوقفته الإدارة الاستعمارية الفرنسية في سبتمبر 1887 ونقلته إلى جزيرة غوريه نحو ثلاثة أشهر قبل الإفراج عنه لبراءته.',
            reference: 'الأرشيف والتقليد اللاييني',
          },
          {
            tag: '1909 · جمالاي',
            title: 'ترسيخ الجماعة والرحيل',
            body: 'رسّخ تنظيم الجماعة بين يوف وكامبيرين ونغور وتولى نجله الأكبر سيدنا عيسى روح الله الخلافة بعد انتقاله إلى الرفيق الأعلى سنة 1909 بجمالاي.',
            reference: 'حياة وأعمال سيدنا الإمام المهدي',
          },
        ],
        referencesTitle: 'مراجع تاريخية',
        references: [
          {
            title: 'بشرى المحبين وتيقيظ الجاهلين',
            author: 'الشيخ مختار لو',
            note: 'شهادة تأسيسية عن إعلان النداء وابتلاءاته.',
          },
          {
            title: 'حياة وأعمال سيدنا ليمامو لاهي المهدي',
            author: 'سيدنا محمد الأمين لاهي',
            note: 'سرد تاريخي لمسيرة المهدي عليه السلام حتى سنة 1909.',
          },
          {
            title: 'الأنبياء: سيدنا ليمامو المهدي وسيدنا عيسى روح الله',
            author: 'الأستاذ أسان سيلا',
            note: 'تأصيل تاريخي واجتماعي ليوف ونغور وكامبيرين وغوريه.',
          },
        ],
      },
      WO: {
        navLabel: 'Feeñug Mahdi',
        eyebrow: 'Pàcc 05 · Taariixu Woote bi',
        title: 'Feeñug Mahdi',
        shortSummary: 'Juddu ci Yoff (1843), Woote bi (1301 H), Gorée (1887) ak 1909.',
        lead: 'Toppal jaar-jaari taariix yu Seydina Limamou Lahi al Mahdi (PSL) ci Yoff, Ngor, Cambérène ak Gorée.',
        seoDescription:
          'Taariixu feeñug Seydina Limamou Lahi al Mahdi (PSL) : Yoff 1843, Woote 1883–1884, Gorée 1887 ak Diamalaye 1909.',
        highlights: [
          { value: 'Yoff · 1843', label: 'Juddu ci Yoff' },
          { value: '1er Cha‘bân', label: 'Woote bi (1301 H)' },
          { value: 'Gorée · 1887', label: 'Natt ak dëgër' },
        ],
        introParagraphs: [
          'Doomu Mame Alassane Thiaw ak Mame Coumba Ndoye, Seydina Limamou Lahi (PSL) dund na ñeent-fukki at ci teey, ragal Yàlla ak teraanga.',
          'Ginnaaw bi yaayam wuyujee Boroomam, mu xalwa ñetti fan ba génn woo nit ñi ak jinne yi ci 1er Cha‘bân 1301 H (1883–1884).',
        ],
        callout: {
          arabic: 'أَجِيبُوا دَاعِيَ اللَّهِ يَا مَعْشَرَ الْإِنْسِ وَالْجِنِّ',
          text: '« Wuyuleen ki leen di woo ci Yàlla, yéen nit ñi ak jinne yi ! »',
          source: 'Taariixu Woote bi (1301 H)',
        },
        sectionsTitle: 'Jaar-jaar yu mag yi',
        entries: [
          {
            tag: '1843 · Yoff',
            title: 'Juddu ak yar bu rafet',
            body: 'Mag ci Yoff ci njub ak teey laata muy feeñal misinam.',
            reference: 'Pr. Assane Sylla',
          },
          {
            tag: '1301 H · 1883–1884',
            title: 'Xalwa bi ak Woote bi',
            body: 'Ginnaaw ñetti fani xalwa, mu génn woo nit ñi ci Tawhîd ak yeesal jikko.',
            reference: 'Bouchra al-Mouhibbîna · Cheikh Makhtar Lô',
          },
          {
            tag: '1887 · Gorée',
            title: 'Ñaariñu tubaab yi ak Gorée',
            body: 'Ci 1887, waa administration coloniale yóbbu nañu ko Gorée lu tollu ci ñetti weer ba bayyi ko ci sàqtu.',
            reference: 'Taariixu Layène',
          },
          {
            tag: '1909 · Diamalaye',
            title: 'Tëral mbooloo mi ak wuyuji Boroomam',
            body: 'Mu tëral mbooloo mi ci Yoff, Cambérène ak Ngor, wuyuji Boroomam ci 1909 ; barabam nekk na ci Diamalaye.',
            reference: 'Seydina Mouhamadou Lamine Lahi',
          },
        ],
        referencesTitle: 'Téere taariix yi',
        references: [
          {
            title: 'Bouchra al-Mouhibbîna',
            author: 'Cheikh Makhtar Lô',
            note: 'Bind bu njëkk ci Woote bi ci Yoff.',
          },
          {
            title: 'La vie et l’œuvre de Seydina Limamou Lahi al-Mahdi',
            author: 'Seydina Mouhamadou Lamine Lahi',
            note: 'Taariixu dundam ba 1909.',
          },
          {
            title: 'Les prophètes : Seydina Limamou le Mahdi et Seydina Issa Rohou Lahi',
            author: 'Pr. Assane Sylla',
            note: 'Taariixu Yoff, Ngor, Cambérène ak Gorée.',
          },
        ],
      },
    },
  },
  {
    slug: 'miracles',
    href: '/le-mahdi/miracles',
    heroImage: '/images/hero-grotte-recueillement.jpg',
    heroPosition: 'center 42%',
    content: {
      FR: {
        navLabel: 'Miracles',
        eyebrow: 'Chapitre 06 · Prodiges & transformation',
        title: 'Miracles',
        shortSummary: 'La mer contenue à Yoff, la source douce de Diamalaye, l’épreuve de Gorée et la conversion des cœurs.',
        lead: 'Les récits transmis par Cheikh Makhtar Lô et les compagnons directs relatent de nombreux prodiges (khâriq) accomplis par la grâce divine, tout en rappelant que le plus grand miracle demeure la transformation spirituelle des hommes.',
        seoDescription:
          'Les miracles et prodiges rapportés dans la tradition layène : la mer de Yoff, la source de Diamalaye, la grotte de Ngor, Gorée et le miracle spirituel.',
        highlights: [
          { value: '1886', label: 'La mer contenue à Yoff' },
          { value: 'Diamalaye', label: 'Eau douce près de l’océan' },
          { value: 'Cœurs', label: 'Le miracle spirituel' },
        ],
        introParagraphs: [
          'Dans la foi musulmane et la théologie layène, tout prodige appartient exclusivement à Allah : il se manifeste comme un signe de miséricorde et de confirmation auprès des témoins sincères.',
          'Au-delà des faits extraordinaires sur les éléments naturels rapportés dans Bouchra al-Mouhibbîna, les érudits layènes placent au sommet l’élévation morale, la paix et la ferveur durables suscitées par Seydina Limamou Lahi (PSL).',
        ],
        callout: {
          text: '« Le plus grand miracle de Seydina Limamou Lahi (PSL) est la purification des cœurs et leur orientation résolue vers l’unicité d’Allah. »',
          source: 'Enseignement constant des érudits layènes',
        },
        sectionsTitle: 'Prodiges célèbres rapportés par la tradition',
        entries: [
          {
            tag: 'Yoff · 1886',
            title: 'La mer arrêtée sur le rivage',
            body: 'Face à une mer menaçant les habitations de Yoff, les habitants vinrent solliciter le secours du Mahdi (PSL). La tradition rapporte qu’il se rendit sur la plage et traça la limite au-delà de laquelle les flots cessèrent de déferler sur les foyers et les sanctuaires.',
            reference: 'Tradition orale & chroniques de Yoff',
          },
          {
            tag: 'Diamalaye',
            title: 'La source d’eau douce au bord de l’océan',
            body: 'À proximité immédiate de l’Atlantique salé, l’eau douce et limpide du site sacré de Diamalaye occupe une place singulière dans la dévotion layène, évoquant la bénédiction divine attachée au sanctuaire.',
            reference: 'Patrimoine sacré de Yoff · Diamalaye',
          },
          {
            tag: 'Ngor & Gorée',
            title: 'Retraites spirituelles et épreuve de la traversée',
            body: 'Les lieux de retraite comme la grotte de Ngor et le séjour surveillé à Gorée (1887) sont associés à de nombreux témoignages sur la sérénité du Mahdi (PSL), ses prédictions accomplies et la protection divine face aux hostilités.',
            reference: 'Bouchra al-Mouhibbîna · Cheikh Makhtar Lô',
          },
          {
            tag: 'Transformation morale',
            title: 'Guérisons et éveil des consciences',
            body: 'Les recueils layènes relatent des guérisons obtenues par la prière et la baraka, ainsi que le basculement soudain de sceptiques et d’âmes tourmentées vers une vie de piété, de pardon et de droiture.',
            reference: 'Jawâbou as-Sâ’il (1940)',
          },
        ],
        referencesTitle: 'Sources documentaires layènes',
        references: [
          {
            title: 'Bouchra al-Mouhibbîna wa Tayqîzoul Jâhilîn',
            author: 'Cheikh Makhtar Lô',
            note: 'Principale compilation arabe des prodiges rapportés par les témoins directs.',
          },
          {
            title: 'Jawâbou as-Sâ’il',
            author: 'Serigne Doune Pathé Ndoye (1940)',
            note: 'Réflexion sur la portée spirituelle et morale des prodiges de l’Appel.',
          },
          {
            title: 'Les prophètes : Seydina Limamou le Mahdi et Seydina Issa Rohou Lahi',
            author: 'Pr. Assane Sylla',
            note: 'Recueil et mise en perspective patrimoniale des récits layènes.',
          },
        ],
      },
      AR: {
        navLabel: 'المعجزات',
        eyebrow: 'الفصل 06 · الكرامات والتحول الروحي',
        title: 'المعجزات',
        shortSummary: 'توقف البحر في يوف، والماء العذب في جمالاي، وثبات غوريه، وتحوّل القلوب إلى الله.',
        lead: 'تروي كتب الشيخ مختار لو والأصحاب المباشرين جملةً من الكرامات والوقائع الخارقة للعادة، مع التأكيد على أن أعظم المعجزات هي تطهير القلوب وتوجيهها إلى التوحيد.',
        seoDescription:
          'المعجزات والكرامات المروية في التراث اللاييني حول سيدنا الإمام المهدي عليه السلام.',
        highlights: [
          { value: '1886', label: 'توقف البحر في يوف' },
          { value: 'جمالاي', label: 'الماء العذب قرب المحيط' },
          { value: 'القلوب', label: 'المعجزة الروحية الكبرى' },
        ],
        introParagraphs: [
          'في العقيدة الإسلامية والفهم اللاييني، الخوارق كلها بقدرة الله وحده، يُجريها تأييداً لعباده الصادقين ورحمةً بالباحثين عن الحق.',
          'وإلى جانب الوقائع الكونية المسجلة في بشرى المحبين، يرى علماء اللايين أن أسمى برهان هو الأثر الأخلاقي والروحي الدائم للنداء.',
        ],
        callout: {
          text: 'أعظم كرامة لسيدنا الإمام المهدي عليه السلام هي تزكية القلوب وتوجيهها الصادق نحو توحيد الله.',
          source: 'من ثوابت الفكر اللاييني',
        },
        sectionsTitle: 'وقائع مشهورة في الرواية اللايينية',
        entries: [
          {
            tag: 'يوف · 1886',
            title: 'انحسار البحر عن المساكن',
            body: 'حين هدد البحر بيوت يوف، تروي المصادر أن سيدنا الإمام المهدي عليه السلام قصد الشاطئ وحدّد له الحد الذي وقف عنده بإذن الله.',
            reference: 'الرواية الشفهية والمدونات المحلية ليوف',
          },
          {
            tag: 'جمالاي',
            title: 'المياه العذبة بجوار المحيط الأطلسي',
            body: 'يمثل وجود الماء العذب الصافي في رحاب جمالاي قرب المحيط المالح آيةً مباركة تحتفظ بمكانة خاصة في الوجدان اللاييني.',
            reference: 'التراث الروحي لجمالاي',
          },
          {
            tag: 'نغور وغوريه',
            title: 'الخلوة الروحية ومحنة الإبعاد',
            body: 'تقترن مغارة نغور وفترة الإقامة في غوريه (1887) بروايات عن طمأنينة المهدي عليه السلام وبشاراته المتحققة وحفظ الله له.',
            reference: 'بشرى المحبين · الشيخ مختار لو',
          },
          {
            tag: 'التحول الروحي',
            title: 'الشفاء ويقظة الضمائر',
            body: 'تتضمن المصادر روايات عن الشفاء ببركة الدعاء، وعن تحول العديد من المشككين إلى حياة التقوى والمحبة والاستقامة.',
            reference: 'جواب السائل (1940)',
          },
        ],
        referencesTitle: 'المصادر اللايينية',
        references: [
          {
            title: 'بشرى المحبين وتيقيظ الجاهلين',
            author: 'الشيخ مختار لو',
            note: 'المرجع العربي الأساسي للكرامات المروية عن الشهود المباشرين.',
          },
          {
            title: 'جواب السائل',
            author: 'سيرين دون باتي ندوي (1940)',
            note: 'بيان المعاني الروحية والأخلاقية لتلك الوقائع.',
          },
          {
            title: 'الأنبياء: سيدنا ليمامو المهدي وسيدنا عيسى روح الله',
            author: 'الأستاذ أسان سيلا',
            note: 'توثيق تراثي للروايات اللايينية.',
          },
        ],
      },
      WO: {
        navLabel: 'Màndarga yu réy',
        eyebrow: 'Pàcc 06 · Kéemaan yi',
        title: 'Màndarga yu réy',
        shortSummary: 'Géej gi taxaw ci Yoff, ndox mu neex mu Diamalaye, Gorée ak setal xol yi.',
        lead: 'Téerey Cheikh Makhtar Lô ak nawle yi dañuy bind kéemaan yu bari yi Yàlla wone ci Seydina Limamou Lahi (PSL), waaye kéemaan bu gën a rëy mooy soppiku xol yi.',
        seoDescription:
          'Kéemaan yi ñu bind ci cosaanu Layène ci mbirum Seydina Limamou Lahi al Mahdi (PSL).',
        highlights: [
          { value: '1886', label: 'Géej gi ci Yoff' },
          { value: 'Diamalaye', label: 'Ndox mu neex' },
          { value: 'Xol yi', label: 'Kéemaan bu mag bi' },
        ],
        introParagraphs: [
          'Ci diine Lislaam, kéemaan yépp ci kàttanu Yàlla rekk lañu jóge.',
          'Bés ci Bouchra al-Mouhibbîna ba tey, boroom xam-xami Layène yi dañuy wone ne soppi xol yi jëm ci Tawhîd mooy kéemaan bu sax.',
        ],
        callout: {
          text: '« Kéemaan bu gën a mag bu Seydina Limamou Lahi (PSL) mooy setal xol yi jëm ci Yàlla. »',
          source: 'Njàngaley Layène yi',
        },
        sectionsTitle: 'Kéemaan yu siiw yi',
        entries: [
          {
            tag: 'Yoff · 1886',
            title: 'Géej gi taxaw ci tefes gi',
            body: 'Bi géej gi di xët kër yi ci Yoff, cosaan li dafay wone ne Seydina Limamou Lahi (PSL) dem na ci tefes gi, géej gi taxaw ci ndigëlu Yàlla.',
            reference: 'Cosaanu Yoff',
          },
          {
            tag: 'Diamalaye',
            title: 'Ndox mu neex ci wetu géej gi',
            body: 'Ci wetu géej gu wex, ndox mu neex mu Diamalaye dafay wone barke bi Yàlla teg ci barab bi.',
            reference: 'Diamalaye · Yoff',
          },
          {
            tag: 'Ngor ak Gorée',
            title: 'Xalwa ak nattu Gorée',
            body: 'Xuntu Ngor ak weer yi ci Gorée (1887) dañu fees ak seedey teey ak aar gu Yàlla.',
            reference: 'Bouchra al-Mouhibbîna · Cheikh Makhtar Lô',
          },
          {
            tag: 'Soppiku xol yi',
            title: 'Wér gi ak yee xel yi',
            body: 'Ñaan yi ak barke bi dañu wéral lu bari te jëli xol yi ci njub.',
            reference: 'Jawâbou as-Sâ’il (1940)',
          },
        ],
        referencesTitle: 'Téere yi',
        references: [
          {
            title: 'Bouchra al-Mouhibbîna',
            author: 'Cheikh Makhtar Lô',
            note: 'Téere bu mag ci kéemaan yi.',
          },
          {
            title: 'Jawâbou as-Sâ’il',
            author: 'Serigne Doune Pathé Ndoye (1940)',
            note: 'Leerale maanaam kéemaan yi.',
          },
          {
            title: 'Les prophètes',
            author: 'Pr. Assane Sylla',
            note: 'Taariix ak cosaanu Layène.',
          },
        ],
      },
    },
  },
  {
    slug: 'issa',
    href: '/le-mahdi/issa',
    heroImage: '/images/hero-jeunesse-pirogues.jpg',
    heroPosition: 'center 48%',
    content: {
      FR: {
        navLabel: 'Issa (PSL)',
        eyebrow: 'Chapitre 07 · Premier Khalif général',
        title: 'Seydina Issa Rohou Lahi (PSL)',
        shortSummary: 'Fils aîné du Mahdi (1876–1949), premier Khalif (1909–1949), bâtisseur de Cambérène et gardien de l’Appel.',
        lead: 'Dans la doctrine eschatologique layène, Seydina Issa Rohou Lahi (PSL) — fils aîné de Seydina Limamou Lahi al Mahdi (PSL) — incarne la venue spirituelle de Jésus (‘Îsâ, l’Esprit de Dieu), venue confirmer, structurer et rayonner la mission du Mahdi.',
        seoDescription:
          'Biographie et rôle spirituel de Seydina Issa Rohou Lahi (PSL) (1876–1949), premier Khalif général de la communauté layène.',
        highlights: [
          { value: '1876', label: 'Naissance à Yoff' },
          { value: '1909–1949', label: '40 ans de khalifat' },
          { value: 'Cambérène', label: 'Mausolée & rayonnement' },
        ],
        introParagraphs: [
          'Né à Yoff en 1876, Seydina Issa Rohou Lahi (PSL) succéda à son père à l’âge de trente-trois ans, en novembre 1909. Durant quarante années de khalifat, il fit rayonner l’Appel bien au-delà de la presqu’île du Cap-Vert avec sagesse, fermeté doctrinale et ouverture.',
          'Il fonda et structura le centre spirituel de Cambérène — où repose son mausolée — et encouragea la mise par écrit du patrimoine doctrinal layène, à l’image de Jawâbou as-Sâ’il rédigé en 1940 sur son instruction.',
        ],
        callout: {
          text: 'Comme la Sunna associe l’apparition du Mahdi au retour d’‘Îsâ (PSL), l’histoire layène unit indissociablement la parole fondatrice de Seydina Limamou Lahi (PSL) et l’œuvre bâtisseuse de Seydina Issa Rohou Lahi (PSL).',
          source: 'Tradition doctrinale layène',
        },
        sectionsTitle: 'Repères de la vie et de l’œuvre de Seydina Issa (PSL)',
        entries: [
          {
            tag: '1876–1909',
            title: 'L’héritier direct du Mahdi (PSL)',
            body: 'Éduqué auprès de Seydina Limamou Lahi (PSL), il devint très tôt le témoin privilégié de l’Appel et son interprète le plus écouté devant les disciples comme devant les autorités de son temps.',
            reference: 'Les prophètes · Pr. Assane Sylla',
          },
          {
            tag: '1909–1949',
            title: 'Quarante années de structuration',
            body: 'Premier Khalif général de la communauté, il organisa la vie religieuse, les célébrations annuelles de l’Appel, la solidarité communautaire et la transmission disciplinée du Coran et des sermons.',
            reference: 'Histoire du khalifat layène',
          },
          {
            tag: 'Cambérène',
            title: 'Fondation et rayonnement d’un haut lieu',
            body: 'Sous son impulsion, Cambérène devint un pôle spirituel majeur aux côtés de Yoff et de Ngor, accueillant chaque année des milliers de pèlerins venus commémorer l’Appel.',
            reference: 'Patrimoine layène · Cambérène',
          },
          {
            tag: 'Écrits & sermons',
            title: 'La préservation écrite de la mémoire',
            body: 'Soucieux de répondre aux générations futures, il commandita en 1940 le traité Jawâbou as-Sâ’il de Serigne Doune Pathé Ndoye et laissa des sermons riches d’enseignements sur la foi, la paix et l’éthique.',
            reference: 'Jawâbou as-Sâ’il (1940)',
          },
        ],
        referencesTitle: 'Ouvrages consacrés à Seydina Issa (PSL)',
        references: [
          {
            title: 'Jawâbou as-Sâ’il',
            author: 'Serigne Doune Pathé Ndoye (1940)',
            note: 'Rédigé sur instruction directe de Seydina Issa Rohou Lahi (PSL).',
          },
          {
            title: 'Les prophètes : Seydina Limamou le Mahdi et Seydina Issa Rohou Lahi',
            author: 'Pr. Assane Sylla (avec Imam Sakhir Gaye)',
            note: 'Étude dédiée conjointement aux figures du Mahdi (PSL) et de son fils Issa (PSL).',
          },
          {
            title: 'Sermon du Messie',
            author: 'Bibliothèque Espace Layène',
            note: 'Retrouvez les paroles et exhortations transmises dans la rubrique Bibliothèque.',
          },
        ],
      },
      AR: {
        navLabel: 'عيسى عليه السلام',
        eyebrow: 'الفصل 07 · أول خليفة عام',
        title: 'سيدنا عيسى روح الله عليه السلام',
        shortSummary: 'النجل الأكبر للمهدي (1876–1949)، وأول خليفة عام (1909–1949)، ومؤسس كامبيرين.',
        lead: 'في العقيدة اللايينية يمثّل سيدنا عيسى روح الله عليه السلام — النجل الأكبر لسيدنا الإمام المهدي — التجلي الروحي لنزول عيسى عليه السلام، تثبيتاً لرسالة أبيه وتنظيماً للجماعة.',
        seoDescription:
          'سيرة سيدنا عيسى روح الله عليه السلام (1876–1949)، أول خليفة عام للجماعة اللايينية.',
        highlights: [
          { value: '1876', label: 'الميلاد في يوف' },
          { value: '1909–1949', label: 'أربعون عاماً من الخلافة' },
          { value: 'كامبيرين', label: 'الضريح والإشعاع' },
        ],
        introParagraphs: [
          'وُلد سيدنا عيسى روح الله عليه السلام في يوف سنة 1876، وتولى خلافة أبيه في نوفمبر 1909 وهو في الثالثة والثلاثين من عمره. وخلال أربعين عاماً، وسّع إشعاع النداء بالحكمة والثبات والانفتاح.',
          'أرسى معالم مركز كامبيرين الروحي حيث يوجد ضريحه المبارك، وشجّع على تدوين التراث العلمي للجماعة ومن أبرز ثماره كتاب جواب السائل سنة 1940.',
        ],
        callout: {
          text: 'كما تقرن السنة النبوية بين ظهور المهدي ونزول عيسى عليه السلام، يوحد التاريخ اللاييني بين دعوة سيدنا ليمامو لاهي وعمل نجله سيدنا عيسى روح الله عليهما السلام.',
          source: 'العقيدة والتراث اللاييني',
        },
        sectionsTitle: 'محطات من حياته وعطائه',
        entries: [
          {
            tag: '1876–1909',
            title: 'الوارث المباشر للمهدي عليه السلام',
            body: 'تربّى في كنف والده وكان الشاهد الأول والأقرب على النداء ومُعبّراً عنه أمام المريدين والسلطات.',
            reference: 'دراسات الأستاذ أسان سيلا',
          },
          {
            tag: '1909–1949',
            title: 'أربعون عاماً من التنظيم',
            body: 'بصفته أول خليفة عام، نظّم الحياة الدينية وإحياء ذكرى النداء والتكافل الاجتماعي وتلقين القرآن والخطب.',
            reference: 'تاريخ الخلافة اللايينية',
          },
          {
            tag: 'كامبيرين',
            title: 'تأسيس مركز روحي بارز',
            body: 'أضحت كامبيرين بفضله قطباً روحياً كبيراً إلى جانب يوف ونغور، تستقبل سنوياً آلاف الزوار في ذكرى النداء.',
            reference: 'تراث كامبيرين',
          },
          {
            tag: 'المؤلفات والخطب',
            title: 'حفظ الذاكرة المكتوبة',
            body: 'وجّه سنة 1940 إلى تأليف رسالة جواب السائل وترك خطباً حافلة بالتوجيه نحو الإيمان والسلام والأخلاق.',
            reference: 'جواب السائل (1940)',
          },
        ],
        referencesTitle: 'مراجع عن سيدنا عيسى عليه السلام',
        references: [
          {
            title: 'جواب السائل',
            author: 'سيرين دون باتي ندوي (1940)',
            note: 'أُلّف بتوجيه مباشر من سيدنا عيسى روح الله عليه السلام.',
          },
          {
            title: 'الأنبياء: سيدنا ليمامو المهدي وسيدنا عيسى روح الله',
            author: 'الأستاذ أسان سيلا',
            note: 'دراسة جامعة لرمزي المهدي والمسيح عليهما السلام.',
          },
          {
            title: 'خطبة المسيح',
            author: 'مكتبة فضاء لايين',
            note: 'تصفح الموارد المتاحة في قسم المكتبة.',
          },
        ],
      },
      WO: {
        navLabel: 'Issa (PSL)',
        eyebrow: 'Pàcc 07 · Khalif bu njëkk',
        title: 'Seydina Issa Rohou Lahi (PSL)',
        shortSummary: 'Doomu Mahdi bu mag (1876–1949), Khalif bu njëkk (1909–1949), ku sàkk Cambérène.',
        lead: 'Ci xam-xamu Layène, Seydina Issa Rohou Lahi (PSL) — doomu Seydina Limamou Lahi al Mahdi (PSL) — mooy dellug Issa (PSL) ngir dëgëral te tëral liggéeyu baayam.',
        seoDescription:
          'Dundu ak liggéeyu Seydina Issa Rohou Lahi (PSL) (1876–1949), Khalif bu njëkk bu mbooloo Layène.',
        highlights: [
          { value: '1876', label: 'Juddu ci Yoff' },
          { value: '1909–1949', label: '40 at ci khalifat' },
          { value: 'Cambérène', label: 'Barab ak ndono' },
        ],
        introParagraphs: [
          'Juddu ci Yoff ci 1876, mu wuutoo baayam ci nowàmbar 1909 bi mu amee 33 at. Ci diiru 40 at, mu tasaare Woote bi ci xel ak teey.',
          'Moo sàkk Cambérène te digal ñu bind téere Jawâbou as-Sâ’il ci 1940 ngir aar cosaan li.',
        ],
        callout: {
          text: 'Naka Sunna di boole ñëwug Al Mahdi ak dellug Issa (PSL), taariixu Layène boole na Seydina Limamou Lahi ak doomam Seydina Issa Rohou Lahi (PSL).',
          source: 'Cosaanu Layène',
        },
        sectionsTitle: 'Jaar-jaari dundam',
        entries: [
          {
            tag: '1876–1909',
            title: 'Ndono lu njëkk lu Mahdi (PSL)',
            body: 'Mag ci wetu baayam, mu doon seede bu njëkk ci Woote bi.',
            reference: 'Pr. Assane Sylla',
          },
          {
            tag: '1909–1949',
            title: 'Ñeent-fukki at ci tëral mbooloo mi',
            body: 'Tëral na dundu diine, Appel bi ak dimbalante ci mbooloo mi.',
            reference: 'Taariixu khalifat Layène',
          },
          {
            tag: 'Cambérène',
            title: 'Sàkk barab bu mag',
            body: 'Cambérène doon na barab bu mag bu boole ak Yoff ak Ngor ci Appel bi.',
            reference: 'Cambérène',
          },
          {
            tag: 'Téere ak kàddu',
            title: 'Aar xam-xam ci mbind',
            body: 'Digal na bind Jawâbou as-Sâ’il (1940) te bàyyi kàddu yu am solo ci jàmm ak njub.',
            reference: 'Jawâbou as-Sâ’il (1940)',
          },
        ],
        referencesTitle: 'Téere yi',
        references: [
          {
            title: 'Jawâbou as-Sâ’il',
            author: 'Serigne Doune Pathé Ndoye (1940)',
            note: 'Bind bu ñu def ci ndigëlu Seydina Issa (PSL).',
          },
          {
            title: 'Les prophètes : Seydina Limamou le Mahdi et Seydina Issa Rohou Lahi',
            author: 'Pr. Assane Sylla',
            note: 'Téere taariix bu mag.',
          },
          {
            title: 'Kàddu Al Massih',
            author: 'Bibliothèque Espace Layène',
            note: 'Seetal pàccu Bibliothèque bi.',
          },
        ],
      },
    },
  },
]

export function getMahdiPage(slug: string): MahdiPageDefinition | undefined {
  return MAHDI_PAGES.find((page) => page.slug === slug)
}
