import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

import styles from './index.module.css';

const screenshotDir = {
  en: 'en',
  'pt-BR': 'pt-br',
  de: 'de',
};

// All page copy lives here, keyed by locale.
const copy = {
  en: {
    title: 'Your Health History, Always With You',
    description:
      'Vitae keeps your complete health history on your phone, private by design.',
    headline: 'Your health history.',
    headlineAccent: 'In your hands.',
    heroSub:
      'I lost years of my medical records overnight. I built Vitae so it never happens again, to anyone.',
    langLine: 'Available in English, Português (BR), Deutsch',
    appStoreAlt: 'Download on the App Store',
    playStoreAlt: 'Get it on Google Play',
    heroScreenAlt: 'Vitae app — medical history timeline',
    stripTitle: 'See it in action',
    stripSub:
      "A calm, clear home for your health history. Here's what it looks like inside.",
    shots: [
      ['01-history.png', 'Medical History'],
      ['02-calendar.png', 'Calendar'],
      ['03-visit-details.png', 'Appointment details'],
      ['04-medication.png', 'Medication reminders'],
      ['05-app-prep-1.png', 'Prepare for consultation'],
      ['06-app-prep-2.png', 'Preparation notes'],
      ['07-sos.png', 'Emergency info'],
      ['08-insights-1.png', 'Insights'],
      ['09-insights-2.png', 'Trends & vitals'],
      ['10-practitioner.png', 'Practitioners'],
    ],
    featureBlocks: [
      {
        img: '06-app-prep-2.png',
        flip: false,
        heading: 'Walk in prepared.',
        text: 'Before an appointment, Vitae puts together a PDF summary of your health history — visits, medications, vaccinations, and open questions. Hand it to your doctor and skip the twenty minutes of trying to remember.',
      },
      {
        img: '01-history.png',
        flip: true,
        heading: 'Everything in one place.',
        text: "Appointments, documents, and vaccinations live on a single timeline. Scroll back through years of your health history the way you'd scroll through photos — it's all there, in order.",
      },
      {
        img: '11-backup.png',
        flip: false,
        heading: 'Yours to keep.',
        text: 'Export a full backup whenever you like and restore it on any device — or turn on optional cloud backup to your own Google Drive or iCloud. Either way, your health history travels with you, not with a company.',
      },
    ],
    storyTitle: 'Why I built Vitae',
    story: [
      'I had been going to the same hospital my whole life: same dermatologist, same doctors, same physical folder they kept for me there. One day I showed up for an appointment and my record was just gone. Empty folder. Years of visits, diagnoses, and notes, vanished.',
      "It turned out the hospital had erased everything when I switched from my dad's health insurance to my mom's. As if I had become a different person.",
      'I was studying Computer Science at the time, and I made a decision: I would build the app I wished had existed. One where I own my health history. Not a hospital, not an insurance company.',
      'That app is Vitae.',
    ],
    pillars: [
      [
        'Private by design',
        'Your data lives on your device. Cloud backup is optional and under your control. No tracking, no compromise.',
      ],
      [
        'Fully yours',
        'Export, share, or delete your records at any time. You own your health story.',
      ],
      ['Built for real life', 'Used every day by the developer herself.'],
    ],
    ctaHeadline: 'Start keeping your health history.',
    ctaBio:
      "I'm Mariana, a software engineer. I built Vitae for myself first. I use it for every appointment, every exam result, every new medication. If it works for me, I think it'll work for you too.",
    ctaRoadmapBefore: 'You can see the Roadmap for Vitae and even make requests ',
    ctaRoadmapLink: 'here',
    ctaRoadmapAfter: '.',
    ctaContactBefore: 'Contact me at ',
    ctaContactLink: 'mrbt.software@gmail.com',
  },
  'pt-BR': {
    title: 'Seu Histórico de Saúde, Sempre com Você',
    description:
      'O Vitae mantém seu histórico completo de saúde no celular, privado por design.',
    headline: 'Seu histórico de saúde.',
    headlineAccent: 'Nas suas mãos.',
    heroSub:
      'Eu perdi anos de registros médicos da noite pro dia. Criei o Vitae para que isso nunca mais aconteça, com ninguém.',
    langLine: 'Disponível em English, Português (BR), Deutsch',
    appStoreAlt: 'Disponível na App Store',
    playStoreAlt: 'Disponível no Google Play',
    heroScreenAlt: 'App Vitae — linha do tempo do histórico médico',
    stripTitle: 'Veja em ação',
    stripSub:
      'Um lar calmo e organizado para seu histórico de saúde. É assim por dentro.',
    shots: [
      ['01-history.png', 'Histórico Médico'],
      ['02-calendar.png', 'Agenda'],
      ['03-visit-details.png', 'Detalhes da consulta'],
      ['04-medication.png', 'Lembretes de medicamentos'],
      ['05-app-prep-1.png', 'Preparação para consulta'],
      ['06-app-prep-2.png', 'Notas de preparação'],
      ['07-sos.png', 'Informações de emergência'],
      ['08-insights-1.png', 'Insights'],
      ['09-insights-2.png', 'Tendências e dados vitais'],
      ['10-practitioner.png', 'Profissionais'],
    ],
    featureBlocks: [
      {
        img: '06-app-prep-2.png',
        flip: false,
        heading: 'Chegue preparado.',
        text: 'Antes de uma consulta, o Vitae monta um resumo em PDF do seu histórico de saúde — consultas, medicamentos, vacinas e dúvidas em aberto. Entregue ao seu médico e pule os vinte minutos tentando lembrar de tudo.',
      },
      {
        img: '01-history.png',
        flip: true,
        heading: 'Tudo em um só lugar.',
        text: 'Consultas, documentos e vacinas vivem em uma única linha do tempo. Volte anos no seu histórico de saúde do jeito que você navega pelas suas fotos — está tudo lá, em ordem.',
      },
      {
        img: '11-backup.png',
        flip: false,
        heading: 'Seu, para guardar.',
        text: 'Exporte um backup completo quando quiser e restaure em qualquer aparelho — ou ative o backup opcional na nuvem, no seu próprio Google Drive ou iCloud. De qualquer forma, seu histórico de saúde viaja com você, não com uma empresa.',
      },
    ],
    storyTitle: 'Por que criei o Vitae',
    story: [
      'Eu fui ao mesmo hospital a vida toda: mesma dermatologista, mesmos médicos, mesma pasta física que guardavam para mim lá. Um dia apareci para uma consulta e meu prontuário tinha sumido. Pasta vazia. Anos de consultas, diagnósticos e anotações, apagados.',
      'Descobri que o hospital tinha apagado tudo quando mudei do plano de saúde do meu pai para o da minha mãe. Como se eu tivesse virado outra pessoa.',
      'Eu estudava Ciência da Computação na época e tomei uma decisão: criaria o aplicativo que eu gostaria que existisse. Um onde eu sou dona do meu histórico de saúde. Não um hospital, não uma operadora de plano.',
      'Esse aplicativo é o Vitae.',
    ],
    pillars: [
      [
        'Privado por design',
        'Seus dados vivem no seu aparelho. O backup na nuvem é opcional e está sob seu controle. Sem rastreamento, sem concessões.',
      ],
      [
        'Totalmente seu',
        'Exporte, compartilhe ou exclua seus registros a qualquer momento. Sua história de saúde pertence a você.',
      ],
      [
        'Feito para a vida real',
        'Usado todos os dias pela própria desenvolvedora.',
      ],
    ],
    ctaHeadline: 'Comece a guardar seu histórico de saúde.',
    ctaBio:
      'Sou a Mariana, engenheira de software. Criei o Vitae primeiro para mim. Uso em cada consulta, cada resultado de exame, cada novo medicamento. Se funciona para mim, acredito que vai funcionar para você também.',
    ctaRoadmapBefore: 'Você pode ver o Roadmap do Vitae e até fazer pedidos ',
    ctaRoadmapLink: 'aqui',
    ctaRoadmapAfter: '.',
    ctaContactBefore: 'Fale comigo em ',
    ctaContactLink: 'mrbt.software@gmail.com',
  },
  de: {
    title: 'Ihre Gesundheitsgeschichte, immer bei Ihnen',
    description:
      'Vitae bewahrt Ihre vollständige Gesundheitsgeschichte auf Ihrem Telefon auf — mit Privatsphäre by Design.',
    headline: 'Ihre Gesundheitsgeschichte.',
    headlineAccent: 'In Ihren Händen.',
    heroSub:
      'Ich habe über Nacht Jahre meiner Krankenakte verloren. Ich habe Vitae gebaut, damit das nie wieder passiert — niemandem.',
    langLine: 'Verfügbar in English, Português (BR), Deutsch',
    appStoreAlt: 'Laden im App Store',
    playStoreAlt: 'Jetzt bei Google Play',
    heroScreenAlt: 'Vitae App — Zeitleiste der Krankengeschichte',
    stripTitle: 'Die App in Aktion',
    stripSub:
      'Ein ruhiges, übersichtliches Zuhause für Ihre Gesundheitsgeschichte. So sieht es von innen aus.',
    shots: [
      ['01-history.png', 'Krankengeschichte'],
      ['02-calendar.png', 'Kalender'],
      ['03-visit-details.png', 'Termindetails'],
      ['04-medication.png', 'Medikamenten-Erinnerungen'],
      ['05-app-prep-1.png', 'Terminvorbereitung'],
      ['06-app-prep-2.png', 'Vorbereitungsnotizen'],
      ['07-sos.png', 'Notfall-Infos'],
      ['08-insights-1.png', 'Insights'],
      ['09-insights-2.png', 'Trends & Vitalwerte'],
      ['10-practitioner.png', 'Behandler'],
    ],
    featureBlocks: [
      {
        img: '06-app-prep-2.png',
        flip: false,
        heading: 'Gut vorbereitet ankommen.',
        text: 'Vor einem Termin stellt Vitae eine PDF-Zusammenfassung Ihrer Gesundheitsgeschichte zusammen — Besuche, Medikamente, Impfungen und offene Fragen. Geben Sie sie Ihrem Arzt und überspringen Sie die zwanzig Minuten Erinnerungsversuche.',
      },
      {
        img: '01-history.png',
        flip: true,
        heading: 'Alles an einem Ort.',
        text: 'Termine, Dokumente und Impfungen liegen auf einer einzigen Zeitleiste. Scrollen Sie durch Jahre Ihrer Gesundheitsgeschichte wie durch Ihre Fotos — alles ist da, in der richtigen Reihenfolge.',
      },
      {
        img: '11-backup.png',
        flip: false,
        heading: 'Gehört Ihnen.',
        text: 'Exportieren Sie jederzeit ein vollständiges Backup und stellen Sie es auf jedem Gerät wieder her — oder aktivieren Sie das optionale Cloud-Backup in Ihrem eigenen Google Drive oder iCloud. So oder so: Ihre Gesundheitsgeschichte reist mit Ihnen, nicht mit einem Unternehmen.',
      },
    ],
    storyTitle: 'Warum ich Vitae gebaut habe',
    story: [
      'Ich war mein ganzes Leben lang im selben Krankenhaus: derselbe Dermatologe, dieselben Ärzte, dieselbe Akte, die sie für mich aufbewahrten. Eines Tages kam ich zu einem Termin – und meine Akte war einfach weg. Leerer Ordner. Jahre von Besuchen, Diagnosen und Notizen, verschwunden.',
      'Es stellte sich heraus, dass das Krankenhaus alles gelöscht hatte, als ich von der Krankenversicherung meines Vaters zu der meiner Mutter gewechselt hatte. Als wäre ich eine andere Person geworden.',
      'Ich studierte damals Informatik und traf eine Entscheidung: Ich würde die App bauen, die ich mir gewünscht hätte. Eine, in der ich meine Gesundheitsgeschichte besitze. Nicht ein Krankenhaus, nicht eine Versicherung.',
      'Diese App ist Vitae.',
    ],
    pillars: [
      [
        'Privatsphäre by Design',
        'Ihre Daten bleiben auf Ihrem Gerät. Das Cloud-Backup ist optional und liegt in Ihrer Hand. Kein Tracking, keine Kompromisse.',
      ],
      [
        'Vollständig in Ihrer Hand',
        'Exportieren, teilen oder löschen Sie Ihre Aufzeichnungen jederzeit. Ihre Gesundheitsgeschichte gehört Ihnen.',
      ],
      [
        'Für das echte Leben',
        'Wird jeden Tag von der Entwicklerin selbst genutzt.',
      ],
    ],
    ctaHeadline: 'Fangen Sie an, Ihre Gesundheitsgeschichte festzuhalten.',
    ctaBio:
      'Ich bin Mariana, Softwareingenieurin. Ich habe Vitae zuerst für mich selbst gebaut. Ich nutze es für jeden Termin, jedes Untersuchungsergebnis, jedes neue Medikament. Wenn es für mich funktioniert, glaube ich, dass es auch für Sie funktioniert.',
    ctaRoadmapBefore:
      'Sie können sich die Roadmap von Vitae ansehen und sogar Wünsche äußern — ',
    ctaRoadmapLink: 'hier',
    ctaRoadmapAfter: '.',
    ctaContactBefore: 'Kontaktieren Sie mich unter ',
    ctaContactLink: 'mrbt.software@gmail.com',
  },
};

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function CoffeeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
      <line x1="6" y1="1" x2="6" y2="4" />
      <line x1="10" y1="1" x2="10" y2="4" />
      <line x1="14" y1="1" x2="14" y2="4" />
    </svg>
  );
}

const pillarIcons = [ShieldIcon, UserIcon, HeartIcon];

function StoreBadges({content}) {
  return (
    <div className={styles.storeBadges}>
      <img
        src="/img/landing/app-store-badge.svg"
        alt={content.appStoreAlt}
        className={styles.storeBadge}
      />
      <img
        src="/img/landing/google-play-badge.svg"
        alt={content.playStoreAlt}
        className={styles.storeBadge}
      />
    </div>
  );
}

export default function Home() {
  const {i18n} = useDocusaurusContext();
  const content = copy[i18n.currentLocale] ?? copy.en;
  const shotDir = screenshotDir[i18n.currentLocale] ?? screenshotDir.en;
  const shotUrl = (file) => `/img/landing/${shotDir}/${file}`;

  return (
    <Layout title={content.title} description={content.description}>
      <main className={styles.landing}>
        <section className={styles.hero}>
          <div className={styles.heroBg} />
          <div className={styles.heroContent}>
            <div>
              <img
                src="/img/landing/app-icon.png"
                alt="Vitae"
                className={styles.heroAppIcon}
              />
              <h1 className={styles.heroHeadline}>
                {content.headline}
                <span className={styles.heroHeadlineAccent}>
                  {content.headlineAccent}
                </span>
              </h1>
              <p className={styles.heroSub}>{content.heroSub}</p>
              <StoreBadges content={content} />
              <p className={styles.langLine}>{content.langLine}</p>
            </div>
            <div className={styles.heroPhoneWrap}>
              <img
                src={shotUrl('01-history.png')}
                alt={content.heroScreenAlt}
                className={styles.heroPhoneImg}
              />
            </div>
          </div>
        </section>

        <section className={styles.stripSection}>
          <h2 className={styles.sectionTitle}>{content.stripTitle}</h2>
          <p className={styles.sectionSub}>{content.stripSub}</p>
          <div className={styles.stripWrap}>
            <div className={styles.strip}>
              {content.shots.map(([file, label]) => (
                <div key={file} className={styles.stripItem}>
                  <img src={shotUrl(file)} alt={label} loading="lazy" />
                  <div className={styles.stripCaption}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.featuresSection}>
          <div className={styles.featureBlocks}>
            {content.featureBlocks.map((block) => (
              <div
                key={block.heading}
                className={`${styles.featureBlock} ${
                  block.flip ? styles.featureBlockFlip : ''
                }`}>
                <div className={styles.fbPhone}>
                  <img
                    src={shotUrl(block.img)}
                    alt={block.heading}
                    loading="lazy"
                    className={styles.fbPhoneImg}
                  />
                </div>
                <div className={styles.fbCopy}>
                  <h3 className={styles.fbHeading}>{block.heading}</h3>
                  <p className={styles.fbText}>{block.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.storySection}>
          <div className={styles.storyInner}>
            <h2 className={styles.sectionTitle}>{content.storyTitle}</h2>
            <div className={styles.storyBody}>
              {content.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.pillarsSection}>
          <div className={styles.pillarsGrid}>
            {content.pillars.map(([title, description], index) => {
              const Icon = pillarIcons[index];
              return (
                <div className={styles.pillarCard} key={title}>
                  <div className={styles.pillarIconWrap}>
                    <Icon />
                  </div>
                  <div className={styles.pillarTitle}>{title}</div>
                  <p className={styles.pillarDesc}>{description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className={styles.ctaBg} />
          <div className={styles.ctaInner}>
            <h2 className={styles.ctaHeadline}>{content.ctaHeadline}</h2>
            <p className={styles.ctaBio}>{content.ctaBio}</p>
            <p className={styles.ctaBio}>
              {content.ctaRoadmapBefore}
              <a
                href="https://vitaeapp.userjot.com/?cursor=1&order=top&limit=10"
                target="_blank"
                rel="noopener noreferrer">
                {content.ctaRoadmapLink}
              </a>
              {content.ctaRoadmapAfter}
            </p>
            <p className={styles.ctaBio}>
              {content.ctaContactBefore}
              <a href="mailto:mrbt.software@gmail.com">
                {content.ctaContactLink}
              </a>
            </p>
            <StoreBadges content={content} />
            {/* Ko-fi support card hidden until payouts are possible.
            <div className={styles.kofiCard}>
              <p>...</p>
              <a href="https://ko-fi.com/mrbt" className={styles.kofiBtn}>
                <CoffeeIcon />
                Support on Ko-fi
              </a>
            </div>
            */}
          </div>
        </section>
      </main>
    </Layout>
  );
}
