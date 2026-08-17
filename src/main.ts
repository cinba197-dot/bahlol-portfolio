import './style.css';

interface Thumbnail {
  id: number;
  src: string;
  title: string;
  categoryKey: string;
  categoryLabel: string;
}

const thumbnails: Thumbnail[] = [
  {
    id: 1,
    src: '/thumbnails/horror-mountain.jpg',
    title: 'ما الذي طاردهم حتى الموت؟',
    categoryKey: 'horror',
    categoryLabel: 'رعب | Horror',
  },
  {
    id: 2,
    src: '/thumbnails/sara-law.jpg',
    title: 'قانون ساره',
    categoryKey: 'drama',
    categoryLabel: 'جريمة | Drama',
  },
  {
    id: 3,
    src: '/thumbnails/mora-case.jpg',
    title: 'اختفت... بدون أثر!',
    categoryKey: 'drama',
    categoryLabel: 'غموض | Drama',
  },
  {
    id: 4,
    src: '/thumbnails/horror-video.jpg',
    title: 'هذا... لا يفترض أن يحدث',
    categoryKey: 'horror',
    categoryLabel: 'رعب | Horror',
  },
  {
    id: 5,
    src: '/thumbnails/anna-case.jpg',
    title: 'ماذا حصل لـ ANNA',
    categoryKey: 'drama',
    categoryLabel: 'تحقيق | Drama',
  },
  {
    id: 6,
    src: '/thumbnails/3ifrit-nora.jpg',
    title: 'عفريت نورا',
    categoryKey: 'horror',
    categoryLabel: 'قصص رعب | Horror',
  },
  {
    id: 7,
    src: '/thumbnails/thumb1.jpg',
    title: 'رعب وادي كونيتيكت',
    categoryKey: 'horror',
    categoryLabel: 'رعب | Horror',
  },
  {
    id: 8,
    src: '/thumbnails/thumb2.jpg',
    title: 'فلوغ جديد #vlog',
    categoryKey: 'vlog',
    categoryLabel: 'فلوغ | Vlog',
  },
  {
    id: 9,
    src: '/thumbnails/thumb3.jpg',
    title: 'غموض وأسرار',
    categoryKey: 'horror',
    categoryLabel: 'غموض | Horror',
  },
  {
    id: 10,
    src: '/thumbnails/thumb4.jpg',
    title: 'تحقيق جنائي',
    categoryKey: 'drama',
    categoryLabel: 'جريمة | Drama',
  },
  {
    id: 11,
    src: '/thumbnails/thumb5.jpg',
    title: 'قصة رعب حقيقية',
    categoryKey: 'horror',
    categoryLabel: 'رعب | Horror',
  },
  {
    id: 12,
    src: '/thumbnails/thumb6.jpg',
    title: 'فيديو كوميدي',
    categoryKey: 'comedy',
    categoryLabel: 'كوميديا | Comedy',
  },
  {
    id: 13,
    src: '/thumbnails/thumb7.jpg',
    title: 'يوميات جديدة',
    categoryKey: 'vlog',
    categoryLabel: 'فلوغ | Vlog',
  },
  {
    id: 14,
    src: '/thumbnails/thumb8.jpg',
    title: 'تحدي جديد',
    categoryKey: 'comedy',
    categoryLabel: 'كوميديا | Comedy',
  },
  {
    id: 15,
    src: '/thumbnails/thumb9.jpg',
    title: 'وثائقي خاص',
    categoryKey: 'drama',
    categoryLabel: 'وثائقي | Drama',
  },
];

let activeFilter = 'all';

function render() {
  const filtered =
    activeFilter === 'all'
      ? thumbnails
      : thumbnails.filter((t) => t.categoryKey === activeFilter);

  const app = document.querySelector<HTMLDivElement>('#app')!;

  app.innerHTML = `
    <div class="container">
      <!-- Navbar -->
      <nav class="navbar">
        <div class="nav-logo">BAHLOL<span>.</span></div>
        <a href="#contact" class="btn-contact">تواصل معي</a>
      </nav>

      <!-- Hero Section -->
      <section class="hero">
        <img src="/profile.jpg" alt="BAHLOL" class="hero-avatar" />
        <h1 class="hero-title">مصمم مصغرات CTR عالية</h1>
        <p class="hero-subtitle">متخصص في تصميم الصور المصغرة لليوتيوب (رعب، غموض، وثائقيات وكوميديا)</p>
        <div class="stats-grid">
          <div class="stat-item">
            <h3>+100</h3>
            <p>صورة مصممة</p>
          </div>
          <div class="stat-item">
            <h3>+15%</h3>
            <p>زيادة نسبة CTR</p>
          </div>
          <div class="stat-item">
            <h3>100%</h3>
            <p>رضا العملاء</p>
          </div>
        </div>
      </section>

      <!-- Portfolio Section -->
      <section>
        <div class="filter-tabs">
          <button class="filter-btn ${
            activeFilter === 'all' ? 'active' : ''
          }" data-category="all">الكل</button>
          <button class="filter-btn ${
            activeFilter === 'horror' ? 'active' : ''
          }" data-category="horror">رعب وغموض</button>
          <button class="filter-btn ${
            activeFilter === 'drama' ? 'active' : ''
          }" data-category="drama">جرائم وتحقيق</button>
          <button class="filter-btn ${
            activeFilter === 'comedy' ? 'active' : ''
          }" data-category="comedy">كوميديا</button>
          <button class="filter-btn ${
            activeFilter === 'vlog' ? 'active' : ''
          }" data-category="vlog">فلوغات</button>
        </div>

        <div class="thumbnails-grid">
          ${filtered
            .map(
              (item) => `
            <div class="thumb-card" data-src="${item.src}">
              <div class="img-wrapper">
                <img src="${item.src}" alt="${item.title}" />
                <div class="thumb-overlay">معاينة الصورة</div>
              </div>
              <div class="thumb-info">
                <span class="thumb-category">${item.categoryLabel}</span>
                <h3 class="thumb-title">${item.title}</h3>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </section>

      <!-- Contact Section -->
      <section id="contact" class="contact-section">
        <h2 class="contact-title">جاهز لنصمم معاً؟</h2>
        <p class="contact-subtitle">تواصل معي عبر إحدى الوسائل التالية:</p>
        
        <div class="contact-cards">
          <a href="https://wa.me/212664065679" target="_blank" class="contact-card whatsapp">
            <span class="icon">💬</span>
            <span>واتساب | 0664065679</span>
          </a>

          <a href="https://instagram.com/bel.art.de" target="_blank" class="contact-card instagram">
            <span class="icon">📸</span>
            <span>انستغرام | @bel.art.de</span>
          </a>

          <a href="mailto:bahlolforb1@gmail.com" class="contact-card email">
            <span class="icon">✉️</span>
            <span>إيميل | bahlolforb1@gmail.com</span>
          </a>
        </div>
      </section>

      <!-- Lightbox Modal -->
      <div class="lightbox" id="lightbox">
        <span class="lightbox-close" id="lightbox-close">&times;</span>
        <img class="lightbox-img" id="lightbox-img" src="" alt="Preview" />
      </div>
    </div>
  `;

  attachEvents();
}

function attachEvents() {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      activeFilter = target.getAttribute('data-category') || 'all';
      render();
    });
  });

  const lightbox = document.getElementById('lightbox')!;
  const lightboxImg = document.getElementById(
    'lightbox-img'
  ) as HTMLImageElement;
  const closeBtn = document.getElementById('lightbox-close')!;

  document.querySelectorAll('.thumb-card').forEach((card) => {
    card.addEventListener('click', () => {
      const src = card.getAttribute('data-src');
      if (src) {
        lightboxImg.src = src;
        lightbox.classList.add('active');
      }
    });
  });

  closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
    }
  });
}

render();