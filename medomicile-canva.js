if (!window.__medomicileAnalyticsLoaded && !window.__medomicileAnalyticsEventsLoaded) {
  window.__medomicileAnalyticsLoaded = true;
  const analyticsScript = document.createElement('script');
  analyticsScript.src = '/analytics-events.js?v=contact-events-v1';
  analyticsScript.defer = true;
  document.head.append(analyticsScript);
}

(() => {
  const path = location.pathname;
  let canonicalPath = '';
  if (path.startsWith('/articles/content/')) canonicalPath = path.replace('/articles/content/', '/content/');
  else if (path.startsWith('/canva-home/')) canonicalPath = path.replace('/canva-home', '');
  else if (/^\/p\/[^/]+\.html$/.test(path)) canonicalPath = path.replace(/\.html$/, '/');
  else if (/^\/e\/pharmacie-pharmacie-[^/]+\/index\.html$/.test(path)) canonicalPath = path.replace('/pharmacie-pharmacie-', '/pharmacie-').replace('/index.html', '/');
  else if (/^\/e\/[^/]+\/index\.html$/.test(path)) canonicalPath = path.replace(/index\.html$/, '');
  if (canonicalPath && canonicalPath !== path) {
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.append(robots); }
    robots.content = 'noindex,follow';
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
    canonical.href = `${location.origin}${canonicalPath}`;
  }
})();

(() => {
  const root = document.querySelector('#urgent-duty-preview');
  if (!root) return;
  const lang = document.documentElement.lang || 'fr';
  const dateParts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Casablanca', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).reduce((o, part) => (o[part.type] = part.value, o), {});
  const today = `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
  const unavailable = { fr: 'Garde non confirmée. Consultez l’annuaire des pharmacies.', en: 'Duty not confirmed. View the pharmacy directory.', ar: 'الحراسة غير مؤكدة. يرجى مراجعة دليل الصيدليات.', ru: 'Дежурство не подтверждено. Откройте справочник аптек.' }[lang] || 'Garde non confirmée. Consultez l’annuaire des pharmacies.';
  const directory = { fr: 'Voir l’annuaire des pharmacies', en: 'View the pharmacy directory', ar: 'عرض دليل الصيدليات', ru: 'Открыть справочник аптек' }[lang] || 'Voir l’annuaire des pharmacies';
  fetch('/data/pharmacies-garde.json').catch(() => fetch('../data/pharmacies-garde.json')).then((response) => response.ok ? response.json() : null).then((data) => {
    const entries = data && data.periodStart <= today && today <= data.periodEnd ? (data.duty?.day || []).concat(data.duty?.night || []).filter((item) => item.date === today || (item.date <= today && item.endDate >= today)) : [];
    if (!entries.length) { root.innerHTML = `<p class="verification-state">${unavailable} <a href="${lang === 'ar' ? 'pharmacies.html' : lang === 'ru' ? '/ru/on-call-pharmacies.html' : lang === 'en' ? '/en/on-call-pharmacies.html' : 'pharmacies-garde.html'}">${directory}</a></p>`; return; }
    const callLabel = { fr: 'Appeler', en: 'Call', ar: 'اتصال', ru: 'Позвонить' }[lang] || 'Appeler';
    const mapLabel = { fr: 'Itinéraire', en: 'Directions', ar: 'الاتجاهات', ru: 'Маршрут' }[lang] || 'Itinéraire';
  const phoneNumbers = (value) => String(value || '').split(/\s*[/,;|]\s*/).map((phone) => phone.replace(/[^0-9+]/g, '')).filter((phone) => /^\+?\d{8,15}$/.test(phone));
    const name = (item) => lang === 'ar' ? item.nameAr || item.name : lang === 'en' ? item.nameEn || item.name : item.name;
    root.innerHTML = `<div class="urgent-duty-day"><strong>${new Intl.DateTimeFormat(lang === 'ar' ? 'ar-MA' : lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-GB' : 'fr-FR', { timeZone: 'Africa/Casablanca', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())}</strong>${entries.slice(0, 2).map((item) => `<span>${name(item)} ${phoneNumbers(item.phone).map((phone) => `<a href="tel:${phone}">${callLabel}</a>`).join(' ')} <a href="${item.mapsUrl || '#'}" target="_blank" rel="noopener">${mapLabel}</a></span>`).join('')}</div>`;
  }).catch(() => { root.innerHTML = `<p class="verification-state">${unavailable} <a href="${lang === 'ar' ? 'pharmacies.html' : lang === 'ru' ? '/ru/on-call-pharmacies.html' : lang === 'en' ? '/en/on-call-pharmacies.html' : 'pharmacies-garde.html'}">${directory}</a></p>`; });
})();

(() => {
  if (!document.querySelector('.paramedical-category-grid')) return;
  const card = document.querySelector('.paramedical-category-grid a:nth-child(4)');
  if (!card) return;
  card.classList.add('vynce-card');
  card.href = 'https://vynce.app';
  card.target = '_blank';
  card.rel = 'noopener noreferrer';
  card.innerHTML = '<span>04</span><strong>Vynce</strong><small>Marketplace marocaine de matériel médical et paramédical. Elle permet aux patients et aux professionnels d’acheter, vendre ou louer des équipements — lits, oxygène, fauteuils — à prix accessibles, avec une vérification biomédicale.</small><small class="vynce-link-label">Visiter vynce.app →</small>';
})();

// Keep the Russian shell self-contained: legacy templates still contain a few
// root-language links and shared French labels.
(() => {
  if (document.documentElement.lang !== 'ru') return;
  const links = {
    '/consultation.html': '/ru/consultation.html',
    '/urgences.html': '/ru/urgences.html',
    '/annuaire.html': '/ru/annuaire.html',
    '/contact.html': '/ru/contact.html',
    '/laboratoires.html': '/ru/laboratories.html',
    '/radiologie.html': '/ru/radiology.html',
    '/pharmacies-garde.html': '/ru/on-call-pharmacies.html'
  };
  document.querySelectorAll('a[href]').forEach((link) => {
    const target = links[link.getAttribute('href')];
    if (target) link.setAttribute('href', target);
  });
  const replacements = new Map([
    ['Services', 'Услуги'], ['Contact professionnel', 'Контакты для связи'],
    ['Explorer', 'Навигация'], ['Langues', 'Язык'], ['Appeler', 'Позвонить'],
    ['Orientation santé', 'Медицинская помощь'], ['Quartier', 'Район'],
    ['Français', 'Французский'], ['English', 'Английский'], ['E-mail', 'Электронная почта'],
    ['Mobile', 'Мобильный'], ['Fixe', 'Городской']
  ]);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => { if (replacements.has(node.nodeValue.trim())) node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), replacements.get(node.nodeValue.trim())); });
})();

// Add a clear first action to directory pages whose main task starts with a call.
(() => {
  const path = location.pathname;
  if (!/pharmacies-garde|on-call-pharmacies/.test(path)) return;
  const enhance = () => {
    const hero = document.querySelector('.duty-hero .content-width');
    if (!hero || hero.querySelector('.strategic-cta')) return;
    const lang = document.documentElement.lang;
    const copy = lang === 'en'
      ? { text: 'Duty schedules can change. Call the pharmacy before travelling, then use Directions to plan your route.', call: 'Call Medomicile', wa: 'WhatsApp' }
      : lang === 'ar'
        ? { text: 'قد تتغير أوقات الحراسة. اتصلوا بالصيدلية قبل التنقل، ثم استخدموا الاتجاهات للوصول إليها.', call: 'اتصلوا بميدوميسيل', wa: 'واتساب' }
        : lang === 'ru'
          ? { text: 'Расписание дежурств может измениться. Позвоните в аптеку перед поездкой и используйте маршрут для навигации.', call: 'Позвонить в Medomicile', wa: 'WhatsApp' }
          : { text: 'Les horaires de garde peuvent changer. Appelez la pharmacie avant de vous déplacer, puis utilisez Itinéraire pour préparer votre trajet.', call: 'Appeler Medomicile', wa: 'WhatsApp' };
    const note = document.createElement('p');
    note.className = 'strategic-cta';
    note.textContent = copy.text;
    const actions = document.createElement('div');
    actions.className = 'hero-actions strategic-cta';
    actions.innerHTML = `<a class="button button-blue" href="tel:+212663058222">${copy.call}</a><a class="button button-white" href="https://wa.me/212663058222" target="_blank" rel="noopener">${copy.wa}</a>`;
    hero.append(note, actions);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enhance, { once: true });
  else enhance();
})();

(() => {
  document.querySelectorAll('img').forEach((image, index) => {
    if (!image.hasAttribute('decoding')) image.decoding = 'async';
    const aboveFold = image.closest('header, .hero, .ambulance-hero, .urgent-hero') || index === 0;
    if (!aboveFold && !image.hasAttribute('loading')) image.loading = 'lazy';
    if (aboveFold && !image.hasAttribute('fetchpriority')) image.fetchPriority = 'high';
  });
})();

(() => {
  const templates = {
    '/medecin.html': ['Fiche médecin à Kénitra', 'Fiche médecin à Kénitra : spécialité, téléphone, adresse et itinéraire sur Medomicile.'],
    '/pharmacie.html': ['Fiche pharmacie à Kénitra', 'Fiche pharmacie à Kénitra : adresse, téléphone, horaires et itinéraire sur Medomicile.'],
    '/etablissement.html': ['Fiche établissement médical à Kénitra', 'Fiche établissement médical à Kénitra : services, téléphone, adresse et itinéraire sur Medomicile.'],
    '/laboratoire.html': ['Fiche laboratoire à Kénitra', 'Fiche laboratoire à Kénitra : adresse, téléphone, horaires et itinéraire sur Medomicile.'],
    '/centre-radiologie.html': ['Fiche centre de radiologie à Kénitra', 'Fiche centre de radiologie à Kénitra : adresse, téléphone, horaires et itinéraire sur Medomicile.'],
    '/centre-dialyse.html': ['Fiche centre de dialyse à Kénitra', 'Fiche centre de dialyse à Kénitra : adresse, téléphone, services et itinéraire sur Medomicile.'],
    '/carte-medecin.html': ['Carte professionnelle médecin à Kénitra', 'Carte professionnelle d’un médecin à Kénitra, avec coordonnées et informations pratiques sur Medomicile.']
  };
  const fallback = templates[location.pathname];
  if (fallback) {
    document.title = `${fallback[0]} — Medomicile`;
    let description = document.querySelector('meta[name="description"]');
    if (!description) { description = document.createElement('meta'); description.name = 'description'; document.head.append(description); }
    description.content = fallback[1];
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.append(robots); }
    robots.content = 'noindex,follow';
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
    canonical.href = `${location.origin}${location.pathname}${location.search}`;
  }

  const setDynamicMetadata = (item, kind) => {
    const name = String(item?.name || '').trim();
    if (!name) return;
    const city = String(item?.city || 'Kénitra').trim();
    const labels = {
      doctor: ['Médecin', 'médecin'],
      pharmacy: ['Pharmacie', 'pharmacie'],
      laboratory: ['Laboratoire', 'laboratoire'],
      radiology: ['Centre de radiologie', 'centre de radiologie'],
      dialysis: ['Centre de dialyse', 'centre de dialyse'],
      establishment: [item?.type || 'Établissement médical', 'établissement médical']
    };
    const [label, lowerLabel] = labels[kind] || labels.establishment;
    const specialty = item?.specialty || item?.subtitle || item?.subspecialty || '';
    const title = `${name} — ${label} à ${city} | Medomicile`;
    const description = `${name}, ${lowerLabel} à ${city}${specialty ? ` · ${specialty}` : ''}. Adresse, téléphone, itinéraire et informations pratiques sur Medomicile.`;
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.append(meta); }
    meta.content = description;
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.append(robots); }
    robots.content = 'index,follow';
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
    canonical.href = `${location.origin}${location.pathname}${location.search}`;
    const setProperty = (property, content) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) { tag = document.createElement('meta'); tag.setAttribute('property', property); document.head.append(tag); }
      tag.content = content;
    };
    setProperty('og:title', title);
    setProperty('og:description', description);
    setProperty('og:url', canonical.href);
  };
  window.medomicileSetDynamicMetadata = setDynamicMetadata;
})();

(() => {
  if (document.body?.classList.contains('rose-article-page')) return;
  const routeMap = {
    'index.html': '/',
    '../index.html': '../',
    'ar/index.html': 'ar/',
    'en/index.html': 'en/',
    '../ar/index.html': '../ar/',
    '../en/index.html': '../en/'
  };
  document.querySelectorAll('a[href], form[action]').forEach((element) => {
    const attribute = element.tagName === 'FORM' ? 'action' : 'href';
    if (routeMap[element.getAttribute(attribute)]) element.setAttribute(attribute, routeMap[element.getAttribute(attribute)]);
  });
})();

(() => {
  const slot = document.querySelector('.partners-section .partner-slots span:first-child');
  if (!slot || slot.dataset.partnerLogo) return;
  const logo = document.createElement('img');
  logo.className = 'partner-logo';
  logo.src = 'assets/partners/commune-urbaine-kenitra.png';
  logo.alt = 'Commune Urbaine de Kénitra';
  logo.loading = 'lazy';
  slot.replaceChildren(logo);
  slot.dataset.partnerLogo = 'commune-urbaine-kenitra';
})();

(() => {
  const slot = document.querySelector('.partners-section .partner-slots span:nth-child(2)');
  if (!slot || slot.dataset.partnerLogo) return;
  const logo = document.createElement('img');
  logo.className = 'partner-logo';
  logo.src = 'assets/partners/axa.webp';
  logo.alt = 'AXA';
  logo.loading = 'lazy';
  slot.replaceChildren(logo);
  slot.dataset.partnerLogo = 'axa';
})();

(() => {
  const slot = document.querySelector('.partners-section .partner-slots span:nth-child(3)');
  if (!slot || slot.dataset.partnerLogo) return;
  const logo = document.createElement('img');
  logo.className = 'partner-logo';
  logo.src = 'assets/partners/sanlam.jpeg';
  logo.alt = 'Sanlam';
  logo.loading = 'lazy';
  slot.replaceChildren(logo);
  slot.dataset.partnerLogo = 'sanlam';
})();

(() => {
  const footerGrid = document.querySelector('.site-footer .footer-grid');
  if (!footerGrid || footerGrid.querySelector('[data-professional-contact]')) return;
  const lang = document.documentElement.lang?.toLowerCase() || 'fr';
  const labels = lang.startsWith('ar')
    ? { title: 'اتصال مهني', email: 'البريد الإلكتروني', mobile: 'الهاتف المهني', landline: 'الهاتف الثابت' }
    : lang.startsWith('en')
      ? { title: 'Professional contact', email: 'Email', mobile: 'Professional phone', landline: 'Landline' }
      : { title: 'Contact professionnel', email: 'E-mail', mobile: 'Téléphone professionnel', landline: 'Téléphone fixe' };
  const contact = document.createElement('div');
  contact.dataset.professionalContact = 'true';
  contact.className = 'footer-contact';
  contact.innerHTML = `<b>${labels.title}</b><a href="mailto:contact@medomicile.com">${labels.email}: contact@medomicile.com</a><a dir="ltr" href="tel:+212663058222">${labels.mobile}: +212 6 63 05 82 22</a><a dir="ltr" href="tel:+212537373736">${labels.landline}: 05 37 37 37 36</a><div class="footer-social-links"><a href="https://www.instagram.com/medomicile/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/medomicile" target="_blank" rel="noopener">Facebook</a><a href="https://www.linkedin.com/in/wiame-fimoud-b9425120a/" target="_blank" rel="noopener">LinkedIn</a></div>`;
  footerGrid.append(contact);
})();

// Keep Arabic category descriptions specific even when legacy HTML carries a shared fallback.
(() => {
  if (document.documentElement.lang !== 'ar') return;
  const descriptions = {
    '/ar/': 'ميدوميسيل: توجيه صحي واستشارات منزلية في القنيطرة والمهدية، مع معلومات عملية للوصول إلى الرعاية المناسبة.',
    '/ar/consultation.html': 'اطلبوا استشارة طبية منزلية في القنيطرة والمهدية، مع توجيه واضح حسب حاجتكم وتوفر الفريق.',
    '/ar/ambulance.html': 'خدمات الإسعاف والنقل الصحي في القنيطرة والمهدية من ميدوميسيل، مع تأكيد الإمكانيات قبل الطلب.',
    '/ar/annuaire.html': 'دليل ميدوميسيل الطبي في القنيطرة: أطباء وصيدليات وعيادات ومختبرات ومراكز أشعة وتصفية الدم.',
    '/ar/cliniques.html': 'دليل العيادات والمستشفيات في القنيطرة: المؤسسات والعناوين وأرقام الاتصال المتاحة عبر ميدوميسيل.',
    '/ar/dialyse.html': 'دليل مراكز تصفية الدم في القنيطرة: العناوين والقطاعات وأرقام الاتصال والمعلومات العملية المتاحة.',
    '/ar/laboratoires.html': 'دليل مختبرات التحاليل الطبية في القنيطرة: البحث حسب المركز والحي والعنوان ومعلومات الاتصال.',
    '/ar/pharmacies.html': 'دليل الصيدليات في القنيطرة: العناوين والأحياء ومعلومات الاتصال، مع رابط إلى صيدليات الحراسة.',
    '/ar/radiologie.html': 'دليل مراكز الأشعة في القنيطرة: البحث عن المركز والحي والعنوان ومعلومات الاتصال المتاحة.',
    '/ar/specialite.html': 'دليل التخصصات الطبية في القنيطرة لمساعدتكم على العثور على الخدمة أو المهني الصحي المناسب.',
    '/ar/contact.html': 'تواصلوا مع ميدوميسيل في القنيطرة والمهدية لطلب التوجيه الصحي أو الاستشارة المنزلية.',
    '/ar/confidentialite.html': 'سياسة الخصوصية في ميدوميسيل وكيفية التعامل مع المعلومات عند استخدام الموقع والخدمات.'
  };
  const description = descriptions[location.pathname];
  if (!description) return;
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.append(meta); }
  meta.content = description;
})();

// Translate descriptive values coming from shared French data on English pages.
window.medomicileEnglishDataLabel = (value) => {
  const labels = {
    'Hôpital public': 'Public hospital', 'Hôpital privé': 'Private hospital',
    'Clinique spécialisée': 'Specialist clinic', 'Clinique privée': 'Private clinic',
    'Clinique médicale': 'Medical clinic', 'Hôpital général': 'General hospital',
    'Centre chirurgical': 'Surgical centre', 'Médecine générale': 'General medicine',
    'Gynécologie-obstétrique': 'Obstetrics and gynaecology', 'Pédiatrie': 'Paediatrics',
    'Cardiologie interventionnelle': 'Interventional cardiology', 'Chirurgie générale': 'General surgery',
    'Radiologie': 'Radiology', 'Oncologie': 'Oncology', 'Maternité': 'Maternity unit',
    'Cardiologue': 'Cardiologist', 'Cardiologue - Angiologue': 'Cardiologist · Angiologist',
    'Cardiologue interventionnel': 'Interventional cardiologist', 'Neurologue': 'Neurologist',
    'Neurochirurgien': 'Neurosurgeon', 'Gastro-entérologue': 'Gastroenterologist',
    'Gynécologue-obstétricien': 'Obstetrician · Gynaecologist', 'Pédiatre': 'Paediatrician',
    'Pneumologue': 'Pulmonologist', 'Dermatologue': 'Dermatologist', 'Endocrinologue': 'Endocrinologist',
    'Urologue': 'Urologist', 'Ophtalmologue': 'Ophthalmologist', 'ORL': 'ENT specialist',
    'Rhumatologue': 'Rheumatologist', 'Chirurgien général / chirurgie viscérale': 'General surgeon · Visceral surgery',
    'Laboratoire': 'Laboratory', 'Laboratoire d’analyses médicales': 'Medical analysis laboratory',
    'Centre de radiologie': 'Radiology centre', 'Pharmacie': 'Pharmacy',
    'Horaires à confirmer': 'Hours to be confirmed', 'Horaires à vérifier': 'Hours to be checked',
    'Urgences 24h/24': '24/7 emergency care'
  };
  return String(value || '').split(' · ').map((part) => labels[part] || part).join(' · ');
};

(() => {
  if (document.documentElement.lang !== 'en') return;
  const results = document.querySelector('#duty-results');
  const status = document.querySelector('#duty-status');
  const translate = () => {
    const replacements = {
      'Aucune période disponible ne couvre la date actuelle.': 'No on-call period covers the current date.',
      'Les informations de garde disponibles ne couvrent pas la date actuelle.': 'No on-call information covers the current date.',
      'Aucune pharmacie de garde n’est disponible dans les données pour cette période.': 'No on-call pharmacy information is available for this period.',
      'Les informations de garde ne sont pas disponibles pour le moment.': 'On-call pharmacy information is currently unavailable.',
      'Consulter l’annuaire des pharmacies': 'View pharmacies',
      'Voir toutes les pharmacies': 'View pharmacies',
      '← Urgences à Kénitra': '← Back to emergencies'
    };
    [results, status].filter(Boolean).forEach((node) => {
      if (replacements[node.textContent]) node.textContent = replacements[node.textContent];
      node.querySelectorAll('*').forEach((child) => { if (replacements[child.textContent]) child.textContent = replacements[child.textContent]; });
    });
  };
  if (results) new MutationObserver(translate).observe(results, {childList: true, subtree: true});
  translate();
})();

// Keep opening pages at the top so the fixed mobile header never hides their titles.
(() => {
  if (!document.querySelector('main.contact-page, main.article-hub')) return;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const reset = () => window.scrollTo(0, 0);
  window.addEventListener('pageshow', reset);
  window.addEventListener('load', reset, { once: true });
  requestAnimationFrame(reset);
  setTimeout(reset, 120);
  setTimeout(reset, 600);
})();

// Add the privacy link consistently to every shared footer.
(() => {
  const isArabic = document.documentElement.lang === 'ar' || location.pathname.startsWith('/ar/');
  document.querySelectorAll('.site-footer .footer-grid').forEach((grid) => {
    if (grid.querySelector('a[href*="confidentialite"]')) return;
    const info = [...grid.children].find((column) => /Informations|المعلومات|معلومات/.test(column.textContent || ''));
    if (!info) return;
    const link = document.createElement('a');
    link.href = isArabic ? '/ar/confidentialite.html' : '/confidentialite.html';
    link.textContent = isArabic ? 'الخصوصية' : 'Confidentialité';
    info.append(link);
  });
})();

/* Shared detail-page component. Data adapters below provide only the page-specific content. */
window.MedomicileDetail = {
  escape(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  },
  action(href, label, secondary = false) {
    if (!href) return '';
    return `<a class="establishment-action${secondary ? ' establishment-action-secondary' : ''}" href="${this.escape(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${this.escape(label)}</a>`;
  },
  section(label, content, className = 'establishment-section') {
    return `<section class="${className}"><p class="eyebrow">${this.escape(label)}</p>${content}</section>`;
  },
  related(title, cards) {
    return `<section class="establishment-related"><p class="eyebrow">À Kénitra</p><h2>${this.escape(title)}</h2><div class="establishment-related-grid">${cards}</div></section>`;
  },
  shell({category, title, type, city = 'Kénitra', subtitle = '', address = '', actions = '', body = '', related = '', backHref, backLabel}) {
    return `<section class="establishment-hero detail-hero"><div class="content-width"><nav class="establishment-breadcrumb" aria-label="Fil d’Ariane"><a href="index.html">Accueil</a><span>›</span><a href="annuaire.html">Annuaire</a><span>›</span><a href="${this.escape(category.href)}">${this.escape(category.label)}</a><span>›</span><strong>${this.escape(title)}</strong></nav><div class="establishment-hero-grid"><div><p class="eyebrow">${this.escape(type)} · ${this.escape(city)}</p><h1>${this.escape(title)}</h1>${subtitle ? `<p class="establishment-subtitle">${this.escape(subtitle)}</p>` : ''}${address ? `<p class="establishment-address">${this.escape(address)}</p>` : ''}<div class="establishment-actions">${actions}</div></div></div></div></section><section class="establishment-body"><div class="content-width">${body}${related}${backHref ? `<a class="back-directory" href="${this.escape(backHref)}">← ${this.escape(backLabel || 'Retour à l’annuaire')}</a>` : ''}</div></section>`;
  },
  mount(root = document) {
    root.querySelectorAll('.establishment-hero').forEach((hero) => {
      hero.classList.add('detail-hero');
      hero.querySelector('.establishment-hero-grid')?.classList.add('detail-hero-grid');
      hero.querySelector('.establishment-actions')?.classList.add('detail-hero-actions');
    });
    root.querySelectorAll('.establishment-body').forEach((body) => body.classList.add('detail-body'));
  }
};

(() => {
  const apply = () => window.MedomicileDetail.mount(document);
  apply();
  new MutationObserver(apply).observe(document.body, {childList: true, subtree: true});
})();

(() => {
  if (document.body?.classList.contains('rose-article-page')) return;
  const footer = document.querySelector('.site-footer');
  const grid = footer?.querySelector('.footer-grid');
  if (!grid) return;
  const footerPath = (file) => {
    // Keep file:// previews inside canva-home while making the local HTTP
    // server target explicit instead of resolving against the project root.
    if (arabic && file === 'contact.html') return location.protocol === 'file:' ? file : '/ar/contact.html';
    if (location.protocol === 'file:') return file;
    return `/canva-home/${file}`;
  };
  const arabic = document.documentElement.lang === 'ar';
  const english = document.documentElement.lang === 'en';
  const russian = document.documentElement.lang === 'ru';
  if (russian) return;
  const prefix = english ? '' : (location.pathname.includes('/en/') ? '../' : '');
  const copy = arabic ? {
    brand: 'استشارات ورعاية وتوجيه في القنيطرة', services: 'الخدمات', consultation: 'الاستشارة', ambulance: 'الإسعاف', emergencies: 'الطوارئ', directory: 'الدليل', doctors: 'الأطباء', pharmacies: 'الصيدليات', clinics: 'العيادات والمستشفيات', labs: 'المختبرات', radiology: 'مراكز الأشعة', info: 'المعلومات', articles: 'المقالات', home: 'الرئيسية', contact: 'اتصل بنا', privacy: 'الخصوصية', languages: 'اللغات', ar: 'العربية', fr: 'Français', en: 'English'
  } : english ? {
    brand: 'Consultations, care and guidance in Kénitra', services: 'Services', consultation: 'Consultation', ambulance: 'Ambulance', emergencies: 'Emergency', directory: 'Directory', doctors: 'Doctors', pharmacies: 'Pharmacies', clinics: 'Clinics / Hospitals', labs: 'Laboratories', radiology: 'Radiology', info: 'Information', home: 'Home', contact: 'Contact', privacy: 'Privacy', languages: 'Languages', ar: 'العربية', fr: 'Français', en: 'English'
  } : {
    brand: 'Consultations, soins et orientation à Kénitra', services: 'Services', consultation: 'Consultation à domicile', ambulance: 'Ambulance', emergencies: 'Urgences', directory: 'Annuaire', doctors: 'Médecins', pharmacies: 'Pharmacies', clinics: 'Cliniques / Hôpitaux', labs: 'Laboratoires', radiology: 'Radiologie', info: 'Informations', home: 'Accueil', contact: 'Contact', privacy: 'Confidentialité', languages: 'Langues', ar: 'العربية', fr: 'Français', en: 'English'
  };
  const p = (path) => `${prefix}${path}`;
  const langLinks = arabic ? ['index.html', '../index.html', '../en/index.html'] : english ? ['../ar/index.html', '../index.html', 'index.html'] : ['ar/index.html', 'index.html', 'en/index.html'];
  const infoLinks = arabic ? `<a href="${p('articles.html')}">${copy.articles}</a><a href="${footerPath('contact.html')}">${copy.contact}</a><a href="${p('confidentialite.html')}">${copy.privacy}</a>` : `<a href="${p('index.html')}">${copy.home}</a><a href="${footerPath('contact.html')}">${copy.contact}</a><a href="${p('confidentialite.html')}">${copy.privacy}</a>`;
  if (english) {
    grid.innerHTML = `<div><strong>Medomicile</strong><p>Home consultations, nursing care and local guidance in Kenitra.</p></div><div><b>Services</b><a href="${p('consultation.html')}">Home consultation</a><a href="${p('consultation.html')}">Nursing care</a><a href="${p('urgences.html')}">Emergency guidance</a></div><div><b>Contact</b><a href="tel:+212663058222">+212 6 63 05 82 22</a><a href="https://wa.me/212663058222">WhatsApp</a><span>Kenitra, Mehdia and surrounding area</span></div><div><b>Explore</b><a href="${p('index.html')}">Home</a><a href="${p('consultation.html')}">Consultation</a><a href="${p('urgences.html')}">Emergencies</a></div>`;
    return;
  }
  grid.innerHTML = `<div><strong>Medomicile</strong><p>${copy.brand}</p></div><div><b>${copy.services}</b><a href="${p('consultation.html')}">${copy.consultation}</a><a href="${p('ambulance.html')}">${copy.ambulance}</a><a href="${p('urgences.html')}">${copy.emergencies}</a></div><div><b>${copy.directory}</b><a href="${p('medecins.html')}">${copy.doctors}</a><a href="${p('pharmacies.html')}">${copy.pharmacies}</a><a href="${p('cliniques.html')}">${copy.clinics}</a><a href="${p('laboratoires.html')}">${copy.labs}</a><a href="${p('radiologie.html')}">${copy.radiology}</a></div><div><b>${copy.info}</b>${infoLinks}</div><div data-language-links><b>${copy.languages}</b><a href="${langLinks[0]}">${copy.ar}</a><a href="${langLinks[1]}">${copy.fr}</a><a href="${langLinks[2]}">${copy.en}</a></div>`;
})();

// Canva review continuity: keep article and specialty review journeys inside canva-home.
if (location.pathname.includes('/canva-home/')) {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const routes = {
      '../articles.html': 'articles.html',
      '/articles.html': 'articles.html',
      '../brulures-premiers-gestes.html': 'articles/brulures-premiers-gestes.html',
      '../antibiotiques-infections-bon-usage.html': 'articles/antibiotiques-infections-bon-usage.html',
      '../hypoglycemie-reconnaitre-signes-agir.html': 'articles/hypoglycemie-reconnaitre-signes-agir.html',
      '../cardiologues-kenitra.html': 'specialite.html?specialty=cardiologues'
      ,'/contact.html': 'contact.html', '../contact.html': 'contact.html', '../POLITIQUE-CONFIDENTIALITE-BROUILLON.md': 'confidentialite.html'
    };
    const next = routes[link.getAttribute('href')];
    if (next) { event.preventDefault(); location.href = next; }
  });
}

/* Compact Canva digital doctor card. It intentionally uses the public-card mapping only. */
(() => {
  const root = document.querySelector('#digital-doctor-card-root');
  if (!root) return;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const clean = value => String(value || '').trim();
  const phone = item => item.phones?.[0]?.number || '';
  const slug = new URLSearchParams(location.search).get('slug') || '';
  Promise.all([fetch('../data/doctors.json').then(r => r.json()), fetch('../data/virtual-card-index.json').then(r => r.json())]).then(([doctorData, index]) => {
    const doctors = Array.isArray(doctorData) ? doctorData : doctorData.doctors || [];
    const doctor = doctors.find(item => item.id === slug || item.slug === slug);
    const card = index.find(item => item.type === 'doctor' && item.slug === slug && /^https:\/\/medomicile\.com\/p\/[^/]+\/$/.test(item.url || ''));
    if (!doctor || !card) { root.innerHTML = '<section class="digital-card-not-found"><div class="content-width"><p class="eyebrow">CARTE DIGITALE</p><h1>Carte indisponible</h1><p>Cette carte digitale n’est pas disponible dans l’annuaire Medomicile.</p><a class="back-directory" href="medecins.html">← Voir les médecins</a></div></section>'; return; }
    const name = clean(card.name || doctor.name), specialty = clean(card.subtitle || doctor.specialty), city = clean(card.city || doctor.city), address = clean(card.address || doctor.address), publicUrl = card.url, maps = clean(card.google_maps_url || doctor.google_maps_url), number = phone(card) || phone(doctor), initials = name.replace(/^Dr\s*/i,'').split(/\s+/).map(part => part[0]).filter(Boolean).slice(0,2).join('').toUpperCase();
    const tel = number ? `<a class="digital-card-primary" href="tel:${esc(number)}">Appeler</a>` : '';
    const map = maps ? `<a class="digital-card-secondary" href="${esc(maps)}" target="_blank" rel="noopener noreferrer">Itinéraire</a>` : '';
    root.innerHTML = `<section class="digital-card-main"><div class="content-width"><article class="digital-card-shell"><p class="eyebrow">CARTE DIGITALE MEDOMICILE</p><div class="digital-card-avatar" aria-hidden="true">${esc(initials || 'M')}</div><h1>${esc(name)}</h1>${specialty ? `<p class="digital-card-specialty">${esc(specialty)}</p>` : ''}${city ? `<p class="digital-card-location">${esc(city)}</p>` : ''}${address ? `<p class="digital-card-address">${esc(address)}</p>` : ''}<div class="digital-card-actions">${tel}${map}<button class="digital-card-secondary" type="button" data-card-share>Partager</button></div><section class="digital-card-share"><p class="eyebrow">PARTAGER LA CARTE</p><p>Ouvrez cette carte sur un autre téléphone ou ajoutez-la à vos contacts.</p><div class="digital-card-share-actions"><button type="button" data-card-qr>Afficher le QR code</button><button type="button" data-card-vcard>Ajouter aux contacts</button></div><div class="digital-card-qr" data-card-qr-box hidden role="img" aria-label="QR code de la carte digitale"></div><p class="digital-card-status" role="status" aria-live="polite"></p></section><p class="digital-card-note">Carte digitale publique Medomicile. Les informations sont celles disponibles dans l’annuaire.</p><a class="digital-card-profile" href="medecin.html?slug=${encodeURIComponent(slug)}">Voir la fiche complète →</a></article><aside class="digital-card-home"><p class="eyebrow">BESOIN D’UN MÉDECIN À DOMICILE ?</p><a href="consultation.html">Découvrir la consultation à domicile →</a></aside></div></section>`;
    const status = root.querySelector('.digital-card-status'); const qrBox = root.querySelector('[data-card-qr-box]');
    const renderQr = () => { qrBox.hidden = false; qrBox.replaceChildren(); try { const code = qrcode(0, 'M'); code.addData(publicUrl); code.make(); qrBox.innerHTML = code.createSvgTag({cellSize: 4, margin: 16, scalable: true, alt: {text: `QR code de la carte digitale de ${name}`}}); } catch { qrBox.textContent = 'QR indisponible. Utilisez « Partager ».'; } };
    root.querySelector('[data-card-qr]').addEventListener('click', renderQr);
    root.querySelector('[data-card-share]').addEventListener('click', async () => { if (navigator.share) { try { await navigator.share({title: `${name} — Medomicile`, text: specialty ? `${name} · ${specialty}` : name, url: publicUrl}); return; } catch (error) { if (error.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(publicUrl); status.textContent = 'Lien copié'; } catch { status.textContent = publicUrl; } });
    root.querySelector('[data-card-vcard]').addEventListener('click', () => { const lines = ['BEGIN:VCARD','VERSION:3.0',`FN:${name}`]; if (number) lines.push(`TEL;TYPE=WORK,VOICE:${number}`); if (address) lines.push(`ADR;TYPE=WORK:;;${address.replace(/[;\\,]/g, '\\$&')};;;;`); lines.push(`URL:${publicUrl}`,'END:VCARD'); const blob = new Blob([lines.join('\r\n') + '\r\n'], {type:'text/vcard;charset=utf-8'}); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `${slug}-medomicile.vcf`; link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 1000); status.textContent = 'Contact prêt à enregistrer'; });
  }).catch(() => { root.innerHTML = '<section class="digital-card-not-found"><div class="content-width"><h1>Carte indisponible</h1><p>La carte ne peut pas être chargée pour le moment.</p></div></section>'; });
})();

/* Specialty directory page: shared external loader, including file:// fallback. */
(() => {
  const root = document.querySelector('#doctors.doctor-grid');
  if (!root) return;
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const render = (data) => {
    const rows = Array.isArray(data) ? data : (data.doctors || []);
    const specialty = new URLSearchParams(location.search).get('specialty') || 'cardiologues';
    const query = specialty.toLowerCase().replace(/s$/, '');
    const matches = rows.filter((doctor) => String(doctor.specialty || doctor.specialite || doctor.subtitle || '').toLowerCase().includes(query));
    root.innerHTML = matches.map((doctor) => {
      const name = doctor.name || doctor.nom || doctor.fullName || 'Professionnel';
      const phone = doctor.phone || doctor.telephone || doctor.phones?.[0]?.number || '';
      const label = doctor.specialty || doctor.specialite || doctor.subtitle || 'Spécialité médicale';
      const city = doctor.city || doctor.ville || 'Kénitra';
      return `<article class="doctor"><h2>${esc(name)}</h2><p>${esc(label)} · ${esc(city)}</p><a href="${phone ? `tel:${esc(phone)}` : '#'}">Appeler</a><a href="medecins.html">Profil</a></article>`;
    }).join('') || '<p class="noscript-state">Aucun professionnel ne correspond à cette spécialité.</p>';
  };
  fetch('/data/doctors.json').catch(() => fetch('../data/doctors.json')).then((response) => response.json()).then(render).catch(() => { root.innerHTML = '<p class="noscript-state">Les données des médecins ne sont pas disponibles actuellement.</p>'; });
})();

(() => {
  if (document.body?.classList.contains('rose-article-page')) return;
  const page = location.pathname.split('/').pop() || 'index.html';
  const isDirectory = ['annuaire.html', 'medecins.html', 'medecin.html', 'pharmacies.html', 'pharmacie.html', 'pharmacies-garde.html', 'cliniques.html', 'etablissement.html', 'laboratoires.html', 'laboratoire.html', 'radiologie.html', 'centre-radiologie.html', 'dialyse.html', 'centre-dialyse.html'].includes(page);
  const active = page === 'index.html' ? 'index.html' : page === 'consultation.html' ? 'consultation.html' : (page === 'urgences.html' || page === 'etablissements-urgences.html') ? 'urgences.html' : isDirectory ? 'annuaire.html' : '';
  const isArabic = document.documentElement.lang === 'ar';
  const isEnglish = document.documentElement.lang === 'en';
  const isRussian = document.documentElement.lang === 'ru';
  if (isRussian) return;
  if (isEnglish) return;
  if (!isArabic) {
  const inCanvaHome = location.pathname.includes('/canva-home/');
  const internalPage = (file) => location.protocol === 'file:' ? file : `${inCanvaHome ? '/canva-home' : ''}/${file}`;
  const desktop = document.querySelector('.desktop-nav');
  if (desktop) {
    desktop.innerHTML = [['index.html', 'Accueil'], ['consultation.html', 'Consultation'], ['ambulance.html', 'Ambulance'], ['urgences.html', 'Urgences'], ['annuaire.html', 'Annuaire']].map(([href, label]) => `<a${active === href ? ' class="is-current"' : ''} href="${href}">${label}</a>`).join('');
  }
  const menu = document.querySelector('.mobile-menu');
  if (menu) {
    menu.innerHTML = [['index.html', 'Accueil'], ['consultation.html', 'Consultation'], ['ambulance.html', 'Ambulance'], ['urgences.html', 'Urgences'], ['annuaire.html', 'Annuaire'], ['articles.html', 'Articles'], ['contact.html', 'Contact']].map(([href, label]) => `<a${active === href ? ' aria-current="page"' : ''} href="${href}">${label}</a>`).join('');
  }
  const headerCta = document.querySelector('.header-cta');
  if (headerCta) {
    headerCta.href = 'tel:+212663058222';
    headerCta.textContent = 'Appeler';
  }
  const bottom = document.querySelector('.bottom-nav');
  if (bottom) {
    bottom.innerHTML = [['index.html', '⌂', 'Accueil'], ['consultation.html', '＋', 'Consultation'], ['urgences.html', '!', 'Urgences'], ['annuaire.html', '⌕', 'Annuaire']].map(([href, icon, label]) => `<a${active === href ? ' class="active"' : ''} href="${href}"><span>${icon}</span><small>${label}</small></a>`).join('');
  }
  const footer = document.querySelector('.site-footer');
  if (footer && !footer.querySelector('[data-professional-contact]')) {
    footer.innerHTML = `<div class="footer-grid"><div><strong>Medomicile</strong><p>Consultations, soins et orientation à Kénitra.</p></div><div><b>Services</b><a href="consultation.html">Consultation à domicile</a><a href="ambulance.html">Ambulance</a><a href="urgences.html">Urgences</a></div><div><b>Annuaire</b><a href="medecins.html">Médecins</a><a href="pharmacies.html">Pharmacies</a><a href="cliniques.html">Cliniques / Hôpitaux</a><a href="laboratoires.html">Laboratoires</a><a href="radiologie.html">Radiologie</a><a href="dialyse.html">Dialyse</a></div><div><b>Informations</b><a href="${internalPage('articles.html')}">Articles</a><a href="${internalPage('contact.html')}">Contact</a><a href="${internalPage('confidentialite.html')}">Confidentialité</a></div><div data-language-links><b>Langues</b><a href="ar/index.html">العربية</a><a href="index.html">Français</a><a href="en/index.html">English</a></div></div>`;
  }
  }
  if (isArabic) {
    const nav = document.querySelector('.desktop-nav');
    if (nav && !nav.querySelector('a[href="index.html"]')) nav.insertAdjacentHTML('afterbegin', '<a href="index.html">الرئيسية</a>');
    const footerGrid = document.querySelector('.site-footer .footer-grid');
    if (footerGrid && !footerGrid.querySelector('[data-language-links]')) footerGrid.insertAdjacentHTML('beforeend', '<div data-language-links><b>اللغات</b><a href="index.html">العربية</a><a href="../index.html">Français</a><a href="../en/index.html">English</a><span>Русский · قريباً</span></div>');
  }
  if (isArabic && page === 'consultation.html') {
    const footerGrid = document.querySelector('.site-footer .footer-grid');
    if (footerGrid && !footerGrid.querySelector('[data-language-links]')) footerGrid.insertAdjacentHTML('beforeend', '<div data-language-links><b>اللغات</b><a href="index.html">العربية</a><a href="../index.html">Français</a><a href="../en/index.html">English</a><span>Русский · قريباً</span></div>');
  }
})();

/* Ensure every public French page has the same working mobile menu. */
(() => {
  if (location.pathname.endsWith('/review.html')) return;
  const header = document.querySelector('.site-header');
  const actions = header?.querySelector('.header-actions');
  if (!header || !actions) return;
  let toggle = actions.querySelector('.menu-toggle');
  if (!toggle) {
    toggle = document.createElement('button');
    toggle.className = 'menu-toggle';
    toggle.type = 'button';
    toggle.innerHTML = '☰<span class="sr-only">Ouvrir le menu</span>';
    actions.append(toggle);
  }
  let menu = header.querySelector('.mobile-menu');
  if (!menu) {
    menu = document.createElement('nav');
    menu.className = 'mobile-menu';
    menu.id = 'shared-mobile-menu';
    menu.setAttribute('aria-label', 'Navigation mobile');
    const arabic = document.documentElement.lang === 'ar';
    menu.innerHTML = arabic
      ? '<a href="index.html">الرئيسية</a><a href="consultation.html">الاستشارة المنزلية</a><a href="ambulance.html">الإسعاف</a><a href="urgences.html">الطوارئ</a><a href="annuaire.html">الدليل الطبي</a><a href="articles.html">المقالات</a><a href="contact.html">اتصل بنا</a>'
      : '<a href="index.html">Accueil</a><a href="consultation.html">Consultation à domicile</a><a href="ambulance.html">Ambulance</a><a href="urgences.html">Urgences</a><a href="annuaire.html">Annuaire médical</a><a href="articles.html">Articles</a><a href="contact.html">Contact</a>';
    header.append(menu);
  }
  toggle.setAttribute('aria-controls', menu.id);
  toggle.setAttribute('aria-expanded', 'false');
  if (toggle.dataset.sharedMenuBound) return;
  toggle.dataset.sharedMenuBound = 'true';
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('is-open', !open);
  });
  menu.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
  });
})();

// Keep the public footer structure identical across FR, EN, AR and RU.
(() => {
  const grid = document.querySelector('.site-footer .footer-grid');
  if (!grid) return;
  const lang = document.documentElement.lang || 'fr';
  const prefix = lang === 'ar' ? '/ar' : lang === 'en' ? '/en' : lang === 'ru' ? '/ru' : '';
  const copy = {
    fr: {brand:'Consultations, soins et orientation à Kénitra.', services:'Services', consultation:'Consultation à domicile', ambulance:'Ambulance', emergencies:'Urgences', directory:'Annuaire', doctors:'Médecins', pharmacies:'Pharmacies', clinics:'Cliniques / Hôpitaux', labs:'Laboratoires', radiology:'Radiologie', dialysis:'Dialyse', info:'Informations', articles:'Articles', contact:'Contact', privacy:'Confidentialité', languages:'Langues', ar:'العربية', fr:'Français', en:'English', ru:'Русский'},
    en: {brand:'Home consultations, care and guidance in Kenitra.', services:'Services', consultation:'Home consultation', ambulance:'Ambulance', emergencies:'Emergencies', directory:'Directory', doctors:'Doctors', pharmacies:'Pharmacies', clinics:'Clinics / Hospitals', labs:'Laboratories', radiology:'Radiology', dialysis:'Dialysis', info:'Information', articles:'Articles', contact:'Contact', privacy:'Privacy', languages:'Languages', ar:'العربية', fr:'Français', en:'English', ru:'Русский'},
    ar: {brand:'استشارات ورعاية وتوجيه صحي في القنيطرة.', services:'الخدمات', consultation:'الاستشارة المنزلية', ambulance:'الإسعاف', emergencies:'الطوارئ', directory:'الدليل', doctors:'الأطباء', pharmacies:'الصيدليات', clinics:'العيادات والمستشفيات', labs:'المختبرات', radiology:'مراكز الأشعة', dialysis:'غسيل الكلى', info:'المعلومات', articles:'المقالات', contact:'اتصل بنا', privacy:'الخصوصية', languages:'اللغات', ar:'العربية', fr:'Français', en:'English', ru:'Русский'},
    ru: {brand:'Медицинская помощь и понятные рекомендации в Кенитре.', services:'Услуги', consultation:'Консультация на дому', ambulance:'Скорая помощь', emergencies:'Неотложная помощь', directory:'Справочник', doctors:'Врачи', pharmacies:'Аптеки', clinics:'Клиники и больницы', labs:'Лаборатории', radiology:'Радиология', dialysis:'Диализ', info:'Информация', articles:'Статьи', contact:'Контакты', privacy:'Конфиденциальность', languages:'Язык', ar:'العربية', fr:'Français', en:'English', ru:'Русский'}
  }[lang] || null;
  if (!copy) return;
  const link = (path) => `${prefix}${path}` || '/';
  const ambulanceLink = lang === 'fr' || lang === 'ar' ? `<a href="${link('/ambulance.html')}">${copy.ambulance}</a>` : '';
  const dialysisHref = lang === 'fr' || lang === 'ar' ? '/dialyse.html' : '/hospitals.html';
  const languageLinks = lang === 'fr'
    ? [['/ar/','ar'],['/','fr'],['/en/','en'],['/ru/','ru']]
    : [['/ar/','ar'],['/','fr'],['/en/','en'],['/ru/','ru']];
  grid.innerHTML = `<div><strong>Medomicile</strong><p>${copy.brand}</p></div><div><b>${copy.services}</b><a href="${link('/consultation.html')}">${copy.consultation}</a>${ambulanceLink}<a href="${link('/urgences.html')}">${copy.emergencies}</a></div><div><b>${copy.directory}</b><a href="${link('/medecins.html')}">${copy.doctors}</a><a href="${link('/pharmacies.html')}">${copy.pharmacies}</a><a href="${link('/cliniques.html')}">${copy.clinics}</a><a href="${link('/laboratoires.html')}">${copy.labs}</a><a href="${link('/radiologie.html')}">${copy.radiology}</a><a href="${prefix + dialysisHref}">${copy.dialysis}</a></div><div><b>${copy.info}</b><a href="${link('/articles.html')}">${copy.articles}</a><a href="${link('/contact.html')}">${copy.contact}</a><a href="${link('/confidentialite.html')}">${copy.privacy}</a></div><div data-language-links><b>${copy.languages}</b>${languageLinks.map(([href,key]) => `<a href="${href}" lang="${key}">${copy[key]}</a>`).join('')}</div>`;
})();

/* Arabic presentation layer for labels coming from shared French JSON data. */
(() => {
  if (document.documentElement.lang !== 'ar') return;
  const labels = new Map(Object.entries({
    'Appeler': 'اتصال', 'Itinéraire': 'الاتجاهات', 'Voir la fiche': 'عرض الملف',
    'Afficher plus': 'عرض المزيد', 'Réinitialiser les filtres': 'إعادة ضبط الفلاتر',
    'Voir toutes les spécialités': 'عرض جميع التخصصات', 'Parcourir par spécialité': 'التصفح حسب التخصص',
    'Médecins référencés à Kénitra': 'الأطباء المسجلون في القنيطرة',
    'Pharmacies référencées': 'الصيدليات المسجلة', 'Laboratoires référencés': 'المختبرات المسجلة',
    'Centres référencés': 'المراكز المسجلة', 'résultats': 'نتائج',
    'Effacer les filtres': 'مسح الفلاتر', 'Retour à l’annuaire': 'العودة إلى الدليل',
    'Aucun médecin ne correspond à cette recherche.': 'لا يوجد طبيب يطابق هذا البحث.',
    'Aucune pharmacie ne correspond à votre recherche.': 'لا توجد صيدلية تطابق هذا البحث.',
    'Aucun établissement ne correspond à votre recherche.': 'لا توجد مؤسسة صحية تطابق هذا البحث.',
    'Aucun laboratoire ne correspond à votre recherche.': 'لا يوجد مختبر يطابق هذا البحث.',
    'Aucun centre de radiologie ne correspond à votre recherche.': 'لا يوجد مركز أشعة يطابق هذا البحث.',
    'Aucun centre de dialyse ne correspond à votre recherche.': 'لا يوجد مركز تصفية دم يطابق هذا البحث.',
    'Médecin': 'طبيب', 'Cardiologue - Angiologue': 'طبيب قلب وأوعية دموية', 'Cardiologue': 'طبيب قلب', 'Cardiologue interventionnel': 'طبيب قلب تداخلي',
    'Neurologue': 'طبيب أعصاب', 'Neurochirurgien': 'جراح أعصاب', 'Gastro-entérologue': 'طبيب جهاز هضمي',
    'Gynécologue-obstétricien': 'طبيب نساء وتوليد', 'Pédiatre': 'طبيب أطفال', 'Pneumologue': 'طبيب أمراض صدرية',
    'Dermatologue': 'طبيب جلدية', 'Endocrinologue': 'طبيب غدد صماء', 'Urologue': 'طبيب مسالك بولية',
    'Ophtalmologue': 'طبيب عيون', 'ORL': 'طبيب أنف وأذن وحنجرة', 'Rhumatologue': 'طبيب روماتيزم',
    'Chirurgien général / chirurgie viscérale': 'جراح عام / جراحة حشوية',
    'Chirurgien orthopédiste – Traumatologue': 'جراح عظام وطب الرضوض',
    'Consultation à domicile': 'استشارة منزلية', 'Pharmacie': 'صيدلية', 'Laboratoire': 'مختبر',
    'Centre de radiologie': 'مركز أشعة', 'Centre de dialyse': 'مركز تصفية الدم',
    'Informations pratiques': 'معلومات عملية', 'Adresse': 'العنوان', 'Quartier': 'الحي',
    'Ville': 'المدينة', 'Téléphone': 'الهاتف', 'Spécialité': 'التخصص', 'Services': 'الخدمات',
    'Spécialités': 'التخصصات', 'Autres médecins à Kénitra': 'أطباء آخرون في القنيطرة',
    'Autres pharmacies à Kénitra': 'صيدليات أخرى في القنيطرة',
    'Autres établissements': 'مؤسسات صحية أخرى',
    'Kénitra': 'القنيطرة', 'Kenitra': 'القنيطرة', 'Centre-ville': 'وسط المدينة',
    'Maâmora': 'المعمورة', 'Saknia': 'الساكنية', 'Bir Rami': 'بير الرامي',
    'Bir Rami Est': 'بير الرامي الشرقية', 'Bir Rami Ouest': 'بير الرامي الغربية',
    'Bir Rami Sud': 'بير الرامي الجنوبية', 'Al Fouarat': 'الفوارات', 'Al Houzia': 'الحوزية',
    'Atlas': 'أطلس', 'Maghreb Arabi': 'المغرب العربي', 'Youssef Ibn Tachfine': 'يوسف بن تاشفين',
    'Avenue': 'شارع', 'avenue': 'شارع', 'Boulevard': 'شارع', 'boulevard': 'شارع',
    'Rue': 'زنقة', 'rue': 'زنقة', 'quartier': 'حي', 'Quartier': 'الحي',
    'résidence': 'إقامة', 'Résidence': 'إقامة', 'immeuble': 'عمارة', 'Immeuble': 'عمارة',
    'étage': 'الطابق', 'bureau': 'مكتب', 'près de': 'بالقرب من', 'en face de': 'مقابل',
    'route': 'طريق', 'Route': 'طريق', 'Centre': 'مركز', 'Service': 'مصلحة',
    'Cabinet': 'عيادة', 'Clinique': 'مصحة', 'Hôpital': 'مستشفى', 'Laboratoire': 'مختبر',
    'Pharmacie': 'صيدلية', 'public': 'عمومي', 'privé': 'خاص', 'général': 'عام',
    'spécialisée': 'متخصصة', 'médicale': 'طبية', 'Néphrologie / Hémodialyse': 'أمراض الكلى وتصفية الدم',
    'Cabinet de radiologie': 'عيادة أشعة', 'Service d’imagerie médicale': 'مصلحة التصوير الطبي',
    'Centre de radiologie': 'مركز أشعة', 'Laboratoire d’analyses médicales': 'مختبر تحاليل طبية'
  }));
  const translate = (root = document) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      if (!node.nodeValue.trim() || node.parentElement?.closest('script,style,[data-preserve-arabic],.doctor-address,.doctor-card h3,.establishment-address,.establishment-hero h1,.establishment-related-card strong')) return;
      let value = node.nodeValue;
      [...labels.entries()].sort((a, b) => b[0].length - a[0].length).forEach(([from, to]) => {
        value = value.split(from).join(to);
      });
      if (value !== node.nodeValue) node.nodeValue = value;
    });
  };
  translate();
  new MutationObserver(() => translate()).observe(document.body, {childList: true, subtree: true});
})();

(() => {
  const addEntityJsonLd = (item, type) => {
    if (!item || document.getElementById('medomicile-entity-jsonld')) return;
    const entity = {
      '@context': 'https://schema.org', '@type': type, '@id': `${location.href}#entity`,
      name: item.name || '', url: location.href,
      address: { '@type': 'PostalAddress', streetAddress: item.address || item.city || 'Kénitra', addressLocality: item.city || 'Kénitra', addressCountry: 'MA' }
    };
    const phone = item.phone || item.phones?.[0]?.number;
    if (phone) entity.telephone = phone;
    if (item.specialty || item.subtitle) entity.medicalSpecialty = item.specialty || item.subtitle;
    if (item.website) entity.url = item.website;
    if (item.mapsUrl || item.google_maps_url) entity.hasMap = item.mapsUrl || item.google_maps_url;
    const script = document.createElement('script'); script.id = 'medomicile-entity-jsonld'; script.type = 'application/ld+json'; script.textContent = JSON.stringify(entity); document.head.append(script);
  };
  window.medomicileAddEntityJsonLd = addEntityJsonLd;
})();

(() => {
  const root = document.querySelector('#laboratory-root');
  if (!root) return;
  const esc = (value) => String(value || '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const notFound = () => { root.innerHTML = '<section class="establishment-not-found"><div class="content-width"><p class="eyebrow">Annuaire médical</p><h1>Laboratoire introuvable.</h1><p>Cette fiche n’est pas disponible dans l’annuaire Medomicile.</p><a class="button button-blue" href="laboratoires.html">Retour aux laboratoires</a></div></section>'; };
  const slug = new URLSearchParams(location.search).get('slug') || '';
  fetch('/data/directory-index.json').catch(() => fetch('../data/directory-index.json')).then((r) => r.json()).then((data) => {
    const all = data.laboratories || [], item = all.find((lab) => lab.slug === slug);
    if (!item) return notFound();
    window.medomicileSetDynamicMetadata(item, 'laboratory');
    window.medomicileAddEntityJsonLd(item, 'DiagnosticLab');
    const phone = item.phone ? `<a class="establishment-action" href="${esc(item.phoneHref || `tel:${String(item.phone).replace(/[^0-9+]/g,'')}`)}">Appeler</a>` : '';
    const maps = item.mapsUrl ? `<a class="establishment-action" href="${esc(item.mapsUrl)}" target="_blank" rel="noopener noreferrer">Itinéraire</a>` : '';
    const hours = Array.isArray(item.hours) && item.hours.length && !item.hours.some((value) => /à confirmer/i.test(value)) ? `<section class="establishment-section"><p class="eyebrow">Horaires</p><p>${item.hours.map(esc).join(' · ')}</p></section>` : '';
    const related = all.filter((lab) => lab.slug !== item.slug).slice(0, 4);
    root.innerHTML = `<section class="establishment-hero laboratory-profile-hero"><div class="content-width"><nav class="establishment-breadcrumb" aria-label="Fil d’Ariane"><a href="index.html">Accueil</a><span>›</span><a href="annuaire.html">Annuaire</a><span>›</span><a href="laboratoires.html">Laboratoires</a><span>›</span><strong>${esc(item.name)}</strong></nav><div class="establishment-hero-grid"><div><p class="eyebrow">${esc(item.type || 'Laboratoire')} · ${esc(item.city || 'Kénitra')}</p><h1>${esc(item.name)}</h1>${item.district ? `<p class="establishment-subtitle">${esc(item.district)}</p>` : ''}${item.address ? `<p class="establishment-address">${esc(item.address)}</p>` : ''}<div class="establishment-actions">${phone}${maps}</div></div></div></div></section><section class="establishment-body"><div class="content-width"><section class="establishment-contact"><p class="eyebrow">Informations pratiques</p><div class="establishment-contact-grid">${item.address ? `<p><strong>Adresse</strong>${esc(item.address)}</p>` : ''}${item.district ? `<p><strong>Quartier</strong>${esc(item.district)}</p>` : ''}${item.city ? `<p><strong>Ville</strong>${esc(item.city)}</p>` : ''}${item.phone ? `<p><strong>Téléphone</strong>${esc(item.phone)}</p>` : ''}</div></section>${hours}<section class="establishment-related"><p class="eyebrow">À Kénitra</p><h2>Autres laboratoires à Kénitra</h2><div class="establishment-related-grid">${related.map((lab) => `<a class="establishment-related-card" href="laboratoire.html?slug=${encodeURIComponent(lab.slug)}"><span>${esc(lab.type || 'Laboratoire')}</span><strong>${esc(lab.name)}</strong><small>${esc(lab.district || lab.city || '')}</small></a>`).join('')}</div></section><a class="back-directory" href="laboratoires.html">← Voir tous les laboratoires</a></div></section>`;
  }).catch(notFound);
})();

(() => {
  if (document.documentElement.lang === 'ar') return;
  const results = document.querySelector('#dialysis-results');
  if (!results) return;
  const search = document.querySelector('#dialysis-search'), zone = document.querySelector('#dialysis-zone'), count = document.querySelector('#dialysis-count'), more = document.querySelector('#dialysis-more'), empty = document.querySelector('#dialysis-empty'), clear = document.querySelector('#dialysis-clear');
  let centers = [], visible = 8;
  const normalize = (value) => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const render = () => {
    const query = normalize(search.value), selected = zone.value;
    const filtered = centers.filter((center) => (!query || normalize([center.name, center.sector, center.address, center.city, center.specialty, center.doctor_responsible].filter(Boolean).join(' ')).includes(query)) && (!selected || center.sector === selected));
    results.replaceChildren(); count.textContent = `${filtered.length} centre${filtered.length > 1 ? 's' : ''}`; empty.hidden = filtered.length !== 0; more.hidden = filtered.length <= visible;
    filtered.slice(0, visible).forEach((center) => {
      const card = document.createElement('article'); card.className = 'dialysis-card';
      const phone = center.phones?.[0] ? `<a href="tel:${String(center.phones[0]).replace(/[^0-9+]/g, '')}">Appeler</a>` : '';
      const maps = center.address ? `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${center.address}${center.city ? `, ${center.city}` : ''}`)}" target="_blank" rel="noopener noreferrer">Itinéraire</a>` : '';
      const profile = center.id ? `<a class="dialysis-profile" href="centre-dialyse.html?id=${encodeURIComponent(center.id)}">Voir la fiche</a>` : '';
      card.innerHTML = `<div class="dialysis-card-top"><span class="dialysis-avatar">⌁</span><div><p class="dialysis-type">Centre de dialyse</p><h3>${center.name || ''}</h3></div></div>${center.sector ? `<p class="dialysis-detail"><strong>Secteur</strong>${center.sector}</p>` : ''}${center.city ? `<p class="dialysis-detail"><strong>Ville</strong>${center.city}</p>` : ''}${center.address ? `<p class="dialysis-detail"><strong>Adresse</strong>${center.address}</p>` : ''}${center.specialty ? `<p class="dialysis-detail"><strong>Spécialité</strong>${center.specialty}</p>` : ''}${center.doctor_responsible ? `<p class="dialysis-detail"><strong>Médecin responsable</strong>${center.doctor_responsible}</p>` : ''}<div class="dialysis-actions">${profile}${phone}${maps}</div>`;
      results.append(card);
    });
  };
  fetch('../data/dialysis-centers.json').catch(() => fetch('/data/dialysis-centers.json')).then((response) => response.json()).then((data) => { centers = data.centers || []; [...new Set(centers.map((center) => center.sector).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr')).forEach((item) => { const option = document.createElement('option'); option.value = item; option.textContent = item; zone.append(option); }); render(); }).catch(() => { empty.hidden = false; });
  search.addEventListener('input', () => { visible = 8; render(); }); zone.addEventListener('change', () => { visible = 8; render(); }); more.addEventListener('click', () => { visible += 8; render(); }); clear.addEventListener('click', () => { search.value = ''; zone.value = ''; visible = 8; render(); });
})();

(() => {
  const results = document.querySelector('#radiology-results');
  if (!results) return;
  const search = document.querySelector('#radiology-search'), zone = document.querySelector('#radiology-zone'), count = document.querySelector('#radiology-count'), more = document.querySelector('#radiology-more'), empty = document.querySelector('#radiology-empty'), clear = document.querySelector('#radiology-clear');
  let centers = [], visible = 20;
  const normalize = (value) => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const render = () => {
    const query = normalize(search.value), selected = zone.value;
    const filtered = centers.filter((center) => (!query || normalize([center.name, center.subtitle, center.district, center.address, center.city].filter(Boolean).join(' ')).includes(query)) && (!selected || center.district === selected));
    results.replaceChildren(); count.textContent = `${filtered.length} centre${filtered.length > 1 ? 's' : ''}`; empty.hidden = filtered.length !== 0; more.hidden = filtered.length <= visible;
    filtered.slice(0, visible).forEach((center) => {
      const card = document.createElement('article'); card.className = 'radiology-card';
      const arabic = document.documentElement.lang === 'ar';
      const russian = document.documentElement.lang === 'ru';
      const localizedName = arabic ? (center.nameAr || center.name) : center.name;
      const phone = center.phoneRaw && center.phone ? `<a href="${center.phoneRaw}">${arabic ? 'اتصال' : 'Appeler'}</a>` : '';
      const maps = center.mapsUrl ? `<a href="${center.mapsUrl}" target="_blank" rel="noopener noreferrer">${arabic ? 'الاتجاهات' : 'Itinéraire'}</a>` : '';
      const profile = center.slug ? `<a class="radiology-profile" href="centre-radiologie.html?slug=${encodeURIComponent(center.slug)}">Voir la fiche</a>` : '';
      const hours = center.hours && !/à confirmer|disponibilité/i.test(center.hours) ? `<p class="radiology-detail"><strong>Horaires</strong>${center.hours}</p>` : '';
      card.innerHTML = `<div class="radiology-card-top"><span class="radiology-avatar">◉</span><div><p class="radiology-type">${arabic ? (center.typeAr || 'مركز أشعة') : (center.subtitle || 'Centre de radiologie')}</p><h3>${localizedName || ''}</h3></div></div>${center.district ? `<p class="radiology-detail"><strong>${arabic ? 'الحي' : 'Quartier'}</strong>${center.district}</p>` : ''}${center.address ? `<p class="radiology-detail"><strong>${arabic ? 'العنوان' : 'Adresse'}</strong>${center.address}</p>` : ''}${center.phone ? `<p class="radiology-detail"><strong>${arabic ? 'الهاتف' : 'Téléphone'}</strong>${center.phone}</p>` : ''}${hours}<div class="radiology-actions">${profile}${phone}${maps}</div>`;
      results.append(card);
    });
  };
  fetch('../data/directory-index.json').catch(() => fetch('/data/directory-index.json')).then((response) => response.json()).then((data) => { centers = data.centers || []; [...new Set(centers.map((center) => center.district).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr')).forEach((item) => { const option = document.createElement('option'); option.value = item; option.textContent = item; zone.append(option); }); render(); }).catch(() => { empty.hidden = false; });
  search.addEventListener('input', () => { visible = 20; render(); }); zone.addEventListener('change', () => { visible = 20; render(); }); more.addEventListener('click', () => { visible += 20; render(); }); clear.addEventListener('click', () => { search.value = ''; zone.value = ''; visible = 20; render(); });
})();

(() => {
  const root = document.querySelector('#dialysis-profile-root');
  if (!root) return;
  const esc = (value) => String(value || '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const notFound = () => { root.innerHTML = '<section class="establishment-not-found"><div class="content-width"><p class="eyebrow">Annuaire médical</p><h1>Centre de dialyse introuvable.</h1><a class="button button-blue" href="dialyse.html">Retour aux centres de dialyse</a></div></section>'; };
  const id = new URLSearchParams(location.search).get('id') || '';
  fetch('../data/dialysis-centers.json').catch(() => fetch('/data/dialysis-centers.json')).then((response) => response.json()).then((data) => {
    const centers = data.centers || [], item = centers.find((center) => center.id === id);
    if (!item) return notFound();
    window.medomicileSetDynamicMetadata(item, 'dialysis');
    const phones = Array.isArray(item.phones) ? item.phones.filter(Boolean) : [];
    const phone = phones[0] ? `<a class="establishment-action" href="tel:${phones[0].replace(/[^0-9+]/g, '')}">Appeler</a>` : '';
    const maps = item.address ? `<a class="establishment-action" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.address}${item.city ? `, ${item.city}` : ''}`)}" target="_blank" rel="noopener noreferrer">Itinéraire</a>` : '';
    const related = centers.filter((center) => center.id !== item.id).slice(0, 4);
    root.innerHTML = `<section class="establishment-hero dialysis-profile-hero"><div class="content-width"><nav class="establishment-breadcrumb" aria-label="Fil d’Ariane"><a href="index.html">Accueil</a><span>›</span><a href="annuaire.html">Annuaire</a><span>›</span><a href="dialyse.html">Dialyse</a><span>›</span><strong>${esc(item.name)}</strong></nav><div class="establishment-hero-grid"><div><p class="eyebrow">Centre de dialyse · ${esc(item.city || 'Kénitra')}</p><h1>${esc(item.name)}</h1>${item.specialty ? `<p class="establishment-subtitle">${esc(item.specialty)}</p>` : ''}${item.sector ? `<p class="establishment-subtitle">${esc(item.sector)}</p>` : ''}<p class="establishment-address">${esc(item.address)}</p><div class="establishment-actions">${phone}${maps}</div></div></div></div></section><section class="establishment-body"><div class="content-width"><section class="establishment-contact"><p class="eyebrow">Informations pratiques</p><div class="establishment-contact-grid"><p><strong>Adresse</strong>${esc(item.address)}</p>${item.sector ? `<p><strong>Secteur</strong>${esc(item.sector)}</p>` : ''}${item.city ? `<p><strong>Ville</strong>${esc(item.city)}</p>` : ''}${phones.map((number) => `<p><strong>Téléphone</strong><a href="tel:${number.replace(/[^0-9+]/g, '')}">${esc(number)}</a></p>`).join('')}</div></section>${item.specialty || item.doctor_responsible ? `<section class="establishment-section"><p class="eyebrow">Informations médicales</p>${item.specialty ? `<p><strong>Spécialité</strong><br>${esc(item.specialty)}</p>` : ''}${item.doctor_responsible ? `<p><strong>Médecin responsable</strong><br>${esc(item.doctor_responsible)}</p>` : ''}</section>` : ''}<section class="establishment-related"><p class="eyebrow">À Kénitra</p><h2>Autres centres de dialyse à Kénitra</h2><div class="establishment-related-grid">${related.map((center) => `<a class="establishment-related-card" href="centre-dialyse.html?id=${encodeURIComponent(center.id)}"><span>Centre de dialyse</span><strong>${esc(center.name)}</strong><small>${esc(center.sector || center.city || '')}</small></a>`).join('')}</div></section><a class="back-directory" href="dialyse.html">← Voir tous les centres de dialyse</a></div></section>`;
  }).catch(notFound);
})();

(() => {
  const root = document.querySelector('#radiology-profile-root');
  if (!root) return;
  const esc = (value) => String(value || '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const notFound = () => { root.innerHTML = '<section class="establishment-not-found"><div class="content-width"><p class="eyebrow">Annuaire médical</p><h1>Centre de radiologie introuvable.</h1><a class="button button-blue" href="radiologie.html">Retour aux centres de radiologie</a></div></section>'; };
  const slug = new URLSearchParams(location.search).get('slug') || '';
  fetch('../data/directory-index.json').catch(() => fetch('/data/directory-index.json')).then((response) => response.json()).then((data) => {
    const centers = data.centers || [], item = centers.find((center) => center.slug === slug);
    if (!item) return notFound();
    window.medomicileSetDynamicMetadata(item, 'radiology');
    const phone = item.phoneRaw && item.phone ? `<a class="establishment-action" href="${esc(item.phoneRaw)}">Appeler</a>` : '';
    const maps = item.mapsUrl ? `<a class="establishment-action" href="${esc(item.mapsUrl)}" target="_blank" rel="noopener noreferrer">Itinéraire</a>` : '';
    const hours = item.hours && !/à confirmer|disponibilité/i.test(item.hours) ? `<p><strong>Horaires</strong>${esc(item.hours)}</p>` : '';
    const related = centers.filter((center) => center.slug && center.slug !== item.slug).slice(0, 4);
    root.innerHTML = `<section class="establishment-hero radiology-profile-hero"><div class="content-width"><nav class="establishment-breadcrumb" aria-label="Fil d’Ariane"><a href="index.html">Accueil</a><span>›</span><a href="annuaire.html">Annuaire</a><span>›</span><a href="radiologie.html">Radiologie</a><span>›</span><strong>${esc(item.name)}</strong></nav><div class="establishment-hero-grid"><div><p class="eyebrow">${esc(item.subtitle || 'Centre de radiologie')} · ${esc(item.city || 'Kénitra')}</p><h1>${esc(item.name)}</h1>${item.district ? `<p class="establishment-subtitle">${esc(item.district)}</p>` : ''}${item.address ? `<p class="establishment-address">${esc(item.address)}</p>` : ''}<div class="establishment-actions">${phone}${maps}</div></div></div></div></section><section class="establishment-body"><div class="content-width"><section class="establishment-contact"><p class="eyebrow">Informations pratiques</p><div class="establishment-contact-grid">${item.address ? `<p><strong>Adresse</strong>${esc(item.address)}</p>` : ''}${item.district ? `<p><strong>Quartier</strong>${esc(item.district)}</p>` : ''}${item.city ? `<p><strong>Ville</strong>${esc(item.city)}</p>` : ''}${item.phone ? `<p><strong>Téléphone</strong>${esc(item.phone)}</p>` : ''}${hours}</div></section><section class="establishment-related"><p class="eyebrow">À Kénitra</p><h2>Autres centres de radiologie à Kénitra</h2><div class="establishment-related-grid">${related.map((center) => `<a class="establishment-related-card" href="centre-radiologie.html?slug=${encodeURIComponent(center.slug)}"><span>${esc(center.subtitle || 'Centre de radiologie')}</span><strong>${esc(center.name)}</strong><small>${esc(center.district || center.city || '')}</small></a>`).join('')}</div></section><a class="back-directory" href="radiologie.html">← Voir tous les centres de radiologie</a></div></section>`;
  }).catch(notFound);
})();

(() => {
  const results = document.querySelector('#lab-results');
  if (!results) return;
  const search = document.querySelector('#lab-search'), count = document.querySelector('#lab-count'), more = document.querySelector('#lab-more'), empty = document.querySelector('#lab-empty'), clear = document.querySelector('#lab-clear');
  let labs = [], visible = 20;
  const normalize = (value) => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const render = () => {
    const query = normalize(search.value);
    const filtered = labs.filter((lab) => !query || normalize([lab.name, lab.nameAr, lab.shortName, lab.type, lab.address, lab.district, lab.city].filter(Boolean).join(' ')).includes(query));
    results.replaceChildren(); count.textContent = `${filtered.length} laboratoire${filtered.length > 1 ? 's' : ''}`; empty.hidden = filtered.length !== 0; more.hidden = filtered.length <= visible;
    filtered.slice(0, visible).forEach((lab) => {
      const card = document.createElement('article'); card.className = 'lab-card';
      const arabic = document.documentElement.lang === 'ar';
      const phone = lab.phoneHref && lab.phone ? `<a href="${lab.phoneHref}">${arabic ? 'اتصال' : 'Appeler'}</a>` : '';
      const maps = lab.mapsUrl ? `<a href="${lab.mapsUrl}" target="_blank" rel="noopener noreferrer">${arabic ? 'الاتجاهات' : 'Itinéraire'}</a>` : '';
      const profile = lab.slug ? `<a class="lab-profile" href="${russian ? '/laboratoire.html' : 'laboratoire.html'}?slug=${encodeURIComponent(lab.slug)}">${russian ? 'Открыть профиль' : arabic ? 'عرض الملف' : document.documentElement.lang === 'en' ? 'View profile' : 'Voir la fiche'}</a>` : '';
      const hours = Array.isArray(lab.hours) && lab.hours.length && !lab.hours.some((value) => /à confirmer/i.test(value)) ? `<p class="lab-hours"><strong>${russian ? 'Часы работы' : arabic ? 'ساعات العمل' : document.documentElement.lang === 'en' ? 'Hours' : 'Horaires'}</strong>${lab.hours.join(' · ')}</p>` : '';
      card.innerHTML = `<div class="lab-card-top"><span class="lab-avatar">⌁</span><div><p class="lab-type">${document.documentElement.lang === 'en' ? window.medomicileEnglishDataLabel(lab.type || 'Laboratoire') : (arabic ? 'مختبر تحاليل طبية' : (lab.type || 'Laboratoire'))}</p><h3>${lab.name || ''}</h3>${lab.district ? `<p class="lab-detail"><strong>${arabic ? 'الحي' : 'Quartier'}</strong>${lab.district}</p>` : ''}</div></div>${lab.address ? `<p class="lab-detail"><strong>${arabic ? 'العنوان' : 'Adresse'}</strong>${lab.address}</p>` : ''}${lab.phone ? `<p class="lab-detail"><strong>${arabic ? 'الهاتف' : 'Téléphone'}</strong>${lab.phone}</p>` : ''}${hours}<div class="lab-actions">${profile}${phone}${maps}</div>`;
      results.append(card);
    });
  };
  fetch('/data/directory-index.json').catch(() => fetch('../data/directory-index.json')).then((response) => response.json()).then((data) => { labs = data.laboratories || []; render(); }).catch(() => { empty.hidden = false; });
  search.addEventListener('input', () => { visible = 20; render(); }); more.addEventListener('click', () => { visible += 20; render(); }); clear.addEventListener('click', () => { search.value = ''; visible = 20; render(); });
})();

(() => {
  if (location.pathname.endsWith('/annuaire.html') && document.documentElement.lang !== 'ar') {
    const pharmacyCard = [...document.querySelectorAll('.directory-grid a')][2];
    if (pharmacyCard) pharmacyCard.href = 'pharmacies.html';
    const clinicCard = [...document.querySelectorAll('.directory-grid a')][3];
    if (clinicCard) clinicCard.href = 'cliniques.html';
    const labCard = [...document.querySelectorAll('.directory-grid a')][4];
    if (labCard) labCard.href = 'laboratoires.html';
    const radiologyCard = [...document.querySelectorAll('.directory-grid a')][5];
    if (radiologyCard) radiologyCard.href = 'radiologie.html';
    const dialysisCard = [...document.querySelectorAll('.directory-grid a')][6];
    if (dialysisCard) dialysisCard.href = 'dialyse.html';
  }
})();

(() => {
  if (window.__medomicileClinicRenderer) return;
  window.__medomicileClinicRenderer = true;
  const arabic = document.documentElement.lang === 'ar';
  const results = document.querySelector('#clinic-results') || (arabic && document.querySelector('#emergency-results .clinic-results'));
  if (!results) return;
  const search = document.querySelector('#clinic-search');
  const type = document.querySelector('#clinic-type');
  const zone = document.querySelector('#clinic-zone');
  const count = document.querySelector('#clinic-count') || (arabic && document.querySelector('#emergency-results .clinic-results-heading span'));
  const more = document.querySelector('#clinic-more');
  const empty = document.querySelector('#clinic-empty');
  const clear = document.querySelector('#clinic-clear');
  let establishments = [], visible = 20;
  const english = document.documentElement.lang === 'en';
  if (empty && !empty.querySelector('.clinic-empty-help')) {
    const help = document.createElement('p');
    help.className = 'clinic-empty-help';
    help.textContent = english ? 'Try another area or remove a filter. For urgent symptoms, call 15.' : 'Essayez un autre quartier ou effacez un filtre. En cas d’urgence vitale, appelez le 15.';
    empty.insertBefore(help, clear || empty.firstChild);
  }
  const normalize = (value) => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const typeLabel = (value) => english ? ({ clinic: 'Clinic', hospital: 'Hospital' }[value] || value || 'Facility') : arabic ? ({ clinic: 'عيادة', hospital: 'مستشفى' }[value] || value || 'مؤسسة') : ({ clinic: 'Clinique', hospital: 'Hôpital' }[value] || value || 'Établissement');
  const dataLabel = (value) => {
    if (!english || !value) return value || '';
    const labels = {
      'Hôpital public': 'Public hospital', 'Hôpital privé': 'Private hospital',
      'Clinique spécialisée': 'Specialist clinic', 'Centre chirurgical': 'Surgical centre',
      'Clinique privée': 'Private clinic', 'Clinique médicale': 'Medical clinic', 'Hôpital général': 'General hospital',
      'Clinique de chirurgie orthopédique et traumatologique': 'Orthopedic and trauma surgery clinic',
      'Oncologie': 'Oncology', 'Radiologie': 'Radiology', 'Gynécologie': 'Gynaecology',
      'Chimiothérapie ambulatoire': 'Outpatient chemotherapy', 'Radiothérapie': 'Radiotherapy',
      'Hospitalisation oncologique': 'Oncology inpatient care',
      'Cardiologie interventionnelle': 'Interventional cardiology', 'Ophtalmologie': 'Ophthalmology',
      'Gynécologie-obstétrique': 'Obstetrics and gynaecology', 'Chirurgie générale': 'General surgery',
      'Centre chirurgical': 'Surgical centre', 'Hôpital privé · Akdital': 'Private hospital · Akdital',
      'Oncologie · Akdital': 'Oncology · Akdital', 'Maternité': 'Maternity unit',
      'Médecine générale': 'General medicine', 'Nutrition': 'Nutrition', 'Pédiatrie': 'Paediatrics',
      'Urgences 24h/24': '24/7 emergency care', '24h/24': '24/7',
      'Horaires à confirmer': 'Hours to be confirmed', 'Horaires à vérifier': 'Hours to be checked',
      'Ouvert - horaires à vérifier': 'Open — hours to be checked',
      'urgences radiologiques selon disponibilité': 'radiology emergency care subject to availability',
      'à confirmer': 'to be confirmed'
    };
    return String(value).split(' · ').map((part) => labels[part] || part).join(' · ');
  };
  const safePhone = (value) => String(value || '').replace(/[^0-9+]/g, '');
  const render = () => {
    const emergencyFacilitiesPage = location.pathname.endsWith('etablissements-urgences.html') || location.pathname.endsWith('emergency-facilities.html');
    const query = normalize(search?.value), selectedType = type?.value, selectedZone = zone?.value;
    const filtered = establishments.filter((item) => {
      const haystack = normalize([
        item.name, ...(item.aliases || []), item.type, item.subtitle, item.city, item.address,
        ...(item.services || []), ...(item.specialties || [])
      ].filter(Boolean).join(' '));
      const emergencyFacility = emergencyFacilitiesPage ? item.emergency_available === true : (item.type === 'clinic' || item.type === 'hospital');
      return emergencyFacility && (!query || haystack.includes(query)) && (!selectedType || item.type === selectedType) && (!selectedZone || item.city === selectedZone);
    });
    results.replaceChildren();
    count.textContent = english ? `${filtered.length} facilit${filtered.length === 1 ? 'y' : 'ies'}` : `${filtered.length} établissement${filtered.length > 1 ? 's' : ''}`;
    if (empty) empty.hidden = filtered.length !== 0;
    if (more) more.hidden = filtered.length <= visible;
    filtered.slice(0, visible).forEach((item) => {
      const card = document.createElement('article');
      card.className = 'clinic-card';
      const phoneValue = item.phone || item.phones?.[0]?.href?.replace(/^tel:/, '');
      const phone = phoneValue ? `<a href="tel:${safePhone(phoneValue)}">${english ? 'Call' : arabic ? 'اتصال' : 'Appeler'}</a>` : '';
      const maps = item.google_maps_url ? `<a href="${item.google_maps_url}" target="_blank" rel="noopener noreferrer">${english ? 'Directions' : arabic ? 'الاتجاهات' : 'Itinéraire'}</a>` : '';
      const profile = item.slug ? `<a class="clinic-profile" href="etablissement.html?slug=${encodeURIComponent(item.slug)}">${english ? 'View profile' : 'Voir la fiche'}</a>` : '';
      const website = item.website ? `<a href="${item.website}" target="_blank" rel="noopener noreferrer">${english ? 'Website' : 'Site web'}</a>` : '';
      const emergency = emergencyFacilitiesPage ? `<span class="clinic-status">${english ? 'Emergency care · 24/7' : arabic ? 'الطوارئ · 24 ساعة / 24' : 'Urgences · 24h/24'}</span>` : (item.emergency_available === true ? `<span class="clinic-status">${item.emergency_hours ? `${english ? 'Emergency care · ' : arabic ? 'الطوارئ · ' : 'Urgences · '}${english ? dataLabel(item.emergency_hours) : item.emergency_hours}` : (english ? 'Emergency care' : arabic ? 'الطوارئ' : 'Urgences')}</span>` : '');
      const verifiedDate = item.verification?.last_verified || item.last_verified || '';
      const verification = `<p class="clinic-verification">${english ? 'Information checked' : arabic ? 'معلومات موثقة' : 'Information vérifiée'}${verifiedDate ? ` · ${new Date(`${verifiedDate}T12:00:00`).toLocaleDateString(english ? 'en-GB' : arabic ? 'ar-MA' : 'fr-FR')}` : ` · ${english ? 'date to be confirmed' : arabic ? 'التاريخ للتأكيد' : 'date à confirmer'}`}</p>`;
      const labels = [...(item.services || []), ...(item.specialties || [])].filter((label) => label && !/^urgences\b/i.test(label)).slice(0, 3);
      const serviceSummary = labels.length ? `<p class="clinic-tags">${labels.map((label) => `<span>${dataLabel(label)}</span>`).join('')}</p>` : '';
      const subtitle = String(item.subtitle || '').replace(/\s*[·•]\s*(Urgences?\s*24h\/24|24h\/24)\s*$/i, '').trim();
    const director = item.director ? `<p class="clinic-director"><strong>${english ? 'Medical director' : arabic ? 'المدير الطبي' : 'Directeur médical'} :</strong> ${dataLabel(item.director)}</p>` : '';
      card.innerHTML = `<div class="clinic-card-top"><span class="clinic-avatar">✚</span><div><p class="clinic-type">${typeLabel(item.type)}</p><h3>${item.name || ''}</h3></div></div>${subtitle ? `<p class="clinic-subtitle">${dataLabel(subtitle)}</p>` : ''}${director}${item.address || item.city ? `<p class="clinic-location"><strong>${english && item.city === 'Kénitra' ? 'Kenitra' : (item.city || 'Kénitra')}</strong>${item.address || ''}</p>` : ''}${item.phone ? `<p class="clinic-phone"><strong>${english ? 'Phone' : arabic ? 'الهاتف' : 'Téléphone'}</strong>${item.phone}</p>` : ''}${emergency}${verification}${serviceSummary}<div class="clinic-actions">${profile}${phone}${maps}${website}</div>`;
      results.append(card);
    });
  };
  const loadEstablishments = (url) => fetch(url).then((response) => {
    if (!response.ok) throw new Error(`Failed to load establishments: ${response.status}`);
    return response.json();
  });
  loadEstablishments('/data/directory-index.json').catch(() => loadEstablishments('../data/directory-index.json')).then((data) => {
    establishments = Array.isArray(data) ? data : (data.establishments || []);
    if (type) [...new Set(establishments.map((item) => item.type).filter(Boolean))].sort().forEach((item) => { if ([...type.options].some((option) => option.value === item)) return; const option = document.createElement('option'); option.value = item; option.textContent = typeLabel(item); type.append(option); });
    if (zone) [...new Set(establishments.map((item) => item.city).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr')).forEach((item) => { if ([...zone.options].some((option) => option.value === item)) return; const option = document.createElement('option'); option.value = item; option.textContent = english && item === 'Kénitra' ? 'Kenitra' : item; zone.append(option); });
    render();
  }).catch(() => {
    results.replaceChildren();
    count.textContent = '';
    if (empty) empty.hidden = false;
    const message = empty.querySelector('strong');
    if (message) message.textContent = english ? 'Facility information is temporarily unavailable.' : 'Les établissements sont momentanément indisponibles.';
  });
  if (search) search.addEventListener('input', () => { visible = 20; render(); });
  if (type) type.addEventListener('change', () => { visible = 20; render(); });
  if (zone) zone.addEventListener('change', () => { visible = 20; render(); });
  if (more) more.addEventListener('click', () => { visible += 20; render(); });
  if (clear) clear.addEventListener('click', () => { search.value = ''; type.value = ''; zone.value = ''; visible = 20; render(); });
})();

(() => {
  if (document.documentElement.lang !== 'en' || (!location.pathname.endsWith('etablissements-urgences.html') && !location.pathname.endsWith('emergency-facilities.html'))) return;
  const resultsSection = document.querySelector('.clinic-results-section');
  if (!resultsSection || document.querySelector('.english-resource-context')) return;
  const section = document.createElement('section');
  section.className = 'english-resource-context';
  section.innerHTML = '<div class="content-width"><div class="english-resource-context-grid"><a href="urgences.html"><b>Need urgent guidance?</b><span>Review emergency advice and when to call 15.</span><strong>Back to Emergencies →</strong></a><a href="consultation.html"><b>Need non-emergency care?</b><span>Contact Medomicile about a home consultation in Kenitra.</span><strong>Home consultation →</strong></a></div></div>';
  resultsSection.insertAdjacentElement('afterend', section);
})();

/* Optional directory category tabs. The main renderer above owns the emergency
 * facilities view; this block must never overwrite it on initial load. */
(() => {
  if (!location.pathname.endsWith('etablissements-urgences.html')) return;
  if (document.documentElement.lang === 'en') return;
  if (document.documentElement.lang === 'ar') return;
  if (!document.querySelector('[data-clinic-category]')) return;
  const results = document.querySelector('#clinic-results');
  const count = document.querySelector('#clinic-count');
  const title = document.querySelector('.clinic-results-heading h2');
  const empty = document.querySelector('#clinic-empty');
  if (!results || !count || !title || !empty) return;
  const escape = (value) => String(value || '').replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  const render = (category, data) => {
    const items = Array.isArray(data[category]) ? data[category] : [];
    const isLabs = category === 'laboratoires';
    title.textContent = isLabs ? 'Laboratoires 24h/24' : 'Centres de radiologie 24h/24';
    count.textContent = `${items.length} établissement${items.length > 1 ? 's' : ''}`;
    results.innerHTML = items.map((item) => `<article class="clinic-card"><div class="clinic-card-top"><span class="clinic-avatar">✚</span><div><p class="clinic-type">${isLabs ? 'Laboratoire d’analyses médicales' : 'Centre de radiologie'}</p><h3>${escape(item.name)}</h3></div></div><p class="clinic-location"><strong>Kénitra</strong>${escape(item.address)}</p>${item.phone ? `<p class="clinic-phone"><strong>Téléphone</strong>${escape(item.phone)}</p>` : ''}<span class="clinic-status">${escape(item.hours)}</span>${item.rating ? `<p class="clinic-subtitle">${escape(item.rating)}</p>` : ''}<div class="clinic-actions">${item.phone ? `<a href="tel:${item.phone.replace(/[^0-9+]/g, '')}">Appeler</a>` : ''}<a href="${escape(item.map)}" target="_blank" rel="noopener">Itinéraire</a></div></article>`).join('');
    empty.hidden = items.length !== 0;
  };
  fetch('/data/etablissements-urgences.json').catch(() => fetch('../data/etablissements-urgences.json')).then((response) => response.json()).then((data) => {
    document.querySelectorAll('[data-clinic-category]').forEach((tab) => tab.addEventListener('click', (event) => {
      event.preventDefault();
      document.querySelectorAll('.clinic-category-strip a').forEach((item) => item.classList.remove('is-active'));
      tab.classList.add('is-active');
      if (tab.dataset.clinicCategory === 'cliniques') {
        window.location.reload();
        return;
      }
      render(tab.dataset.clinicCategory === 'laboratoires' ? 'laboratoires' : 'radiologie', data);
    }));
  }).catch(() => { count.textContent = ''; results.replaceChildren(); empty.hidden = false; });
})();

(() => {
  const root = document.querySelector('#establishment-root');
  if (!root) return;
  const params = new URLSearchParams(location.search);
  const requestedSlug = params.get('slug') || '';
  const slug = requestedSlug;
  const esc = (value) => String(value || '').replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
  const list = (values, className) => Array.isArray(values) && values.length ? `<div class="establishment-list ${className}">${values.map((value) => `<span>${esc(value)}</span>`).join('')}</div>` : '';
  const action = (href, label, external = false) => href ? `<a class="establishment-action" href="${esc(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>` : '';
  const notFound = () => { root.innerHTML = `<section class="establishment-not-found"><div class="content-width"><p class="eyebrow">Annuaire médical</p><h1>Établissement introuvable.</h1><p>Cette fiche n’est pas disponible dans l’annuaire Medomicile.</p><a class="button button-blue" href="cliniques.html">Voir les cliniques et hôpitaux</a></div></section>`; };
  const render = (item, all) => {
    window.medomicileSetDynamicMetadata(item, 'establishment');
    window.medomicileAddEntityJsonLd(item, item.type === 'hospital' ? 'Hospital' : 'MedicalClinic');
    const hours = item.hours && !/à vérifier|a vérifier/i.test(item.hours) ? `<p><strong>Horaires</strong>${esc(item.hours)}</p>` : '';
    const googleReviews = item.slug === 'akdital-international-hospital-kenitra'
      ? `<section class="establishment-google-reviews" aria-labelledby="google-reviews-title"><p class="eyebrow">Avis Google</p><div class="google-review-heading"><div><h2 id="google-reviews-title">Avis sur l’Hôpital International de Kénitra</h2><p>Note affichée sur Google : <strong>2,7/5</strong> · <strong>252 avis</strong></p></div><span class="google-review-score" aria-label="Note Google 2,7 sur 5">2,7 ★</span></div><div class="google-review-list"><article><strong>1 ★</strong><p>Synthèse d’un avis visible : prise en charge des urgences jugée très insatisfaisante, avec des reproches sur l’accueil et le suivi.</p></article><article><strong>1 ★</strong><p>Synthèse d’un avis visible : accueil des urgences décrit comme difficile et manque de communication avec les patients.</p></article><article><strong>5 ★</strong><p>Synthèse d’un avis visible : témoignage très positif sur la prise en charge lors d’un accouchement.</p></article></div><p class="google-review-note">Ces synthèses reflètent des avis visibles au moment de la consultation et peuvent évoluer.</p><a class="establishment-action" href="https://maps.app.goo.gl/ZRMTsEkxyAsiyYUV9" target="_blank" rel="noopener noreferrer">Lire les avis complets sur Google</a></section>`
      : '';
    const emergency = item.emergency_available === true ? `<aside class="establishment-emergency"><strong>Service d’urgences</strong>${item.emergency_hours ? `<span>${esc(item.emergency_hours)}</span>` : ''}</aside>` : '';
    const generalDirector = item.general_director && item.general_director_slug ? `<section class="establishment-affiliation"><p class="eyebrow">Direction générale</p><p><strong>${esc(item.general_director)}</strong></p><a href="medecin.html?slug=${encodeURIComponent(item.general_director_slug)}">Voir la fiche du directeur général →</a></section>` : '';
    const medicalDirector = item.director ? `<section class="establishment-affiliation"><p class="eyebrow">Direction médicale</p><p><strong>${esc(item.director)}</strong></p><p>Directeur médical de la Clinique Internationale de Kénitra.</p></section>` : '';
    const partnerLabs = Array.isArray(item.partner_laboratories) && item.partner_laboratories.length ? `<section class="establishment-affiliation"><p class="eyebrow">Laboratoires partenaires</p><p><strong>Les bilans de la Clinique Internationale sont traités 24h/24, 7j/7.</strong></p><p>Les horaires d’accueil de chaque laboratoire restent ceux indiqués dans l’annuaire.</p><div class="establishment-partner-list">${item.partner_laboratories.map((lab) => `<a href="laboratoire.html?slug=${encodeURIComponent(lab.slug)}">${esc(lab.name)} →</a>`).join('')}</div></section>` : '';
    const media = item.slug === 'clinique-internationale-de-kenitra'
      ? `<div class="establishment-media establishment-video-media"><video controls autoplay muted loop playsinline preload="metadata" poster="${esc(item.photo || '')}" aria-label="Présentation vidéo de ${esc(item.name)}"><source src="/assets/clinique-internationale-kenitra.mp4" type="video/mp4">Votre navigateur ne prend pas en charge la lecture vidéo.</video></div>`
      : item.photo ? `<div class="establishment-media"><img src="${esc(item.photo)}" alt="${esc(item.name)}"></div>` : '';
    const related = all.filter((other) => other.slug !== item.slug).slice(0, 3).map((other) => `<a class="establishment-related-card" href="etablissement.html?slug=${encodeURIComponent(other.slug)}"><span>${esc(other.type === 'hospital' ? 'Hôpital' : 'Clinique')}</span><strong>${esc(other.name)}</strong><small>${esc(other.city || 'Kénitra')}</small></a>`).join('');
    const phoneHref = item.phone ? `tel:${String(item.phone).replace(/[^0-9+]/g, '')}` : '';
    root.innerHTML = `<section class="establishment-hero"><div class="content-width"><nav class="establishment-breadcrumb" aria-label="Fil d’Ariane"><a href="index.html">Accueil</a><span>›</span><a href="annuaire.html">Annuaire</a><span>›</span><a href="cliniques.html">Cliniques & hôpitaux</a><span>›</span><strong>${esc(item.name)}</strong></nav><div class="establishment-hero-grid"><div><p class="eyebrow">${esc(item.type === 'hospital' ? 'Hôpital' : 'Clinique')} · ${esc(item.city || 'Kénitra')}</p><h1>${esc(item.name)}</h1>${item.subtitle ? `<p class="establishment-subtitle">${esc(item.subtitle)}</p>` : ''}<p class="establishment-address">${esc(item.address || item.city || 'Kénitra')}</p><div class="establishment-actions">${action(phoneHref, 'Appeler')}${action(item.google_maps_url, 'Itinéraire', true)}${action(item.website, 'Site web', true)}</div></div>${media}</div></div></section><section class="establishment-body"><div class="content-width">${emergency}${item.description ? `<section class="establishment-section"><p class="eyebrow">Présentation</p><p>${esc(item.description)}</p></section>` : ''}${item.services?.length ? `<section class="establishment-section"><p class="eyebrow">Services</p>${list(item.services, 'establishment-services')}</section>` : ''}${item.specialties?.length ? `<section class="establishment-section"><p class="eyebrow">Spécialités</p>${list(item.specialties, 'establishment-specialties')}</section>` : ''}${googleReviews}<section class="establishment-contact"><p class="eyebrow">Informations pratiques</p><div class="establishment-contact-grid"><p><strong>Adresse</strong>${esc(item.address || 'Kénitra')}</p>${item.city ? `<p><strong>Ville</strong>${esc(item.city)}</p>` : ''}${item.phone ? `<p><strong>Téléphone</strong>${esc(item.phone)}</p>` : ''}${hours}${item.website ? `<p><strong>Site officiel</strong><a href="${esc(item.website)}" target="_blank" rel="noopener noreferrer">Visiter le site</a></p>` : ''}</div></section><section class="establishment-secondary"><p class="eyebrow">Besoin d’une consultation à domicile ?</p><p>Medomicile propose aussi une orientation séparée pour les consultations et soins à domicile.</p><a href="index.html">Découvrir Medomicile →</a></section><section class="establishment-related"><p class="eyebrow">À Kénitra</p><h2>Autres établissements</h2><div class="establishment-related-grid">${related}</div></section><a class="back-directory" href="cliniques.html">← Voir toutes les cliniques et hôpitaux</a></div></section>`;
    if (generalDirector) root.querySelector('.establishment-body .content-width')?.insertAdjacentHTML('afterbegin', generalDirector);
    if (medicalDirector) root.querySelector('.establishment-body .content-width')?.insertAdjacentHTML('afterbegin', medicalDirector);
    if (partnerLabs) root.querySelector('.establishment-body .content-width')?.insertAdjacentHTML('afterbegin', partnerLabs);
  };
  fetch('../data/directory-index.json').catch(() => fetch('/data/directory-index.json')).then((response) => response.json()).then((data) => { const all = data.establishments || []; const item = all.find((entry) => entry.slug === slug || entry.id === slug); item ? render(item, all) : notFound(); }).catch(notFound);
})();

(() => {
  const results = document.querySelector('#pharmacy-results');
  if (!results) return;
  const search = document.querySelector('#pharmacy-search'), zone = document.querySelector('#pharmacy-zone'), count = document.querySelector('#pharmacy-count'), more = document.querySelector('#pharmacy-more'), empty = document.querySelector('#pharmacy-empty'), clear = document.querySelector('#pharmacy-clear');
  let pharmacies = [], visible = 200;
  const normalize = (value) => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const groupName = (district, arabic) => { const value = normalize(district); const groups = arabic ? [['السكنية وفورات ولا سيغون وأحياء القنيطرة الشرقية', ['saknia','fouarat','cigogne','ain sebaa','bab fes','assam']], ['المعمورة والمدينة العليا والملاح والصياد', ['maamora','ville haute','mellah','sayad']], ['أولاد أوجيه والحادّة والحوزية والإسماعيلية', ['ouled oujih','haddada','haouzia','ismailia','vallon','maghreb']], ['بير الرامي وجنان والحدائق والهلالة والبحيرة', ['bir rami','jnane','jardins','hellala','bouhaira']], ['الغولف وتيسير والتحالف والقنيطرة المهدية والمهدية', ['golf','tissir','alliance','kasbat','mehdia']]] : [['Assaknia, Fouarat, La Cigogne, Aïn Sebaâ, Bab Fès et Assalam', ['saknia','fouarat','cigogne','ain sebaa','bab fes','assam']], ['Maâmora, Ville Haute, Mellah et Sayad', ['maamora','ville haute','mellah','sayad']], ['Ouled Oujih, Haddada, Al Haouzia, Al Ismailia, Le Vallon et Maghreb Al Arabi', ['ouled oujih','haddada','haouzia','ismailia','vallon','maghreb']], ['Bir Rami, Jnane, Les Jardins, Hellala et Al Bouhaira', ['bir rami','jnane','jardins','hellala','bouhaira']], ['Golf, Tissir, Alliance, Kasbat El Mehdia et Mehdia', ['golf','tissir','alliance','kasbat','mehdia']]]; return groups.find(([, keys]) => keys.some((key) => value.includes(normalize(key))))?.[0] || (arabic ? 'مناطق أخرى' : 'Autres secteurs'); };
  const render = () => { const arabic = document.documentElement.lang === 'ar'; const query = normalize(search.value), selected = zone.value; const filtered = pharmacies.filter((p) => (!query || normalize([p.name,p.nameEn,p.nameAr,p.city,p.district,p.address].filter(Boolean).join(' ')).includes(query)) && (!selected || (p.district || p.zone) === selected)); results.replaceChildren(); count.textContent = `${filtered.length} ${arabic ? 'صيدلية' : 'pharmacie' + (filtered.length > 1 ? 's' : '')}`; empty.hidden = filtered.length !== 0; more.hidden = true; const groups = new Map(); filtered.slice(0, visible).forEach((p) => { const district = arabic ? (p.districtAr || p.district || p.zone) : (p.district || p.zone); const key = groupName(district, arabic); if (!groups.has(key)) groups.set(key, []); groups.get(key).push(p); }); groups.forEach((items, key) => { const section = document.createElement('section'); section.className = 'pharmacy-zone-group'; section.innerHTML = `<h3>${key}<span>${items.length}</span></h3><div class="pharmacy-group-grid"></div>`; const grid = section.querySelector('.pharmacy-group-grid'); items.forEach((p) => { const card = document.createElement('article'); card.className = 'pharmacy-directory-card'; const phone = p.phone ? `<a href="tel:${String(p.phone).replace(/[^0-9+]/g,'')}">${arabic ? 'اتصال' : 'Appeler'}</a>` : ''; const maps = p.mapsUrl || p.google_maps_url ? `<a href="${p.mapsUrl || p.google_maps_url}" target="_blank" rel="noopener noreferrer">${arabic ? 'الاتجاهات' : 'Itinéraire'}</a>` : ''; const profile = p.slug ? `<a class="pharmacy-profile" href="pharmacie.html?slug=${encodeURIComponent(p.slug)}">${arabic ? 'الملف' : 'Voir la fiche'}</a>` : ''; const name = arabic ? (p.nameAr || p.name) : p.name; const address = arabic ? (p.addressAr || p.address) : p.address; const districtText = arabic ? (p.districtAr || p.district || p.zone) : (p.district || p.zone); card.innerHTML = `<div class="pharmacy-card-top"><span class="pharmacy-avatar">✚</span><div><h4>${name || ''}</h4><p>${districtText || ''}</p></div></div>${address ? `<p class="pharmacy-address"><strong>${arabic ? 'العنوان' : 'Adresse'}</strong>${address}</p>` : ''}${p.phone ? `<p class="pharmacy-address"><strong>${arabic ? 'الهاتف' : 'Téléphone'}</strong>${p.phone}</p>` : ''}<div class="doctor-actions">${profile}${phone}${maps}</div>`; grid.append(card); }); results.append(section); }); };
  const moroccoToday = () => { const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Casablanca', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).reduce((o, p) => (o[p.type] = p.value, o), {}); return `${parts.year}-${parts.month}-${parts.day}`; };
  const mergeDuty = (base, dutyData, today) => { const seen = new Set(base.map((p) => `${normalize(p.name)}|${normalize(p.phone)}`)); const additions = (dutyData?.duty?.day || []).concat(dutyData?.duty?.night || []).filter((p) => p.date === today || (p.date <= today && p.endDate >= today)).filter((p) => { const key = `${normalize(p.name)}|${normalize(p.phone)}`; if (seen.has(key)) return false; seen.add(key); return true; }).map((p) => ({ ...p, id: p.id, type: 'pharmacy', city: 'Kénitra', zone: p.district, mapsUrl: p.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name}, ${p.address || 'Kénitra'}`)}` })); return base.concat(additions); };
  const dutyRequest = fetch('/data/pharmacies-garde.json').catch(() => fetch('../data/pharmacies-garde.json')).then((r) => r.ok ? r.json() : null).catch(() => null);
  Promise.all([fetch('/data/directory-index.json').catch(() => fetch('../data/directory-index.json')).then((r) => r.json()), dutyRequest, fetch('/data/pharmacies-garde-archives.json').catch(() => fetch('../data/pharmacies-garde-archives.json')).then((r) => r.json())]).then(([data, dutyData, archiveFiles]) => { const today = moroccoToday(); const base = Array.isArray(data.pharmacies) ? data.pharmacies : []; const archiveRequests = (Array.isArray(archiveFiles) ? archiveFiles : []).map((file) => fetch('/' + file).catch(() => fetch('../' + file)).then((r) => r.json()).catch(() => null)); return Promise.all(archiveRequests).then((archives) => { const current = dutyData && dutyData.periodStart <= today && today <= dutyData.periodEnd ? dutyData : null; const historical = archives.filter(Boolean).reduce((acc, item) => { acc.day = acc.day.concat(item?.duty?.day || []); acc.night = acc.night.concat(item?.duty?.night || []); return acc; }, { day: [], night: [] }); pharmacies = mergeDuty(mergeDuty(base, historical, today, false), current, today, true); [...new Set(pharmacies.map((p) => p.district || p.zone).filter(Boolean))].sort((a,b) => a.localeCompare(b,'fr')).forEach((item) => { const o = document.createElement('option'); o.value = item; o.textContent = item; zone.append(o); }); render(); }); }).catch(() => { empty.hidden = false; });
  Promise.all([fetch('/data/directory-index.json').catch(() => fetch('../data/directory-index.json')).then((r) => r.json()), dutyRequest, fetch('/data/pharmacies-garde-archives.json').catch(() => fetch('../data/pharmacies-garde-archives.json')).then((r) => r.json())]).then(([data, dutyData, archiveFiles]) => { const today = moroccoToday(); const base = Array.isArray(data.pharmacies) ? data.pharmacies : []; const archiveRequests = (Array.isArray(archiveFiles) ? archiveFiles : []).map((file) => fetch('/' + file).catch(() => fetch('../' + file)).then((r) => r.json()).catch(() => null)); return Promise.all(archiveRequests).then((archives) => { const current = dutyData && dutyData.periodStart <= today && today <= dutyData.periodEnd ? dutyData : null; const historical = archives.filter(Boolean).reduce((acc, item) => { acc.day = acc.day.concat(item?.duty?.day || []); acc.night = acc.night.concat(item?.duty?.night || []); return acc; }, { day: [], night: [] }); pharmacies = mergeDuty(mergeDuty(base, historical, today, false), current, today, true); [...new Set(pharmacies.map((p) => p.district || p.zone).filter(Boolean))].sort((a,b) => a.localeCompare(b,'fr')).forEach((item) => { const o = document.createElement('option'); o.value = item; o.textContent = item; zone.append(o); }); render(); }); }).catch(() => { empty.hidden = false; });
  Promise.all([fetch('/data/directory-index.json').catch(() => fetch('../data/directory-index.json')).then((r) => r.json()), dutyRequest]).then(([data, dutyData]) => { const today = moroccoToday(); const base = Array.isArray(data.pharmacies) ? data.pharmacies : []; const dutyIsCurrent = dutyData && dutyData.periodStart <= today && today <= dutyData.periodEnd; pharmacies = dutyIsCurrent ? mergeDuty(base, dutyData, today) : base; [...new Set(pharmacies.map((p) => p.district || p.zone).filter(Boolean))].sort((a,b) => a.localeCompare(b,'fr')).forEach((item) => { const o = document.createElement('option'); o.value = item; o.textContent = item; zone.append(o); }); render(); }).catch(() => { empty.hidden = false; });
  search.addEventListener('input', () => { visible = 200; render(); }); zone.addEventListener('change', () => { visible = 200; render(); }); more.addEventListener('click', () => { visible += 20; render(); }); clear.addEventListener('click', () => { search.value = ''; zone.value = ''; visible = 200; render(); });
})();

(() => {
  if (document.documentElement.lang === 'ar') return;
  const results = document.querySelector('#doctor-results');
  if (!results) return;
  const search = document.querySelector('#doctor-search');
  const specialty = document.querySelector('#specialty-filter');
  const count = document.querySelector('#doctor-count');
  const more = document.querySelector('#doctor-more');
  const empty = document.querySelector('#doctor-empty');
  const clear = document.querySelector('#doctor-clear');
  let doctors = [], visible = 24;
  const resultsSection = document.querySelector('.doctor-results-section');
  const heading = document.querySelector('.doctor-results-heading h2');
  if (heading) heading.textContent = 'Médecins référencés à Kénitra';
  const normalize = (value) => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const specialtyGroup = (value) => { const item = normalize(value); if (item.includes('cardiolog') || item.includes('angiolog')) return { id: 'cardiologie', label: 'Cardiologie' }; if (item.includes('neurolog') || item.includes('neurochirurg')) return { id: 'neurologie', label: 'Neurologie' }; return { id: String(value || ''), label: String(value || '') }; };
  const render = () => {
    const query = normalize(search.value), selected = specialty.value;
    const filtered = doctors.filter((doctor) => !query || normalize(`${doctor.name} ${doctor.subtitle} ${doctor.specialty} ${doctor.address} ${doctor.district}`).includes(query)).filter((doctor) => !selected || specialtyGroup(doctor.subtitle).id === selected);
    results.replaceChildren(); count.textContent = `${filtered.length} résultat${filtered.length > 1 ? 's' : ''}`; empty.hidden = filtered.length !== 0; more.hidden = filtered.length <= visible;
    filtered.slice(0, visible).forEach((doctor) => { const card = document.createElement('article'); card.className = 'doctor-card'; const english = document.documentElement.lang === 'en'; const phone = doctor.phones?.[0]?.number ? `<a href="tel:${doctor.phones[0].number}">${english ? 'Call' : 'Appeler'}</a>` : ''; const maps = doctor.google_maps_url ? `<a href="${doctor.google_maps_url}" target="_blank" rel="noopener noreferrer">${english ? 'Directions' : 'Itinéraire'}</a>` : ''; const profile = doctor.slug ? `medecin.html?slug=${encodeURIComponent(doctor.slug)}` : 'medecins.html'; card.innerHTML = `<div class="doctor-card-top"><span class="doctor-avatar">${String(doctor.name || 'M').replace(/^Dr\s*/i,'').split(' ').map((part) => part[0]).slice(0,2).join('').toUpperCase()}</span><div><h3>${doctor.name || ''}</h3><p>${english ? window.medomicileEnglishDataLabel(doctor.subtitle) : (doctor.subtitle || '')}</p></div></div>${doctor.district || doctor.address ? `<p class="doctor-location"><strong>${doctor.district || (english ? 'Kenitra' : 'Kénitra')}</strong>${doctor.address || ''}</p>` : ''}<div class="doctor-actions"><a class="doctor-profile" href="${profile}">${english ? 'View profile' : 'Voir la fiche'}</a>${phone}${maps}</div>`; results.append(card); });
  };
  fetch('/data/virtual-card-index.json').catch(() => fetch('../data/virtual-card-index.json')).then((response) => response.json()).then((data) => { doctors = data.filter((item) => item.type === 'doctor' && item.indexable !== false); const specialties = [...new Map(doctors.map((doctor) => specialtyGroup(doctor.subtitle)).map((item) => [item.id, item])).values()].sort((a,b) => a.label.localeCompare(b.label,'fr')); specialties.forEach((item) => { const option = document.createElement('option'); option.value = item.id; option.textContent = item.label; specialty.append(option); }); if (resultsSection && specialties.length) { const strip = document.createElement('section'); strip.className = 'doctor-specialty-strip'; strip.innerHTML = `<div class="content-width"><div class="doctor-results-heading"><h2>Parcourir par spécialité</h2><a href="medecins.html">Voir toutes les spécialités →</a></div><div class="doctor-specialty-chips"></div></div>`; resultsSection.before(strip); specialties.slice(0, 12).forEach((item) => { const chip = document.createElement('button'); chip.type = 'button'; chip.textContent = item.label; chip.addEventListener('click', () => { specialty.value = item.id; visible = 24; render(); }); strip.querySelector('.doctor-specialty-chips').append(chip); }); } render(); }).catch(() => { empty.hidden = false; });
  search.addEventListener('input', () => { visible = 24; render(); }); specialty.addEventListener('change', () => { visible = 24; render(); }); more.addEventListener('click', () => { visible += 24; render(); }); clear.addEventListener('click', () => { search.value = ''; specialty.value = ''; visible = 24; render(); });
})();

(() => {
  const root = document.querySelector('#doctor-profile-root');
  if (!root) return;
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const initials = (name) => String(name || 'M').replace(/^Dr\s*/i, '').split(/\s+/).map((part) => part[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();
  const notFound = () => { root.innerHTML = '<section class="establishment-not-found"><div class="content-width"><p class="eyebrow">Annuaire médical</p><h1>Médecin introuvable.</h1><p>Cette fiche n’est pas disponible dans l’annuaire Medomicile.</p><a class="button button-blue" href="medecins.html">Retour aux médecins</a></div></section>'; };
  const requestedSlug = new URLSearchParams(location.search).get('slug') || '';
  if (!requestedSlug) return notFound();
  Promise.all([fetch('/data/doctors.json').catch(() => fetch('../data/doctors.json')).then((r) => r.json()), fetch('/data/virtual-card-index.json').catch(() => fetch('../data/virtual-card-index.json')).then((r) => r.json())]).then(([source, index]) => {
    const indexed = (Array.isArray(index) ? index : []).filter((item) => item.type === 'doctor');
    const sourceDoctors = source.doctors || [];
    const item = indexed.find((doctor) => doctor.slug === requestedSlug) || sourceDoctors.find((doctor) => doctor.id === requestedSlug);
    if (!item) return notFound();
    const mapped = sourceDoctors.find((doctor) => doctor.id === item.slug || doctor.id === item.id) || {};
    const doctor = { ...mapped, ...item, specialty: item.subtitle || mapped.specialty || '' };
    const phone = doctor.phones?.[0]?.number || doctor.phone?.[0] || '';
    const phoneLabel = doctor.phones?.[0]?.label || phone;
    const maps = doctor.google_maps_url || doctor.google_maps || '';
    const bio = doctor.bio || doctor.description || '';
    const establishment = doctor.establishment || '';
    const establishmentLinks = Array.isArray(doctor.establishment_links) ? doctor.establishment_links : [];
    const establishmentMarkup = establishmentLinks.length ? establishmentLinks.map((link) => `<a href="${esc(link.url)}"${link.internal ? '' : ' target="_blank" rel="noopener noreferrer"'}>${esc(link.name)}</a>`).join(' · ') : esc(establishment);
    const socialLinks = [['Instagram', doctor.instagram], ['Facebook', doctor.facebook], ['LinkedIn', doctor.linkedin]].filter(([, href]) => href).map(([label, href]) => `<a class="establishment-action establishment-action-secondary" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`).join('');
    const related = indexed.filter((other) => other.slug !== doctor.slug && (other.subtitle || '') === doctor.specialty).slice(0, 4);
    const action = (href, label, external = false) => href ? `<a class="establishment-action" href="${esc(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>` : '';
    window.medomicileSetDynamicMetadata(doctor, 'doctor');
    window.medomicileAddEntityJsonLd(doctor, 'Physician');
    const cardUrl = /^https:\/\/medomicile\.com\/p\/[^/]+\/$/.test(indexed.find((entry) => entry.slug === doctor.slug)?.url || '') ? indexed.find((entry) => entry.slug === doctor.slug).url : '';
    const cardQr = indexed.find((entry) => entry.slug === doctor.slug)?.qr;
    const shareAction = cardUrl && cardQr ? `<button class="establishment-action establishment-share-action" type="button" data-doctor-share>Partager le contact</button>` : '';
    const managementRole = doctor.management_role || (doctor.slug === 'dr-bouchaib-jabil' ? 'Directeur général de la Clinique Internationale de Kénitra' : '');
    const managementEstablishment = doctor.establishment_slug || (doctor.slug === 'dr-bouchaib-jabil' ? 'clinique-internationale-de-kenitra' : '');
    const management = managementRole && managementEstablishment ? `<section class="establishment-affiliation"><p class="eyebrow">Direction</p><p><strong>${esc(managementRole)}</strong></p><a href="etablissement.html?slug=${encodeURIComponent(managementEstablishment)}">Voir la fiche de la Clinique Internationale de Kénitra →</a></section>` : '';
    root.innerHTML = `<section class="establishment-hero doctor-profile-hero"><div class="content-width"><nav class="establishment-breadcrumb" aria-label="Fil d’Ariane"><a href="index.html">Accueil</a><span>›</span><a href="annuaire.html">Annuaire</a><span>›</span><a href="medecins.html">Médecins</a><span>›</span><strong>${esc(doctor.name)}</strong></nav><div class="establishment-hero-grid"><div><p class="eyebrow">${esc(doctor.specialty || 'Médecin')} · ${esc(doctor.city || 'Kénitra')}</p><h1>${esc(doctor.name)}</h1>${doctor.subspecialty ? `<p class="establishment-subtitle">${esc(doctor.subspecialty)}</p>` : ''}${doctor.district ? `<p class="establishment-subtitle">${esc(doctor.district)}</p>` : ''}${doctor.address ? `<p class="establishment-address">${esc(doctor.address)}</p>` : ''}<div class="establishment-actions">${action(phone ? `tel:${phone}` : '', 'Appeler')}${action(maps, 'Itinéraire', true)}${shareAction}</div></div><div class="establishment-media doctor-profile-avatar" aria-hidden="true"><span class="doctor-avatar">${esc(initials(doctor.name))}</span></div></div></div></section><section class="establishment-body"><div class="content-width"><section class="establishment-contact"><p class="eyebrow">Informations pratiques</p><div class="establishment-contact-grid">${doctor.address ? `<p><strong>Adresse</strong>${esc(doctor.address)}</p>` : ''}${doctor.district ? `<p><strong>Quartier</strong>${esc(doctor.district)}</p>` : ''}${doctor.city ? `<p><strong>Ville</strong>${esc(doctor.city)}</p>` : ''}${phoneLabel ? `<p><strong>Téléphone</strong>${esc(phoneLabel)}</p>` : ''}</div></section><section class="establishment-secondary"><p class="eyebrow">Besoin d’un médecin à domicile ?</p><p>Cette fiche présente un médecin de l’annuaire. Pour une consultation à domicile, consultez l’offre Medomicile dédiée.</p><a href="consultation.html">Découvrir la consultation à domicile →</a></section>${related.length ? `<section class="establishment-related"><p class="eyebrow">Même spécialité</p><h2>Autres médecins à Kénitra</h2><div class="establishment-related-grid">${related.map((other) => `<a class="establishment-related-card" href="medecin.html?slug=${encodeURIComponent(other.slug)}"><span>${esc(other.subtitle || 'Médecin')}</span><strong>${esc(other.name)}</strong><small>${esc(other.district || other.city || '')}</small></a>`).join('')}</div></section>` : ''}<a class="back-directory" href="medecins.html">← Voir tous les médecins</a></div></section>${cardUrl && cardQr ? `<div class="doctor-share-modal" data-share-modal hidden><div class="doctor-share-dialog" role="dialog" aria-modal="true" aria-labelledby="doctor-share-title" tabindex="-1"><button class="doctor-share-close" type="button" data-share-close aria-label="Fermer">×</button><p class="eyebrow">Carte digitale Medomicile</p><h2 id="doctor-share-title">Partager le contact</h2><p class="doctor-share-name">${esc(doctor.name)}</p><p class="doctor-share-specialty">${esc(doctor.specialty || doctor.subtitle || 'Médecin')}</p><div class="doctor-share-qr" data-doctor-qr role="img" aria-label="QR code de la carte digitale de ${esc(doctor.name)}"></div><p class="doctor-share-help">Scannez ce QR code pour ouvrir la carte de visite digitale.</p><div class="doctor-share-actions"><button type="button" data-share-native>Partager</button><button type="button" data-share-copy>Copier le lien</button><a href="${esc(cardUrl)}" target="_blank" rel="noopener noreferrer">Ouvrir la carte digitale</a></div><p class="doctor-share-status" role="status" aria-live="polite"></p></div></div>` : ''}`;
    const extra = `${bio ? `<section class="establishment-section"><p class="eyebrow">Présentation</p><p>${esc(bio)}</p></section>` : ''}${establishment ? `<section class="establishment-section"><p class="eyebrow">Établissement rattaché</p><p>${establishmentMarkup}</p></section>` : ''}${socialLinks || doctor.email ? `<section class="establishment-section"><p class="eyebrow">Contact et réseaux</p><div class="establishment-actions">${socialLinks}${doctor.email ? action(`mailto:${doctor.email}`, 'E-mail') : ''}</div></section>` : ''}`;
    if (extra) root.querySelector('.establishment-body .content-width')?.insertAdjacentHTML('afterbegin', extra);
    if (management) root.querySelector('.establishment-body .content-width')?.insertAdjacentHTML('afterbegin', management);
    if (cardUrl && cardQr) {
      const modal = root.querySelector('[data-share-modal]'); const open = root.querySelector('[data-doctor-share]'); const close = root.querySelector('[data-share-close]'); const status = root.querySelector('.doctor-share-status'); let previousFocus;
      const closeModal = () => { modal.hidden = true; document.body.classList.remove('doctor-share-open'); previousFocus?.focus(); };
      open.addEventListener('click', () => { previousFocus = document.activeElement; modal.hidden = false; document.body.classList.add('doctor-share-open'); const qr = root.querySelector('[data-doctor-qr]'); qr.replaceChildren(); try { const code = qrcode(0, 'M'); code.addData(cardUrl); code.make(); qr.innerHTML = code.createSvgTag({cellSize: 4, margin: 16, scalable: true, alt: {text: 'QR code de la carte digitale de ' + doctor.name}}); } catch { qr.textContent = 'QR indisponible. Utilisez « Copier le lien ». '; } close.focus(); });
      close.addEventListener('click', closeModal); modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
      modal.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });
      root.querySelector('[data-share-native]').addEventListener('click', async () => { if (navigator.share) { try { await navigator.share({title: doctor.name + ' — Medomicile', text: 'Carte digitale Medomicile', url: cardUrl}); return; } catch (error) { if (error.name === 'AbortError') return; } } status.textContent = 'Utilisez « Copier le lien » pour partager la carte.'; });
      root.querySelector('[data-share-copy]').addEventListener('click', async () => { try { await navigator.clipboard.writeText(cardUrl); status.textContent = 'Lien copié'; } catch { status.textContent = cardUrl; } });
    }
  }).catch(notFound);
})();

(() => {
  const hero = document.querySelector('.hero');
  const home = hero && document.querySelector('.services-section');
  if (!home) return;

  const mobileQuery = window.matchMedia('(max-width: 700px)');
  const language = document.documentElement.lang || 'fr';
  const labels = language === 'en'
    ? { more: 'Show more', less: 'Show less', call: 'Call Medomicile' }
    : language === 'ar'
      ? { more: 'عرض المزيد', less: 'عرض أقل', call: 'اتصل بميدوميسيل' }
      : { more: 'Voir plus', less: 'Voir moins', call: 'Appeler Medomicile' };

  document.querySelectorAll('.experience-section, .reviews-section').forEach((section, index) => {
    const content = section.querySelector('.content-width');
    const heading = section.querySelector('h2');
    if (!content || !heading) return;
    content.classList.add('mobile-section-content');
    if (!content.id) content.id = `home-secondary-content-${index}`;
    section.classList.add('mobile-collapsible', 'is-collapsed');
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'mobile-section-toggle';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', content.id);
    if (!heading.id) heading.id = `home-secondary-section-${index}`;
    toggle.textContent = `${heading.textContent.trim()} · ${labels.more}`;
    section.insertBefore(toggle, content);
    toggle.addEventListener('click', () => {
      const collapsed = section.classList.toggle('is-collapsed');
      toggle.setAttribute('aria-expanded', String(!collapsed));
      toggle.textContent = `${heading.textContent.trim()} · ${collapsed ? labels.more : labels.less}`;
    });
  });

  const call = document.createElement('a');
  call.className = 'home-mobile-call is-hidden';
  call.href = 'tel:+212663058222';
  call.textContent = labels.call;
  call.setAttribute('aria-label', labels.call);
  const callRegion = document.createElement('div');
  callRegion.className = 'home-mobile-call-region';
  callRegion.setAttribute('role', 'region');
  callRegion.setAttribute('aria-label', labels.call);
  callRegion.append(call);
  document.body.append(callRegion);

  const updateCall = () => call.classList.toggle('is-hidden', !mobileQuery.matches || hero.getBoundingClientRect().bottom > 80);
  updateCall();
  window.addEventListener('scroll', updateCall, { passive: true });
  mobileQuery.addEventListener?.('change', updateCall);
})();

(() => {
  const root = document.querySelector('#pharmacy-root');
  if (!root) return;
  const esc = (value) => String(value || '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const notFound = () => { root.innerHTML = '<section class="establishment-not-found"><div class="content-width"><p class="eyebrow">Annuaire médical</p><h1>Pharmacie introuvable.</h1><p>Cette fiche n’est pas disponible dans l’annuaire Medomicile.</p><a class="button button-blue" href="pharmacies.html">Retour aux pharmacies</a></div></section>'; };
  const slug = new URLSearchParams(location.search).get('slug') || '';
  fetch('/data/directory-index.json').catch(() => fetch('../data/directory-index.json')).then((r) => r.json()).then((data) => {
    const all = data.pharmacies || [], item = all.find((p) => p.slug === slug);
    if (!item) return notFound();
    window.medomicileSetDynamicMetadata(item, 'pharmacy');
    window.medomicileAddEntityJsonLd(item, 'Pharmacy');
    const phone = item.phone ? `<a class="establishment-action" href="tel:${String(item.phone).replace(/[^0-9+]/g,'')}">Appeler</a>` : '';
    const maps = item.mapsUrl || item.google_maps_url ? `<a class="establishment-action" href="${esc(item.mapsUrl || item.google_maps_url)}" target="_blank" rel="noopener noreferrer">Itinéraire</a>` : '';
    const related = all.filter((p) => p.slug !== item.slug && p.district === item.district).slice(0, 4);
    root.innerHTML = `<section class="establishment-hero pharmacy-profile-hero"><div class="content-width"><nav class="establishment-breadcrumb" aria-label="Fil d’Ariane"><a href="index.html">Accueil</a><span>›</span><a href="annuaire.html">Annuaire</a><span>›</span><a href="pharmacies.html">Pharmacies</a><span>›</span><strong>${esc(item.name)}</strong></nav><div class="establishment-hero-grid"><div><p class="eyebrow">Pharmacie · ${esc(item.city || 'Kénitra')}</p><h1>${esc(item.name)}</h1><p class="establishment-subtitle">${esc(item.district || '')}</p><p class="establishment-address">${esc(item.address || '')}</p><div class="establishment-actions">${phone}${maps}</div></div></div></div></section><section class="establishment-body"><div class="content-width"><section class="establishment-contact"><p class="eyebrow">Informations pratiques</p><div class="establishment-contact-grid">${item.city ? `<p><strong>Ville</strong>${esc(item.city)}</p>` : ''}${item.district ? `<p><strong>Quartier</strong>${esc(item.district)}</p>` : ''}${item.address ? `<p><strong>Adresse</strong>${esc(item.address)}</p>` : ''}${item.phone ? `<p><strong>Téléphone</strong>${esc(item.phone)}</p>` : ''}${item.hours ? `<p><strong>Horaires</strong>${esc(item.hours)}</p>` : ''}</div></section><section class="establishment-secondary"><p class="eyebrow">Pharmacies de garde</p><p>La garde est un service séparé et varie selon les dates.</p><a href="pharmacies-de-garde.html">Voir les pharmacies de garde →</a></section><section class="establishment-related"><p class="eyebrow">À Kénitra</p><h2>Autres pharmacies à Kénitra</h2><div class="establishment-related-grid">${related.map((p) => `<a class="establishment-related-card" href="pharmacie.html?slug=${encodeURIComponent(p.slug)}"><span>${esc(p.district || 'Kénitra')}</span><strong>${esc(p.name)}</strong><small>${esc(p.address || '')}</small></a>`).join('')}</div></section><a class="back-directory" href="pharmacies.html">← Retour aux pharmacies</a></div></section>`;
  }).catch(notFound);
})();

(() => {
  const results = document.querySelector('#duty-results');
  if (!results) return;
  const meta = document.querySelector('#duty-meta');
  const status = document.querySelector('#duty-status');
  const english = document.documentElement.lang === 'en';
  const russian = document.documentElement.lang === 'ru';
  const arabic = document.documentElement.lang === 'ar';
  const phoneNumbers = (value) => String(value || '').split(/\s*[/,;|]\s*/).map((phone) => phone.replace(/[^0-9+]/g, '')).filter((phone) => /^\+?\d{8,15}$/.test(phone));
  const englishText = (value) => String(value || '').replace(/Calendrier des pharmacies de garde d'/g, 'On-call pharmacy schedule for ').replace(/Appelez toujours avant de vous déplacer\.?/g, 'Always call before travelling.').replace(/Garde 24h\/24/g, '24-hour duty').replace(/Garde de nuit/g, 'Night duty').replace(/Garde de jour/g, 'Day duty').replace(/Pharmacie de garde/g, 'On-call pharmacy').replace(/Conseil pharmaceutique/g, 'Pharmacy advice').replace(/Ordonnances/g, 'Prescriptions').replace(/A completer/gi, 'To be completed').replace(/Horaires à confirmer/g, 'Hours to be confirmed').replace(/Horaires à vérifier/g, 'Hours to be checked');
  const englishMonth = (value) => String(value || '').replace(/^Janvier/, 'January').replace(/^Février/, 'February').replace(/^Mars/, 'March').replace(/^Avril/, 'April').replace(/^Mai/, 'May').replace(/^Juin/, 'June').replace(/^Juillet/, 'July').replace(/^Août/, 'August').replace(/^Septembre/, 'September').replace(/^Octobre/, 'October').replace(/^Novembre/, 'November').replace(/^Décembre/, 'December');
  const render = (data, directory = [], today = '') => {
    const groups = [['day', english ? 'Day duty' : russian ? 'Дежурство днём' : arabic ? 'الحراسة النهارية' : 'Garde de jour'] , ['night', english ? 'Night duty' : russian ? 'Ночное дежурство' : arabic ? 'الحراسة الليلية' : 'Garde de nuit']].flatMap(([type, label]) => (data?.duty?.[type] || []).filter((pharmacy) => pharmacy.date === today).map((pharmacy) => ({ ...pharmacy, periodLabel: label, displayName: english ? pharmacy.nameEn || pharmacy.name : russian ? pharmacy.nameRu || pharmacy.name : arabic ? pharmacy.nameAr || pharmacy.name : pharmacy.name, displayDistrict: english ? pharmacy.districtEn || pharmacy.district : russian ? pharmacy.districtRu || pharmacy.district : arabic ? pharmacy.districtAr || pharmacy.district : pharmacy.district, displayAddress: english ? pharmacy.addressEn || pharmacy.address : russian ? pharmacy.addressRu || pharmacy.address : arabic ? pharmacy.addressAr || pharmacy.address : pharmacy.address })));
    if (meta) meta.textContent = [english ? englishMonth(data?.displayDateEn || data?.displayDate) : data?.displayDate, data?.source ? `${english ? 'Source: ' : russian ? 'Источник: ' : 'Source : '}${data.source}` : '', data?.updatedAt ? `${english ? 'Updated: ' : russian ? 'Обновлено: ' : 'Mise à jour : '}${new Date(data.updatedAt).toLocaleDateString(english ? 'en-GB' : russian ? 'ru-RU' : 'fr-FR')}` : ''].filter(Boolean).join(' · ');
    if (status) status.textContent = english ? englishText(data?.note) || 'Always call the pharmacy before travelling.' : russian ? 'Перед поездкой обязательно позвоните в аптеку.' : data?.note || 'Appelez toujours la pharmacie avant de vous déplacer.';
    results.replaceChildren();
    if (!groups.length) { results.innerHTML = `<div class="pharmacy-empty"><strong>${english ? 'No on-call pharmacy information is available for this period.' : russian ? 'На этот период нет доступной информации о дежурных аптеках.' : 'Aucune pharmacie de garde n’est disponible dans les données pour cette période.'}</strong><a href="pharmacies.html">${english ? 'View pharmacies' : russian ? 'Посмотреть аптеки' : 'Consulter l’annuaire des pharmacies'}</a><a href="urgences.html">${english ? '← Back to emergencies' : russian ? '← Вернуться к неотложной помощи' : '← Urgences à Kénitra'}</a></div>`; return; }
    groups.forEach((pharmacy) => { const card = document.createElement('article'); card.className = 'duty-card'; const permanent = directory.find((item) => item.id === pharmacy.directoryId || item.id === pharmacy.id); const phoneValue = pharmacy.phone || permanent?.phone; const addressValue = pharmacy.displayAddress || permanent?.address; const mapsValue = pharmacy.mapsUrl || pharmacy.google_maps_url || permanent?.mapsUrl || permanent?.google_maps_url || (addressValue ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([pharmacy.displayName || permanent?.name, addressValue, 'Kénitra'].filter(Boolean).join(', '))}` : ''); const phone = phoneNumbers(phoneValue).map((number) => `<a href="tel:${number}">${english ? 'Call' : russian ? 'Позвонить' : arabic ? 'اتصال' : 'Appeler'}</a>`).join(' '); const maps = mapsValue ? `<a href="${mapsValue}" target="_blank" rel="noopener noreferrer">${english ? 'Directions' : russian ? 'Маршрут' : arabic ? 'الاتجاهات' : 'Itinéraire'}</a>` : ''; const profile = permanent?.slug ? `<a href="pharmacie.html?slug=${encodeURIComponent(permanent.slug)}">${english ? 'View profile' : russian ? 'Профиль' : arabic ? 'الملف' : 'Voir la fiche'}</a>` : ''; card.innerHTML = `<div class="duty-card-head"><span>${pharmacy.periodLabel}</span><b class="duty-live-badge">${english ? 'On call today' : russian ? 'Дежурит сегодня' : arabic ? 'مناوبة اليوم' : 'De garde aujourd’hui'}</b></div><h3>${pharmacy.displayName || permanent?.name || ''}</h3>${pharmacy.hours ? `<p class="duty-hours">${english ? englishText(pharmacy.hours) : pharmacy.hours}</p>` : ''}${pharmacy.displayDistrict || permanent?.district ? `<p><strong>${english ? 'Area' : russian ? 'Район' : arabic ? 'الحي' : 'Quartier'}</strong>${pharmacy.displayDistrict || permanent.district}</p>` : ''}${addressValue ? `<p><strong>${english ? 'Address' : russian ? 'Адрес' : arabic ? 'العنوان' : 'Adresse'}</strong>${addressValue}</p>` : ''}${phoneValue ? `<p><strong>${english ? 'Phone' : russian ? 'Телефон' : arabic ? 'الهاتف' : 'Téléphone'}</strong>${phoneValue}</p>` : ''}<div class="duty-actions">${phone}${maps}${profile}</div>`; results.append(card); });
  };
  const moroccoToday = () => { const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Casablanca', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).reduce((o, p) => (o[p.type] = p.value, o), {}); return `${parts.year}-${parts.month}-${parts.day}`; };
  const loadForDate = async (date) => {
    const activeResponse = await fetch('/data/pharmacies-garde.json').catch(() => fetch('../data/pharmacies-garde.json'));
    if (activeResponse.ok) {
      const activeData = await activeResponse.json();
      if (activeData?.periodStart && activeData?.periodEnd && activeData.periodStart <= date && date <= activeData.periodEnd) return activeData;
    }
    return null;
  };
  const today = moroccoToday();
  Promise.all([loadForDate(today), fetch('/data/directory-index.json').catch(() => fetch('../data/directory-index.json')).then((r) => r.ok ? r.json() : ({ pharmacies: [] })).catch(() => ({ pharmacies: [] }))]).then(([data, directoryData]) => { if (!data) { const unavailable = english ? 'Duty not confirmed.' : russian ? 'Дежурство не подтверждено.' : 'Garde non confirmée.'; if (meta) meta.textContent = english ? 'No current duty period available.' : russian ? 'Нет доступного периода дежурства на сегодня.' : 'Aucune période disponible ne couvre la date actuelle.'; if (status) status.textContent = unavailable; results.innerHTML = `<div class="pharmacy-empty"><strong>${unavailable}</strong><a href="pharmacies.html">${english ? 'View pharmacies' : russian ? 'Посмотреть аптеки' : 'Consulter l’annuaire des pharmacies'}</a></div>`; return; } render(data, directoryData.pharmacies || [], today); }).catch(() => { if (status) status.textContent = english ? 'Duty not confirmed.' : russian ? 'Дежурство не подтверждено.' : 'Garde non confirmée.'; });
})();
