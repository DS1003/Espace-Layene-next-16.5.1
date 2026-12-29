import type { LocalizedText } from '@/components/site-architecture'
import type { ArticleCategory } from '@/lib/articles-types'

export type ActualiteRubricSlug = 'appel' | 'gamou' | 'niane' | 'federation'

export type ActualiteRubricHighlight = {
  tag: LocalizedText
  title: LocalizedText
  body: LocalizedText
}

export type ActualiteRubricAction = {
  label: LocalizedText
  href: string
}

export type ActualiteRubric = {
  slug: ActualiteRubricSlug
  category: ArticleCategory
  href: string
  heroImage: string
  heroPosition?: string
  label: LocalizedText
  eyebrow: LocalizedText
  title: LocalizedText
  lead: LocalizedText
  seoDescription: LocalizedText
  metrics: {
    value: LocalizedText
    label: LocalizedText
  }[]
  highlightsHeading: LocalizedText
  highlights: ActualiteRubricHighlight[]
  actions: ActualiteRubricAction[]
}

const t = (FR: string, AR: string, WO: string): LocalizedText => ({ FR, AR, WO })

export const ACTUALITE_RUBRICS: ActualiteRubric[] = [
  {
    slug: 'appel',
    category: 'appel',
    href: '/actualite/appel',
    heroImage: '/images/bg-event-appel.jpg',
    heroPosition: 'center 38%',
    label: t('Appel', 'النداء', 'Woote bi'),
    eyebrow: t(
      'COMMÉMORATION ANNUELLE · 148ᵉ ÉDITION',
      'الذكرى السنوية للنداء · الدورة 148',
      'MÀGGALU WOOTE BI · 148ᵉ AT',
    ),
    title: t(
      'L’Appel de Seydina Limamou Lahi',
      'نداء سيدنا الإمام المهدي لاي',
      'Woote bu Seydina Limamou Lahi',
    ),
    lead: t(
      'Retrouvez les préparatifs, communiqués officiels, repères historiques et temps forts du 148ᵉ anniversaire de l’Appel — les 09 et 10 janvier 2027 entre Cambérène, Ngor et Yoff.',
      'تابعوا التحضيرات والبيانات الرسمية والمعالم التاريخية لأبرز محطات الذكرى 148 للنداء يومي 09 و10 يناير 2027 بين كامبيرين ونغور ويوف.',
      'Fii ngay fekk waajtaay yi, xamle yu mag yi ak xew-xewi 148ᵉ atum Woote bi, 09 ak 10 sanwiye 2027 ci Cambérène, Ngor ak Yoff.',
    ),
    seoDescription: t(
      'Actualités, préparatifs et temps forts de l’Appel de Seydina Limamou Lahi (PSL) — 148ᵉ édition les 09 et 10 janvier 2027 à Cambérène, Ngor et Yoff.',
      'أخبار واستعدادات الذكرى 148 لنداء سيدنا الإمام المهدي عليه السلام في كامبيرين ونغور ويوف.',
      'Xibaari ak waajtaayu 148ᵉ atum Woote bu Seydina Limamou Lahi (PSL) ci Cambérène, Ngor ak Yoff.',
    ),
    metrics: [
      { value: t('09–10 Jan. 2027', '09–10 يناير 2027', '09–10 San. 2027'), label: t('148ᵉ édition', 'الدورة 148', '148ᵉ at') },
      { value: t('3 foyers', '3 مقامات', '3 barab'), label: t('Cambérène · Ngor · Yoff', 'كامبيرين · نغور · يوف', 'Cambérène · Ngor · Yoff') },
      { value: t('1301 H / 1883', '1301 هـ / 1883', '1301 H / 1883'), label: t('1ᵉʳ Chaabane', 'غرة شعبان', '1ᵉʳ Baraxlu') },
    ],
    highlightsHeading: t(
      'Repères majeurs de l’Appel',
      'معالم رئيسية في ذكرى النداء',
      'Màndarga yu mag yi ci Woote bi',
    ),
    highlights: [
      {
        tag: t('1ᵉʳ JOUR · CAMBÉRÈNE & NGOR', 'اليوم الأول · كامبيرين ونغور', 'BÉS BU NJËKK · CAMBÉRÈNE AK NGOR'),
        title: t('Ouverture, Zikroulahi et recueillement', 'الافتتاح والذكر والتأمل الروحي', 'Ubbite gi, Zikroulahi ak ñaan'),
        body: t(
          'Les fidèles vêtus de blanc convergent vers Cambérène et la grotte historique d’Almadies-Ngor pour les séances de Zikroulahi, la lecture du Coran et les conférences sur le message du Mahdi (PSL).',
          'يتوافد المريدون باللباس الأبيض إلى كامبيرين وغار نغور التاريخي لإحياء مجالس ذكر الله وتلاوة القرآن والمحاضرات حول رسالة المهدي عليه السلام.',
          'Taalibe yi sol lu weex dañuy daje Cambérène ak xuntu Ngor ngir Zikroulahi, jàng Alxuraan ak waxtaan ci kàddu Al Mahdi (PSL).',
        ),
      },
      {
        tag: t('2ᵉ JOUR · YOFF LAYÈNE', 'اليوم الثاني · يوف لايين', 'ÑAAREELU BÉS · YOFF LAYÈNE'),
        title: t('Cérémonie officielle à Diamalaye', 'الحفل الرسمي في ديامالاي', 'Ndaje mu mag mi ci Diamalaye'),
        body: t(
          'À Yoff, berceau de l’Appel, la cérémonie officielle réunit la famille du Khalif général, les délégations religieuses, les dahiras du Sénégal et de la diaspora autour des messages de paix et de droiture.',
          'في يوف مهد النداء، يجمع الحفل الرسمي أسرة الخليفة العام والوفود الدينية ودوائر السنغال والمهجر حول رسائل السلام والاستقامة.',
          'Ci Yoff, ndaje mu mag mi dafay booloo waa kër Khalif général bi, dahira yi jóge Senegaal ak bitim réew ci jàmm ak jub.',
        ),
      },
      {
        tag: t('COMMUNICATION · #APPEL2027', 'التواصل · #النداء_2027', 'JOKKONDOO · #APPEL2027'),
        title: t('Votre affiche « J’y serai ! »', 'ملصق «سأكون حاضراً!»', 'Sa affiche « Maa ngi fa ! »'),
        body: t(
          'Participez à la mobilisation communautaire pour le 148ᵉ anniversaire en créant gratuitement votre affiche officielle personnalisée avec Espace Layène.',
          'شاركوا في التعبئة المجتمعية للذكرى 148 عبر إنشاء ملصقكم الرسمي المخصص مجاناً مع فضاء لايين.',
          'Bokk ci yëngutu 148ᵉ atum Woote bi te defar sa affiche « Maa ngi fa ! » ci Espace Layène.',
        ),
      },
    ],
    actions: [
      { label: t('Créer mon affiche « J’y serai ! »', 'إنشاء ملصق «سأكون حاضراً!»', 'Defar sama affiche « Maa ngi fa ! »'), href: '/jy-serai' },
      { label: t('Lire le Sermon du Mahdi', 'قراءة خطبة المهدي', 'Jàng Kàddu Al Mahdi'), href: '/bibliotheque/sermon-du-mahdi' },
    ],
  },
  {
    slug: 'gamou',
    category: 'gamou',
    href: '/actualite/gamou',
    heroImage: '/images/bg-piliers-mosquee.jpg',
    heroPosition: 'center 42%',
    label: t('Gamou', 'المولد النبوي', 'Gàmmu'),
    eyebrow: t(
      'MAWLID AN-NABI · NUITS DE LOUANGES',
      'المولد النبوي الشريف · ليالي المديح',
      'MÀGGALU JUDDUG YONENT BI (PSL)',
    ),
    title: t(
      'Le Gamou dans la communauté layène',
      'المولد النبوي في الجماعة اللايينية',
      'Gàmmu ci mbooloo Layène bi',
    ),
    lead: t(
      'Célébration de la naissance du Prophète Mouhammad (PSL) et veillées de Gamou organisées à Yoff Diamalaye, Cambérène, Ngor, dans les régions et au sein de la diaspora autour du Coran et du Zikroulahi.',
      'إحياء ذكرى مولد النبي محمد صلى الله عليه وسلم وليالي المولد المنظمة في يوف ديامالاي وكامبيرين ونغور والمناطق والمهجر حول القرآن وذكر الله.',
      'Màggalu juddug Yonent bi Mouhammad (PSL) ak guddi Gàmmu yi ñuy amal ci Yoff Diamalaye, Cambérène, Ngor, ci réew mi ak bitim réew.',
    ),
    seoDescription: t(
      'Actualités, programmes et récits du Gamou (Mawlid) dans la communauté layène à Yoff, Cambérène, Ngor et dans la diaspora.',
      'أخبار وبرامج احتفالات المولد النبوي الشريف في الجماعة اللايينية بيوف وكامبيرين ونغور.',
      'Xibaar ak prograamu Gàmmu ci mbooloo Layène bi ci Yoff, Cambérène, Ngor ak bitim réew.',
    ),
    metrics: [
      { value: t('12 Rabî‘ I', '12 ربيع الأول', '12 Gàmmu'), label: t('Mawlid an-Nabi', 'المولد النبوي', 'Juddug Yonent bi') },
      { value: t('Zikroulahi', 'ذكر الله', 'Zikroulahi'), label: t('Veillées & chants', 'السهر والمديح', 'Guddi sikar') },
      { value: t('Yoff · Cambérène', 'يوف · كامبيرين', 'Yoff · Cambérène'), label: t('Foyers & Dahiras', 'المقامات والدوائر', 'Barab ak Dahira yi') },
    ],
    highlightsHeading: t(
      'L’esprit du Gamou layène',
      'روح المولد النبوي اللاييني',
      'Melokaanu Gàmmu ci Layène',
    ),
    highlights: [
      {
        tag: t('SPIRITUALITÉ · TAWHID', 'روحانية · التوحيد', 'DIINE · TAWHID'),
        title: t('L’unicité de Dieu et l’amour du Prophète (PSL)', 'توحيد الله ومحبة النبي صلى الله عليه وسلم', 'Bennal Yàlla ak mbëggeelu Yonent bi (PSL)'),
        body: t(
          'Les nuits de Gamou mettent en lumière la vie exemplaire du Prophète Mouhammad (PSL), son appel à la miséricorde, à la pureté morale et à la fraternité universelle.',
          'تسلط ليالي المولد الضوء على السيرة العطرة للنبي محمد صلى الله عليه وسلم ودعوته إلى الرحمة والطهارة الأخلاقية والأخوة الشاملة.',
          'Guddi Gàmmu yi dañuy fésal dundin gu rafet gu Yonent bi (PSL), yërmandeem, laabiram ak mbokk gi mu digle.',
        ),
      },
      {
        tag: t('VEILLÉES · ZIKR & DIWANES', 'ليالي الذكر والدواوين', 'GUDDI SIKAR AK DIWAAN YI'),
        title: t('Récitations du Coran et poèmes sacrés', 'تلاوة القرآن والقصائد الروحية', 'Jàng Alxuraan ak taalif yu sell yi'),
        body: t(
          'Les dahiras animent des veillées rythmées par les chants du Zikroulahi en chœur, les poèmes des grands poètes layènes et les enseignements des érudits de la communauté.',
          'تحيي الدوائر ليالي عامرة بأناشيد ذكر الله الجماعية وقصائد كبار الشعراء اللايينيين ودروس علماء الجماعة.',
          'Dahira yi dañuy yëngal guddi yi ak sikar yu neex, taalifi taalifkat Layène yi ak waxtaani boroom xam-xam yi.',
        ),
      },
      {
        tag: t('RAYONNEMENT · SÉNÉGAL & DIASPORA', 'إشعاع · السنغال والمهجر', 'TASAAW · SENEGAAL AK BITIM RÉEW'),
        title: t('Des rassemblements dans chaque foyer', 'لقاءات روحية في كل المراكز', 'Ndaje ci bépp gox'),
        body: t(
          'Au-delà de la nuit du 12 Rabî‘ al-Awwal, les Gamous de quartiers, de régions et de la diaspora prolongent tout au long de l’année la transmission auprès de la jeunesse.',
          'إلى جانب ليلة الثاني عشر من ربيع الأول، تواصل احتفالات المولد في الأحياء والمناطق والمهجر رسالة التبليغ والتربية طوال العام.',
          'Ci wetu guddi 12 Gàmmu, gàmmuy gox yi, réew mi ak bitim réew dañuy wéyal njàngale mi ci ndaw ñi at mépp.',
        ),
      },
    ],
    actions: [
      { label: t('Écouter les Poésies & Diwanes', 'استمع إلى القصائد والدواوين', 'Déglu Taalif ak Diwaan yi'), href: '/poesies' },
      { label: t('Découvrir les Lieux saints', 'اكتشف الأماكن المقدسة', 'Xam barab yu sell yi'), href: '/lieux-personnages/lieux-saints' },
    ],
  },
  {
    slug: 'niane',
    category: 'niane',
    href: '/actualite/niane',
    heroImage: '/images/hero-unite-blanc.jpg',
    heroPosition: 'center 35%',
    label: t('Niane', 'الدعاء والذكر', 'Ñaan'),
    eyebrow: t(
      'GUDDIK NIANE · PRIÈRES & INVOCATIONS',
      'ليالي الدعاء · الابتهال وتلاوة القرآن',
      'GUDDIK ÑAAN · ÑAAN AK ALXURAAN',
    ),
    title: t(
      'Les Niane : veillées de prières et de mémoire',
      'مجالس الدعاء والابتهال والوفاء',
      'Ñaan yi : guddi ñaan ak fàttaliku',
    ),
    lead: t(
      'Actualités et comptes rendus des séances de Niane (Guddik Niane) : récitations complètes du Saint Coran, prières pour la paix au Sénégal et dans le monde, et hommages aux guides et figures saintes de la confrérie.',
      'أخبار وتقارير مجالس الدعاء (ليالي الدعاء): ختمات القرآن الكريم، والدعاء للسلام في السنغال والعالم، وتخليد ذكرى الشيوخ والشخصيات الصالحة في الطريقة.',
      'Xibaari guddik Ñaan yi : jàng Alxuraan ju mat, ñaan ci jàmm ci Senegaal ak àddina bi, ak fàttaliku kilifa yu sell yu yoonu Layène bi.',
    ),
    seoDescription: t(
      'Calendrier, récits et enseignements des séances de Niane (Guddik Niane) organisées par la communauté layène à Yoff, Cambérène, Ngor et dans la diaspora.',
      'أخبار ومجالس الدعاء والذكر وتلاوة القرآن في الجماعة اللايينية.',
      'Xibaari guddik Ñaan yi ci mbooloo Layène bi ci Yoff, Cambérène, Ngor ak bitim réew.',
    ),
    metrics: [
      { value: t('Kamil', 'ختم القرآن', 'Kaamil'), label: t('Lectures du Coran', 'تلاوة القرآن', 'Jàng Alxuraan') },
      { value: t('Mémoire', 'الوفاء والذكرى', 'Fàttaliku'), label: t('Guides & Khalifs', 'الشيوخ والخلفاء', 'Kilifa ak Khalif yi') },
      { value: t('Paix & Unité', 'السلام والوحدة', 'Jàmm ak Bennoo'), label: t('Invocations collectives', 'الدعاء الجماعي', 'Ñaan mu bokk') },
    ],
    highlightsHeading: t(
      'Au cœur des séances de Niane',
      'في صميم مجالس الدعاء',
      'Ci biir guddik Ñaan yi',
    ),
    highlights: [
      {
        tag: t('RÉCITATION · SAINT CORAN', 'تلاوة القرآن الكريم', 'JÀNG ALXURAAN'),
        title: t('Lectures collectives du Kamil dès l’aube', 'ختمات جماعية للقرآن الكريم', 'Jàng Kaamil yu bokk'),
        body: t(
          'Chaque Niane s’ouvre par la lecture intégrale du Saint Coran répartie entre les fidèles et les daaras, suivie de prières formulées pour le repos des âmes, la prospérité et la concorde nationale.',
          'يُفتتح كل مجلس دعاء بتلاوة كاملة للقرآن الكريم تتوزع بين المريدين والمدارس القرآنية، تليها الأدعية لراحة الأرواح والازدهار والوئام الوطني.',
          'Bépp Ñaan dafay tàmbali ak jàng Alxuraan ju mat ci daara yi ak taalibe yi, topp ci ñaan ngir jàmm, wërsëg ak dëppoo.',
        ),
      },
      {
        tag: t('HOMMAGES · LIGNÉE SAINTE', 'تخليد السلف الصالح', 'FÀTTALIKU MAG ÑI'),
        title: t('Fidélité aux Khalifs et compagnons', 'الوفاء للخلفاء والصحابة', 'Sàmm coosaanu Khalif yi ak nawle yi'),
        body: t(
          'Les Niane dédiés aux Khalifs généraux, aux dignitaires et aux compagnons fondateurs rappellent leur exemplarité, leur science et leur dévouement au service de la communauté.',
          'تستحضر ليالي الدعاء المخصصة للخلفاء العامين والأعلام والصحابة المؤسسين سيرتهم العطرة وعلمهم وتفانيهم في خدمة الجماعة.',
          'Ñaan yi ñu jagleel Khalif yi, kilifa yi ak nawle yu njëkk yi dañuy fàttali seen jikko yu rafet, seen xam-xam ak seen liggéey.',
        ),
      },
      {
        tag: t('FRATERNITÉ · ENTRAIDE', 'الأخوة والتكافل', 'MBOKK AK JÀPPALANTE'),
        title: t('Partage, hospitalité et recueillement', 'التقاسم والكرم والسكينة', 'Teranga, séddoo ak dal'),
        body: t(
          'Moments de communion intergénérationnelle, les Niane rassemblent familles, jeunes et anciens dans la simplicité, le partage des repas (Berndel) et l’écoute des rappels spirituels.',
          'تشكل مجالس الدعاء لحظات تواصل بين الأجيال تجمع الأسر والشباب والشيوخ في بساطة وكرم ضيافة واستماع للمواعظ الروحية.',
          'Ñaan yi ay waxtuy booloo lañu diggante mag ñi ak ndaw ñi ci teranga, berndel ak déglu njàngale yu sell yi.',
        ),
      },
    ],
    actions: [
      { label: t('Découvrir les Khalifs généraux', 'سيرة الخلفاء العامين', 'Xam Khalif général yi'), href: '/lieux-personnages/khalifs' },
      { label: t('Consulter les horaires de prière', 'مواقيت الصلاة', 'Seet waxtuy julli'), href: '/horaires-priere' },
    ],
  },
  {
    slug: 'federation',
    category: 'federation',
    href: '/actualite/federation',
    heroImage: '/images/hero-jeunesse-pirogues.jpg',
    heroPosition: 'center 42%',
    label: t('Fédération', 'الفيدرالية', 'Fédération'),
    eyebrow: t(
      'FÉDÉRATION DES DAHIRAS LAYÈNES',
      'فيدرالية الدوائر اللايينية',
      'FÉDÉRATION BU DAHIRA LAYÈNE YI',
    ),
    title: t(
      'La Fédération : dahiras, jeunesse et actions',
      'الفيدرالية: الدوائر والشباب والعمل الاجتماعي',
      'Fédération bi : dahira yi, ndaw ñi ak liggéey yi',
    ),
    lead: t(
      'Vie des dahiras, assemblées de coordination, préparatifs logistiques de l’Appel, initiatives éducatives, sociales et culturelles portées par la Fédération au Sénégal et dans la diaspora.',
      'حياة الدوائر واجتماعات التنسيق والتحضيرات التنظيمية للنداء والمبادرات التربوية والاجتماعية والثقافية التي تقودها الفيدرالية في السنغال والمهجر.',
      'Dundug dahira yi, ndajey jëflante yi, waajtaayu Woote bi ak liggéeyi njàng, dimbalante ak aada yu Fédération bi ci Senegaal ak bitim réew.',
    ),
    seoDescription: t(
      'Actualités et activités de la Fédération des Dahiras Layènes : coordination communautaire, jeunesse, diaspora, solidarité et organisation de l’Appel.',
      'أخبار وأنشطة فيدرالية الدوائر اللايينية في السنغال والمهجر.',
      'Xibaar ak liggéeyi Fédération bu Dahira Layène yi ci Senegaal ak bitim réew.',
    ),
    metrics: [
      { value: t('Dahiras', 'الدوائر', 'Dahira yi'), label: t('Sénégal & Diaspora', 'السنغال والمهجر', 'Senegaal ak Bitim réew') },
      { value: t('Organisation', 'التنظيم', 'Njàggat'), label: t('Appel · Gamou · Niane', 'النداء · المولد · الدعاء', 'Woote · Gàmmu · Ñaan') },
      { value: t('Solidarité', 'التكافل', 'Dimbalante'), label: t('Actions sociales', 'مبادرات اجتماعية', 'Liggéeyu mbooloo') },
    ],
    highlightsHeading: t(
      'Missions clés de la Fédération',
      'المهام الرئيسية للفيدرالية',
      'Liggéey yu mag yu Fédération bi',
    ),
    highlights: [
      {
        tag: t('COORDINATION · DAHIRAS', 'التنسيق · الدوائر', 'JËFLANTE · DAHIRA YI'),
        title: t('Fédérer les sections locales et la diaspora', 'توحيد الفروع المحلية والمهجر', 'Booloo dahiray réew mi ak bitim réew'),
        body: t(
          'La Fédération assure la liaison entre les dahiras de Dakar, des régions du Sénégal et de la diaspora (Europe, Amérique, Afrique), dans l’écoute des orientations du Khalifat général.',
          'تتولى الفيدرالية الربط بين دوائر داكار ومناطق السنغال والمهجر في إطار توجيهات الخلافة العامة.',
          'Fédération bi dafay lëkkale dahiray Ndakaaru, gox yi ak bitim réew ci ànd ak ndigëli Khalifat général bi.',
        ),
      },
      {
        tag: t('LOGISTIQUE · GRANDS ÉVÉNEMENTS', 'التنظيم اللوجستي', 'WAAJTAAYU XEW-XEW YI'),
        title: t('Préparation de l’Appel et accueil des pèlerins', 'تنظيم النداء واستقبال الزوار', 'Waajtaayu Woote bi ak teral taalibe yi'),
        body: t(
          'Commissions d’organisation, accueil, santé, propreté, communication et sécurisation : des centaines de bénévoles œuvrent en amont de chaque grand rendez-vous layène.',
          'لجان التنظيم والاستقبال والصحة والنظافة والإعلام: مئات المتطوعين يعملون لإنجاح كل ملتقى ديني كبير للجماعة.',
          'Koomisiyoŋi teranga, wér-gu-yaram, setal ak jokkondoo : ay téeméeri ndaw dañuy liggéey ngir xew-xew yépp jaar yoon.',
        ),
      },
      {
        tag: t('ÉDUCATION & SOCIAL', 'التربية والعمل الاجتماعي', 'NJÀNG AK DIMBALANTE'),
        title: t('Transmission, conférences et entraide citoyenne', 'التكوين والمحاضرات والتكافل', 'Yar, waxtaan ak jàppalante'),
        body: t(
          'Journées culturelles, dons de sang, soutien aux daaras, conférences scientifiques et actions de salubrité incarnent les valeurs de pureté et de service chères à Seydina Limamou Lahi (PSL).',
          'الأيام الثقافية وحملات التبرع بالدم ودعم المدارس القرآنية والندوات العلمية تجسد قيم الطهارة والخدمة التي دعا إليها سيدنا الإمام المهدي.',
          'Bési aada, joxe deret, jàppale daara yi, waxtaani xam-xam ak setal gox yi dañuy wone jikko yu sell yu Seydina Limamou Lahi (PSL).',
        ),
      },
    ],
    actions: [
      { label: t('Contacter l’équipe Espace Layène', 'تواصل مع فريق فضاء لايين', 'Jokkondoo ak Espace Layène'), href: '/contact' },
      { label: t('Explorer la Bibliothèque', 'تصفح المكتبة', 'Seet Jumtukaay yi'), href: '/bibliotheque' },
    ],
  },
]

export const ACTUALITE_RUBRIC_SLUGS: readonly ActualiteRubricSlug[] = ACTUALITE_RUBRICS.map(
  (r) => r.slug,
)

export function getActualiteRubricBySlug(slug: string): ActualiteRubric | undefined {
  return ACTUALITE_RUBRICS.find((r) => r.slug === slug)
}

export function isActualiteRubricSlug(slug: string): slug is ActualiteRubricSlug {
  return ACTUALITE_RUBRICS.some((r) => r.slug === slug)
}

