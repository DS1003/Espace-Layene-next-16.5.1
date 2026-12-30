import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import pg from 'pg'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

function loadEnvFile(fileName) {
  const fullPath = path.join(rootDir, fileName)
  if (!fs.existsSync(fullPath)) return
  const lines = fs.readFileSync(fullPath, 'utf8').split(/\r?\n/)
  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const eqIdx = line.indexOf('=')
    if (eqIdx <= 0) continue
    const key = line.slice(0, eqIdx).trim()
    let val = line.slice(eqIdx + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    if (!(key in process.env)) {
      process.env[key] = val
    }
  }
}

loadEnvFile('.env.local')
loadEnvFile('.env')

function normalizeTls(raw) {
  try {
    const parsed = new URL(raw)
    if (parsed.searchParams.get('sslmode') === 'require') {
      parsed.searchParams.set('sslmode', 'verify-full')
    }
    return parsed.toString()
  } catch {
    return raw
  }
}

const rawConnectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL
if (!rawConnectionString) {
  console.error('Missing DATABASE_URL_UNPOOLED / DATABASE_URL.')
  process.exit(1)
}

const SEED_ARTICLES = [
  // ===================== APPEL (2) =====================
  {
    slug: 'appel-2027-147e-edition-camberene-ngor-yoff',
    category: 'appel',
    featured: true,
    author: 'Rédaction Espace Layène',
    coverImage: '/images/bg-event-appel.jpg',
    publishedAt: '2026-12-28T10:00:00Z',
    titleFr: '147ᵉ anniversaire de l’Appel : cap sur les 09 et 10 janvier 2027 à Cambérène, Ngor et Yoff',
    titleAr: 'الذكرى 147 لنداء سيدنا الإمام المهدي: موعد 09 و10 يناير 2027 في كامبيرين ونغور ويوف',
    titleWo: '147ᵉ atum Woote bi : 09 ak 10 sanwiye 2027 ci Cambérène, Ngor ak Yoff',
    excerptFr:
      'La communauté layène du Sénégal et de la diaspora se prépare à célébrer le 147ᵉ anniversaire de l’Appel historique lancé par Seydina Limamou Lahi (PSL) en 1883, autour de la pureté, de la paix et du Zikroulahi.',
    excerptAr:
      'تستعد الجماعة اللايينية في السنغال والمهجر لإحياء الذكرى 147 للنداء التاريخي الذي أطلقه سيدنا الإمام المهدي لاي عام 1883 حول الطهارة والسلام وذكر الله.',
    excerptWo:
      'Mbooloo Layène bi ci Senegaal ak bitim réew mi ngi waajal 147ᵉ atum Woote bi Seydina Limamou Lahi (PSL) defoon ci 1883 ci laabir, jàmm ak Zikroulahi.',
    contentFr: `Au nom de Dieu, le Tout Miséricordieux, le Très Miséricordieux.

Les 09 et 10 janvier 2027, la communauté layène commémorera le 147ᵉ anniversaire de l’Appel historique lancé par Seydina Limamou Lahi al-Mahdi (PSL) le 1ᵉʳ Chaabane 1301 de l’Hégire (mai 1883) à Yoff. Ce grand rendez-vous spirituel rassemble chaque année des centaines de milliers de fidèles vêtus de blanc venus des régions du Sénégal, d’Afrique et de la diaspora.

I. Trois foyers saints unis dans la ferveur

La célébration se déploie traditionnellement sur les trois sanctuaires fondateurs de la presqu’île du Cap-Vert : Cambérène, Ngor et Yoff. Dès la première journée, les délégations convergent vers Cambérène et la grotte sacrée d’Almadies-Ngor pour des séances ininterrompues de Zikroulahi, des lectures du Saint Coran et des conférences consacrées au message universel de l’Appel.

Le second jour culmine à Yoff Diamalaye, berceau originel de la confrérie, avec la cérémonie officielle présidée sous l’autorité du Khalifat général des Layènes. Les prises de parole rappellent les valeurs cardinales enseignées par le Mahdi (PSL) : l’unicité absolue de Dieu, la propreté intérieure et extérieure, la droiture, le respect des parents et l’entraide fraternelle.

II. Mobilisation communautaire et repères pratiques

En amont des 09 et 10 janvier 2027, les commissions d’organisation, les dahiras et la jeunesse layène coordonnent l’accueil, la logistique, la santé, l’assainissement et la communication. Sur Espace Layène, les fidèles peuvent d’ores et déjà préparer leur pèlerinage en consultant les textes de la Bibliothèque, les horaires de prière de Yoff et l’atelier dédié à l’affiche officielle « J’y serai ! ».

Que la paix et la bénédiction de Dieu accompagnent tous les préparatifs de cette 147ᵉ édition.`,
    contentAr: `بسم الله الرحمن الرحيم.

يومي 09 و10 يناير 2027، تحيي الجماعة اللايينية الذكرى 147 للنداء التاريخي الذي أطلقه سيدنا الإمام المهدي لاي عليه السلام في غرة شعبان 1301 هـ بمدينة يوف، حيث يجتمع المريدون باللباس الأبيض في أجواء من السكينة والتآخي وذكر الله.

تمتد فعاليات هذه الذكرى المباركة بين المقامات الثلاثة التاريخية: كامبيرين ونغور ويوف ديامالاي، بتلاوات قرآنية ومجالس للذكر ومحاضرات علمية تستحضر قيم التوحيد والطهارة والسلام والتضامن.`,
    contentWo: `Ci turu Yàlla miy Boroom yërmande ju yaatu ji.

Ci 09 ak 10 sanwiye 2027, mbooloo Layène bi dina màggal 147ᵉ atum Woote bu Seydina Limamou Lahi al-Mahdi (PSL) ci Cambérène, Ngor ak Yoff. Taalibe yi sol lu weex dañuy daje ngir Zikroulahi, jàng Alxuraan ak déglu kàddu jàmm ak jub.

Ci Espace Layène, man ngeen jàng téere yi ci Jumtukaay yi, seet waxtuy julli te defar seen affiche « Maa ngi fa ! ».`,
  },
  {
    slug: 'sens-spirituel-appel-1er-chaabane-1301',
    category: 'appel',
    featured: false,
    author: 'Commission Culture & Mémoire',
    coverImage: '/images/hero-mosquee-cotiere.png',
    publishedAt: '2026-12-22T09:30:00Z',
    titleFr: 'Comprendre la portée de l’Appel du 1ᵉʳ Chaabane : pureté, égalité et retour à Dieu',
    titleAr: 'فهم أبعاد نداء غرة شعبان: الطهارة والمساواة والرجوع إلى الله',
    titleWo: 'Xam njariñu Woote bu 1ᵉʳ Baraxlu : laabir, yemale ak dellu ci Yàlla',
    excerptFr:
      'Retour sur le sens profond de l’Appel lancé à Yoff en 1883 : un message de réforme morale, de fraternité sans distinction et de fidélité au Coran et à la Sunna.',
    excerptAr:
      'قراءة في المعنى العميق للنداء المنطلق من يوف عام 1883: رسالة إصلاح أخلاقي وأخوة خالصة ووفاء للقرآن والسنة.',
    excerptWo:
      'Dellu ci maanaam Woote bi tàmbali Yoff ci 1883 : kàddu yeesal jikko, mbokk mu amul séddale ak topp Alxuraan ak Sunna.',
    contentFr: `Lorsque Seydina Limamou Lahi (PSL) lança son Appel à Yoff le 1ᵉʳ Chaabane 1301 H, il invita les hommes et les femmes de son temps — et des générations futures — à un retour sincère vers Dieu.

I. Le blanc, symbole de pureté et d’égalité

L’un des signes les plus visibles de l’Appel demeure le port du blanc par tous les fidèles, sans distinction d’origine ni de statut social. Cette sobriété vestimentaire traduit une exigence plus vaste : purifier son cœur de l’orgueil, cultiver la véracité dans la parole et préserver la dignité de chaque être humain.

II. Une transmission vivante de génération en génération

À travers l’œuvre complémentaire de Seydina Issa Rohou Lahi (PSL), premier Khalif général, l’Appel s’est enraciné dans une organisation communautaire solide, ouverte au dialogue et au savoir. Relire aujourd’hui les sermons fondateurs permet à la jeunesse layène de relier la ferveur du pèlerinage à une éthique quotidienne exigeante.`,
    contentAr: `عندما أطلق سيدنا الإمام المهدي لاي نداءه في يوف غرة شعبان 1301 هـ، دعا الناس إلى التوبة الصادقة وتوحيد الله والطهارة والمساواة. ويظل اللباس الأبيض رمزاً للصفاء والبساطة والأخوة الصادقة بين جميع المؤمنين.`,
    contentWo: `Bi Seydina Limamou Lahi (PSL) defee Woote bi ci Yoff, woo na nit ñépp ci dellu ci Yàlla, laabir xol ak yemale diggante nit ñi. Sol lu weex mi ngi wone laabir, mbokk ak njub ci lépp.`,
  },

  // ===================== GAMOU (2) =====================
  {
    slug: 'gamou-yoff-diamalaye-camberene-nuits-zikroulahi',
    category: 'gamou',
    featured: false,
    author: 'Rédaction Espace Layène',
    coverImage: '/images/bg-piliers-mosquee.jpg',
    publishedAt: '2026-12-26T15:00:00Z',
    titleFr: 'Gamou à Yoff Diamalaye et Cambérène : ferveur, Zikroulahi et enseignement de la Sîra',
    titleAr: 'المولد النبوي في يوف ديامالاي وكامبيرين: خشوع وذكر الله ودروس في السيرة',
    titleWo: 'Gàmmu ci Yoff Diamalaye ak Cambérène : sikar, Alxuraan ak njàngale ci dundug Yonent bi',
    excerptFr:
      'Entre récitations coraniques, chants du Zikroulahi et causeries sur la vie du Prophète Mouhammad (PSL), les nuits de Gamou illuminent les foyers layènes et rassemblent toutes les générations.',
    excerptAr:
      'بين تلاوة القرآن ومجالس ذكر الله ودروس السيرة النبوية العطرة، تضيء ليالي المولد المقامات اللايينية وتجمع مختلف الأجيال.',
    excerptWo:
      'Diggante jàng Alxuraan, sikar ak waxtaan ci dundug Yonent bi (PSL), guddi Gàmmu yi dañuy leeral barab Layène yépp.',
    contentFr: `La célébration du Gamou (Mawlid an-Nabi) occupe une place éminente dans la vie spirituelle de la communauté layène. Commémorant la naissance du Prophète Mouhammad (PSL), cette nuit bénie se vit à Yoff Diamalaye, à Cambérène, à Ngor et dans l’ensemble des dahiras dans une atmosphère de recueillement et de gratitude.

I. Des veillées rythmées par le Coran et les Diwanes

Dès la tombée de la nuit, les mosquées et esplanades accueillent les fidèles pour la lecture du Saint Coran, suivie des chœurs de Zikroulahi et de l’interprétation des poèmes des grands chantres layènes tels que Mame Libasse Niang, Imam Sakhir Gaye ou Cheikh Mbacké Laye.

II. La Sîra comme boussole pour la jeunesse

Les conférences animées par les érudits et imams reviennent sur les enseignements intemporels de la Sîra : la miséricorde envers autrui, l’attachement au savoir, la patience dans l’épreuve et le sens des responsabilités sociales. Le Gamou devient ainsi une école vivante de piété et de citoyenneté.`,
    contentAr: `يحتل المولد النبوي الشريف مكانة رفيعة في الحياة الروحية للجماعة اللايينية. ففي يوف ديامالاي وكامبيرين ونغور، تجتمع الأسر والدوائر لإحياء هذه الليلة المباركة بتلاوة القرآن الكريم والذكر الجماعي ودروس السيرة النبوية.`,
    contentWo: `Màggalu Gàmmu am na barab bu mag ci diiney mbooloo Layène bi. Ci Yoff Diamalaye, Cambérène ak Ngor, taalibe yi dañuy daje ngir jàng Alxuraan, sikar ak déglu taalifi mag ñi ak waxtaan ci dundug Yonent bi (PSL).`,
  },
  {
    slug: 'gamous-dahiras-regions-diaspora-calendrier-spirituel',
    category: 'gamou',
    featured: false,
    author: 'Correspondants Dahiras',
    coverImage: '/images/bibliotheque-espace-layene.jpg',
    publishedAt: '2026-12-18T11:15:00Z',
    titleFr: 'Gamous des dahiras dans les régions et la diaspora : faire vivre le message toute l’année',
    titleAr: 'ليالي المولد في دوائر المناطق والمهجر: إشعاع روحي متواصل على مدار السنة',
    titleWo: 'Gàmmuy dahira yi ci gox yi ak bitim réew : wéyal njàngale mi at mépp',
    excerptFr:
      'De Rufisque à Saint-Louis, de Thiès jusqu’en Europe et en Amérique du Nord, les Gamous locaux renforcent la cohésion communautaire et l’ancrage spirituel des familles layènes.',
    excerptAr:
      'من روفيسك إلى سانت لويس وتييس وصولاً إلى أوروبا وأمريكا الشمالية، تعزز ليالي المولد المحلية التماسك المجتمعي والارتباط الروحي.',
    excerptWo:
      'Li ko dale Tëngéej ba Ndar, Cees ba Tugal ak Amerik, gàmmuy dahira yi dañuy dëgëral bennoo ak diiney njaboot yi.',
    contentFr: `Tout au long de l’année lunaire, les dahiras layènes organisent dans les quartiers de Dakar, les régions du Sénégal et les villes de la diaspora des journées et nuits de Gamou dédiées au rappel de Dieu et à la fraternité.

I. Des espaces de rencontre ouverts à tous

Ces rassemblements associent généralement une matinée de lecture du Coran (Kamil), un panel thématique consacré à l’éducation religieuse ou à la vie sociale, puis une veillée de chants religieux en présence de délégations de la famille maraboutique.

II. Maintenir le lien vivant avec les sanctuaires

Pour les membres de la diaspora, ces rendez-vous sont essentiels : ils offrent aux enfants nés loin de Yoff et de Cambérène un contact direct avec la langue wolof, les poèmes layènes, la spiritualité du Mahdi (PSL) et la solidarité des aînés.`,
    contentAr: `على مدار السنة الهجرية، تنظم الدوائر اللايينية في المناطق والمهجر ليالي المولد والمجالس العلمية التي تجمع الأسر والشباب وتحافظ على صلة الأجيال الجديدة بالتراث الروحي للمقامات المقدسة.`,
    contentWo: `Ci at mépp, dahira Layène yi ci Senegaal ak bitim réew dañuy amal ay Gàmmu ak waxtaani diine yu yeesal mbokk gi te dimbali ndaw ñi ba ñu xam seen cosaan.`,
  },

  // ===================== NIANE (2) =====================
  {
    slug: 'guddik-niane-prieres-collectives-paix-memoire-layene',
    category: 'niane',
    featured: false,
    author: 'Rédaction Espace Layène',
    coverImage: '/images/hero-unite-blanc.jpg',
    publishedAt: '2026-12-25T18:00:00Z',
    titleFr: 'Guddik Niane : les nuits de prières et de lecture du Coran au cœur de la tradition layène',
    titleAr: 'ليالي الدعاء (غوديك نيان): مجالس الابتهال وختم القرآن في صميم التراث اللاييني',
    titleWo: 'Guddik Ñaan : guddi ñaan ak jàng Alxuraan ci biir aada Layène',
    excerptFr:
      'Moments privilégiés de ferveur silencieuse et d’invocations collectives, les séances de Niane honorent la mémoire des guides de la lignée et appellent la paix sur le Sénégal et la Oumma.',
    excerptAr:
      'لحظات روحانية جامعة للابتهال وتلاوة القرآن، تخلد مجالس الدعاء ذكرى شيوخ الطريقة وتبتهل بالسلام للسنغال والأمة.',
    excerptWo:
      'Ay waxtuy ñaan ak jàng Alxuraan yu am solo : guddik Ñaan yi dañuy fàttaliku kilifa yu sell yi te ñaan jàmm ci réew mi.',
    contentFr: `Dans le calendrier religieux de la communauté layène, les Niane (ou Guddik Niane) constituent des rendez-vous spirituels majeurs. Ils conjuguent la lecture intégrale du Saint Coran, le Zikroulahi et les prières collectives élevées pour la paix, la santé, la stabilité sociale et la miséricorde divine.

I. Fidélité et reconnaissance envers les figures fondatrices

De nombreux Niane annuels sont consacrés à la mémoire des Khalifs généraux, des descendants de Seydina Limamou Lahi (PSL) et des compagnons de la première heure. En retraçant leurs parcours d’humilité et de service, ces rencontres rappellent que l’héritage layène se transmet d’abord par l’exemple.

II. Un rythme qui allie recueillement et hospitalité

La journée débute habituellement par la lecture de plusieurs Kamils par les daaras et les fidèles, suivie du partage fraternel (Berndel) puis des interventions des érudits et de la grande prière de clôture. Chacun en repart apaisé et fortifié dans sa foi.`,
    contentAr: `تشكل ليالي الدعاء (غوديك نيان) محطات روحانية بارزة في التقويم الديني للجماعة اللايينية، حيث تجتمع ختمات القرآن الكريم مع الأدعية الجماعية للسلام والاستقرار، واستحضار سيرة الخلفاء والشيوخ المؤسسين.`,
    contentWo: `Ci yoonu Layène, guddik Ñaan yi ay ndaje yu sell lañu fu ñuy jàng Kaamil, sikar te ñaan jàmm ci Senegaal ak àddina bi, di fàttaliku kilifa ak Khalif yu mag yi.`,
  },
  {
    slug: 'niane-paix-unite-nationale-solidarite-foyers-layenes',
    category: 'niane',
    featured: false,
    author: 'Commission Spirituelle',
    coverImage: '/images/hero-mosquee-cotiere.png',
    publishedAt: '2026-12-15T14:20:00Z',
    titleFr: 'Séances de Niane pour la paix et la concorde : les foyers de Yoff, Cambérène et Ngor unis dans l’invocation',
    titleAr: 'مجالس الدعاء من أجل السلام والوئام الوطني في يوف وكامبيرين ونغور',
    titleWo: 'Ñaan ci jàmm ak dëppoo : Yoff, Cambérène ak Ngor boole seen kàddu',
    excerptFr:
      'À l’initiative des foyers religieux et des dahiras, des journées de récitation du Coran et de prières réunissent fidèles et imams autour des valeurs de concorde et de fraternité.',
    excerptAr:
      'بمبادرة من المقامات الدينية والدوائر، تجمع أيام تلاوة القرآن والدعاء الأئمة والمريدين حول قيم الوئام والأخوة.',
    excerptWo:
      'Ci ndigëlu kër yu sell yi ak dahira yi, ay bési jàng Alxuraan ak ñaan dañuy booloo imam yi ak taalibe yi ngir jàmm ak mbokk.',
    contentFr: `Fidèles à l’enseignement pacifique de Seydina Limamou Lahi (PSL) et de Seydina Issa Rohou Lahi (PSL), les mosquées et foyers layènes organisent régulièrement des journées spéciales de Niane dédiées à la paix sociale, à la réussite de la jeunesse et à la solidarité envers les plus vulnérables.

I. L’invocation au service du bien commun

Réunis autour des imams et des maîtres coraniques, les fidèles récitent le Livre saint et formulent des prières pour un hivernage fécond, la protection des familles, la concorde nationale et la paix entre les peuples.

II. Prolonger la prière par l’action concrète

Dans l’éthique layène, la prière sincère s’accompagne toujours d’actes de bienfaisance : soutien aux familles démunies, visite aux malades, entraide de voisinage et attention constante portée à l’éducation des enfants.`,
    contentAr: `وفاءً لتعاليم السلام التي أرساها سيدنا الإمام المهدي وسيدنا عيسى روح الله، تنظم المساجد والمقامات اللايينية أياماً خاصة للدعاء وتلاوة القرآن من أجل السلم الاجتماعي ونجاح الشباب والتضامن مع المحتاجين.`,
    contentWo: `Ci topp njàngaley jàmm yu Seydina Limamou Lahi (PSL) ak Seydina Issa Rohou Lahi (PSL), jàkka yi dañuy amal ay bési Ñaan ngir jàmm, tawfeexu ndaw ñi ak dimbalante.`,
  },

  // ===================== FÉDÉRATION (2) =====================
  {
    slug: 'federation-dahiras-layenes-coordination-appel-2027',
    category: 'federation',
    featured: false,
    author: 'Cellule Communication · Fédération',
    coverImage: '/images/hero-jeunesse-pirogues.jpg',
    publishedAt: '2026-12-27T16:30:00Z',
    titleFr: 'Fédération des Dahiras Layènes : réunions de coordination et feuille de route pour l’Appel 2027',
    titleAr: 'فيدرالية الدوائر اللايينية: اجتماعات التنسيق وخارطة الطريق لنداء 2027',
    titleWo: 'Fédération bu Dahira Layène yi : ndajey jëflante ak waajtaayu Woote 2027',
    excerptFr:
      'Les responsables des dahiras de Dakar, des régions et de la diaspora se mobilisent autour des commissions logistiques, sanitaires, culturelles et numériques en vue du 147ᵉ anniversaire.',
    excerptAr:
      'يجتمع مسؤولو الدوائر في داكار والمناطق والمهجر حول اللجان التنظيمية والصحية والثقافية والرقمية استعداداً للذكرى 147 للنداء.',
    excerptWo:
      'Kilifay dahira yi ci Ndakaaru, gox yi ak bitim réew dañuy daje ngir waajal teranga, wér-gu-yaram, setal ak jokkondoo ci 147ᵉ atum Woote bi.',
    contentFr: `La Fédération des Dahiras Layènes joue un rôle central dans la structuration de la vie associative et religieuse de la communauté. À l’approche du 147ᵉ anniversaire de l’Appel (09–10 janvier 2027), les assemblées de coordination se multiplient sous l’égide des autorités religieuses.

I. Des commissions mobilisées sur tous les fronts

Accueil et hébergement des délégations, dispositif médical et don de sang, opérations d’assainissement à Yoff, Cambérène et Ngor, sécurité des accès et couverture médiatique : chaque dahira apporte sa contribution concrète au bon déroulement des cérémonies.

II. La jeunesse et le numérique au service de la transmission

La nouvelle génération de cadres, d’étudiants et de créateurs layènes renforce également le rayonnement de la communauté sur les plateformes numériques, afin de rendre accessibles les sermons, les poèmes, les programmes officiels et les directs à toute la diaspora.`,
    contentAr: `تؤدي فيدرالية الدوائر اللايينية دوراً محورياً في تنظيم الحياة الجمعوية والدينية للجماعة. ومع اقتراب الذكرى 147 للنداء (09–10 يناير 2027)، تتكثف اجتماعات التنسيق بين اللجان التنظيمية والصحية والإعلامية لإنجاح الاستقبال في يوف وكامبيرين ونغور.`,
    contentWo: `Fédération bu Dahira Layène yi am na liggéey bu mag ci waajtaayu 147ᵉ atum Woote bi (09–10 sanwiye 2027). Koomisiyoŋ yépp (teranga, wér-gu-yaram, setal, jokkondoo) ñu ngi jëflante ci Yoff, Cambérène ak Ngor.`,
  },
  {
    slug: 'federation-actions-sociales-salubrite-education-jeunesse',
    category: 'federation',
    featured: false,
    author: 'Rédaction Espace Layène',
    coverImage: '/images/bibliotheque-espace-layene.jpg',
    publishedAt: '2026-12-20T10:45:00Z',
    titleFr: 'Salubrité, dons de sang et soutien aux daaras : l’engagement citoyen des dahiras layènes',
    titleAr: 'النظافة والتبرع بالدم ودعم المدارس القرآنية: الالتزام المواطن للدوائر اللايينية',
    titleWo: 'Setal gox yi, joxe deret ak jàppale daara yi : liggéeyu mbooloo bu dahira Layène yi',
    excerptFr:
      'Fidèles à l’exigence de propreté et d’entraide prônée par Seydina Limamou Lahi (PSL), les sections de la Fédération multiplient les journées citoyennes et actions solidaires.',
    excerptAr:
      'وفاءً لقيم النظافة والتكافل التي دعا إليها سيدنا الإمام المهدي، تضاعف فروع الفيدرالية المبادرات المواطنة والأعمال التضامنية.',
    excerptWo:
      'Ci topp laabir ak dimbalante gu Seydina Limamou Lahi (PSL) digle, dahira yu Fédération bi dañuy yokk bési setal ak jàppalante.',
    contentFr: `Au-delà des grandes commémorations religieuses, l’engagement quotidien des dahiras de la Fédération se traduit par des initiatives citoyennes concrètes au profit des populations de Dakar et des régions.

I. Journées de nettoiement et préservation du littoral

Héritière d’une tradition qui place la propreté au cœur de la foi, la jeunesse layène organise régulièrement des journées de salubrité autour des mosquées, des plages de Yoff, Ngor et Cambérène ainsi que dans les quartiers environnants.

II. Solidarité sanitaire et accompagnement éducatif

Campagnes de don de sang en partenariat avec les structures hospitalières, appui en fournitures aux daaras et aux élèves, conférences sur l’éthique et l’entrepreneuriat : autant d’actions qui témoignent d’une foi vivante, utile et tournée vers le prochain.`,
    contentAr: `إلى جانب المناسبات الدينية الكبرى، يتجلى حضور دوائر الفيدرالية في مبادرات ميدانية ملموسة: حملات النظافة وحماية الساحل، والتبرع بالدم، ودعم المدارس القرآنية والطلبة، وتنظيم الندوات التربوية.`,
    contentWo: `Ci wetu xew-xewi diine yi, ndawi dahira yu Fédération bi dañuy amal ay bési setal ci jàkka yi ak tefesu Yoff, Ngor ak Cambérène, joxe deret te jàppale daara yi ak ndongo yi.`,
  },
]

function estimateReadingMinutes(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 210))
}

const client = new pg.Client({ connectionString: normalizeTls(rawConnectionString) })

try {
  await client.connect()
  let inserted = 0
  let skipped = 0

  for (const art of SEED_ARTICLES) {
    const readingMinutes = estimateReadingMinutes(art.contentFr)
    const res = await client.query(
      `INSERT INTO articles (
        slug, title_fr, title_ar, title_wo,
        excerpt_fr, excerpt_ar, excerpt_wo,
        content_fr, content_ar, content_wo,
        category, author, cover_image,
        status, featured, reading_minutes, published_at
      ) VALUES (
        $1, $2, $3, $4,
        $5, $6, $7,
        $8, $9, $10,
        $11, $12, $13,
        'published', $14, $15, $16
      )
      ON CONFLICT (slug) DO NOTHING
      RETURNING id, slug, category`,
      [
        art.slug,
        art.titleFr,
        art.titleAr,
        art.titleWo,
        art.excerptFr,
        art.excerptAr,
        art.excerptWo,
        art.contentFr,
        art.contentAr,
        art.contentWo,
        art.category,
        art.author,
        art.coverImage,
        art.featured,
        readingMinutes,
        art.publishedAt,
      ],
    )
    if (res.rowCount > 0) {
      inserted += 1
      console.log(`SEEDED #${res.rows[0].id} [${res.rows[0].category}] /actualite/${res.rows[0].slug}`)
    } else {
      skipped += 1
      console.log(`SKIP [${art.category}] ${art.slug} (already exists)`)
    }
  }

  const summary = await client.query(
    `SELECT category, COUNT(*)::int AS count
     FROM articles
     WHERE status = 'published'
     GROUP BY category
     ORDER BY category`,
  )
  console.log(`\nDone: ${inserted} inserted, ${skipped} skipped.`)
  console.log('Published articles by category:', summary.rows)
} finally {
  await client.end()
}

