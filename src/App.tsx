import { useState, useEffect, useRef } from 'react'
import './App.css'

// ── Data ─────────────────────────────────────────────────────

const PRODUCTS = [
  {
    id: 'perfume-noir',
    category: 'Wewangian',
    name: 'Nuit Éternelle',
    desc: 'Perpaduan dalam dan menggoda antara oud hitam, mawar gelap, dan amber berasap.',
    price: 'Rp4.275.000',
    badge: 'Terlaris',
    image: '/product_perfume.png',
  },
  {
    id: 'handbag-luxe',
    category: 'Aksesori',
    name: 'Le Cuir Sacré',
    desc: 'Kulit full-grain dijahit tangan dengan pelapis hardware emas 18k.',
    price: 'Rp29.100.000',
    badge: 'Koleksi Baru',
    image: '/product_handbag.png',
  },
  {
    id: 'gown-atelier',
    category: 'Couture',
    name: 'Robe de Lumière',
    desc: 'Gaun malam dari sutra charmeuse dengan sulaman kristal Swarovski.',
    price: 'Rp63.000.000',
    badge: 'Edisi Terbatas',
    image: '/product_gown.png',
  },
]

const TESTIMONIALS = [
  {
    id: 'testimonial-1',
    quote: `LUMIÈRE mengubah cara saya memandang mode. Setiap karya adalah sebuah mahakarya — rasanya seperti mengenakan museum.`,
    name: 'Isabelle Fontaine',
    title: 'Direktur Kreatif, Paris',
    initial: 'I',
  },
  {
    id: 'testimonial-2',
    quote: `Keahlian pengerjaan mereka luar biasa. Anda bisa merasakan warisan puluhan tahun di setiap jahitan dan setiap detailnya.`,
    name: 'Arabella Singh',
    title: 'Editor Mode, Vogue',
    initial: 'A',
  },
  {
    id: 'testimonial-3',
    quote: `Nuit Éternelle adalah wewangian paling memukau yang pernah saya temukan. Aromanya bertahan berhari-hari dan selalu menarik perhatian.`,
    name: 'Celeste Morano',
    title: 'Kurator Gaya Hidup Mewah',
    initial: 'C',
  },
]

const MARQUEE_ITEMS = [
  'Haute Couture', 'Keahlian Pengrajin', 'Koleksi Eksklusif',
  'Kecantikan Abadi', 'Koleksi Baru', 'Dibuat Sesuai Pesanan',
  'Haute Couture', 'Keahlian Pengrajin', 'Koleksi Eksklusif',
  'Kecantikan Abadi', 'Koleksi Baru', 'Dibuat Sesuai Pesanan',
]

const NAV_LINKS = [
  { label: 'Koleksi', href: '#collections' },
  { label: 'Kisah Kami', href: '#story' },
  { label: 'Kecantikan', href: '#beauty' },
  { label: 'Atelier', href: '#atelier' },
]

// ── Navbar ────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav id="navbar" className={`navbar ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Navigasi utama">
      <div className="container">
        <div className="navbar__inner">
          <a href="#" className="navbar__logo" aria-label="Beranda LUMIÈRE">
            LUM<span>I</span>ÈRE
          </a>
          <ul className="navbar__nav" role="list">
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <a href={link.href} className="navbar__link">{link.label}</a>
              </li>
            ))}
          </ul>
          <a href="#collections" id="navbar-shop-cta" className="navbar__cta">
            Belanja Sekarang
          </a>
          <button
            className="navbar__hamburger"
            aria-label="Buka menu"
            aria-expanded="false"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  )
}

// ── Hero Section ──────────────────────────────────────────────

function Hero() {
  const bgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (bgRef.current) {
      bgRef.current.style.transform = 'scale(1)'
    }
  }, [])

  return (
    <section id="hero" className="hero" aria-label="Hero">
      <div className="hero__bg">
        <img
          ref={bgRef}
          src="/hero_fashion.png"
          alt=""
          role="presentation"
        />
      </div>

      <div className="container">
        <div className="hero__content">
          <div className="hero__eyebrow animate-in">
            <span className="hero__eyebrow-line" aria-hidden="true" />
            <span className="eyebrow">Maison LUMIÈRE · Est. 1976</span>
          </div>

          <h1 className="heading-xl hero__title animate-in animate-in-delay-1">
            Di Mana Kecantikan
            <em>Menjadi Legenda</em>
          </h1>

          <p className="hero__subtitle animate-in animate-in-delay-2">
            Temukan dunia haute couture, wewangian langka, dan aksesori buatan
            tangan yang tak tertandingi. Setiap kreasi adalah bukti lima
            puluh tahun seni Parisian.
          </p>

          <div className="hero__actions animate-in animate-in-delay-3">
            <a id="hero-explore-cta" href="#collections" className="btn-primary">
              Jelajahi Koleksi
              <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a id="hero-story-link" href="#story" className="btn-ghost">
              Kisah Kami
            </a>
          </div>
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <span>Gulir</span>
        <div className="scroll-dot" />
      </div>
    </section>
  )
}

// ── Marquee Strip ─────────────────────────────────────────────

function MarqueeStrip() {
  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        {MARQUEE_ITEMS.map((item, i) => (
          <div key={`${item}-${i}`} className="marquee-item">
            {item}
            <span className="marquee-dot" />
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Product Card ──────────────────────────────────────────────

interface Product {
  id: string
  category: string
  name: string
  desc: string
  price: string
  badge: string
  image: string
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article id={`product-${product.id}`} className="product-card">
      <div className="product-card__image-wrap" style={{ overflow: 'hidden' }}>
        <img
          className="product-card__image"
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
      </div>
      <span className="product-card__badge">{product.badge}</span>
      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__desc">{product.desc}</p>
        <div className="product-card__footer">
          <span className="product-card__price">{product.price}</span>
          <button
            id={`add-to-bag-${product.id}`}
            className="product-card__add"
            aria-label={`Tambahkan ${product.name} ke tas`}
          >
            +
          </button>
        </div>
      </div>
    </article>
  )
}

// ── Collections Section ───────────────────────────────────────

function Collections() {
  return (
    <section id="collections" className="collections section-padding">
      <div className="container">
        <header className="section-header animate-in">
          <p className="eyebrow">Koleksi Kami</p>
          <div className="gold-divider" />
          <h2 className="heading-lg">Dikurasi untuk yang Berselera Tinggi</h2>
          <p className="subheading" style={{ marginTop: '0.75rem' }}>
            Setiap karya, sebuah bab dalam kisah keanggunan yang tak berakhir
          </p>
        </header>

        <div className="collections__grid">
          {PRODUCTS.map((product, i) => (
            <div key={product.id} className={`animate-in animate-in-delay-${i + 1}`}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Brand Story Section ───────────────────────────────────────

function BrandStory() {
  return (
    <section id="story" className="story section-padding">
      <div className="container">
        <div className="story__inner">
          <div className="story__image-wrap animate-in">
            <img
              className="story__image"
              src="/brand_story.png"
              alt="Atelier LUMIÈRE — keahlian pengrajin di balik layar"
              loading="lazy"
            />
          </div>

          <div className="story__content animate-in animate-in-delay-2">
            <div>
              <p className="eyebrow">Maison Kami</p>
              <div className="gold-divider gold-divider--left" />
              <h2 className="heading-lg">Lima Puluh Tahun<br />Jiwa Parisian</h2>
            </div>

            <blockquote className="story__quote">
              "Mode bukan hanya tentang gaun. Mode ada di langit, di jalanan —
              mode berkaitan dengan gagasan, cara kita hidup,
              dan apa yang sedang terjadi."
            </blockquote>

            <p className="story__body">
              Didirikan pada 1976 oleh Élise Vaumont di jantung kota Paris, LUMIÈRE
              telah mendefinisikan kemewahan melalui pengendalian diri, presisi, dan
              dedikasi tak tergoyahkan pada keahlian. Setiap busana melewati
              lebih dari empat puluh tangan pengrajin sebelum menjadi milik Anda.
            </p>

            <div className="story__stats">
              <div className="stat">
                <span className="stat__number">50+</span>
                <span className="stat__label">Tahun warisan</span>
              </div>
              <div className="stat">
                <span className="stat__number">40+</span>
                <span className="stat__label">Tangan pengrajin</span>
              </div>
              <div className="stat">
                <span className="stat__number">12</span>
                <span className="stat__label">Koleksi tahunan</span>
              </div>
            </div>

            <a id="story-atelier-link" href="#atelier" className="btn-ghost" style={{ alignSelf: 'flex-start' }}>
              Kunjungi Atelier →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Testimonials Section ──────────────────────────────────────

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials section-padding">
      <div className="container">
        <header className="section-header animate-in">
          <p className="eyebrow">Kata Mereka</p>
          <div className="gold-divider" />
          <h2 className="heading-lg">Ungkapan Mereka yang Mengenakan Kami</h2>
        </header>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((t, i) => (
            <article
              key={t.id}
              id={t.id}
              className={`testimonial-card animate-in animate-in-delay-${i + 1}`}
            >
              <div className="testimonial-card__stars" aria-label="5 bintang">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j} className="star" aria-hidden="true">★</span>
                ))}
              </div>
              <blockquote className="testimonial-card__quote">"{t.quote}"</blockquote>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar" aria-hidden="true">
                  {t.initial}
                </div>
                <div>
                  <p className="testimonial-card__name">{t.name}</p>
                  <p className="testimonial-card__title">{t.title}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Newsletter Section ────────────────────────────────────────

function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <section id="newsletter" className="newsletter section-padding">
      <div className="container">
        <div className="newsletter__inner">
          <div className="animate-in">
            <p className="eyebrow">Tetap Terhubung</p>
            <div className="gold-divider gold-divider--left" />
            <h2 className="heading-md newsletter__heading">
              Dunia LUMIÈRE, Hadir untuk Anda
            </h2>
            <p className="newsletter__sub">
              Jadilah yang pertama menerima undangan pratinjau eksklusif,
              akses awal ke koleksi baru, dan inspirasi kecantikan pilihan
              langsung dari Paris.
            </p>
          </div>

          <div className="animate-in animate-in-delay-2">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--cream)', marginBottom: '0.5rem' }}>
                  Terima Kasih
                </p>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                  Anda telah terdaftar. Harapkan sesuatu yang indah segera.
                </p>
              </div>
            ) : (
              <form
                id="newsletter-form"
                className="newsletter__form"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="newsletter__input-wrap">
                  <input
                    id="newsletter-email"
                    className="newsletter__input"
                    type="email"
                    placeholder="Alamat email Anda"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    aria-label="Alamat email untuk newsletter"
                  />
                  <button
                    id="newsletter-submit"
                    type="submit"
                    className="newsletter__submit"
                  >
                    Daftar
                  </button>
                </div>
                <p className="newsletter__note">
                  Kami menghormati privasi Anda. Berhenti berlangganan kapan saja.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="footer" className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__top">
          <div>
            <p className="footer__brand-name">LUMIÈRE</p>
            <p className="footer__brand-tagline">
              Rumah Mode & Kecantikan,<br />
              Paris sejak 1976.
            </p>
            <div className="footer__social" role="list" aria-label="Social media">
              {[
                { id: 'social-instagram', label: 'Instagram', symbol: '◉' },
                { id: 'social-pinterest', label: 'Pinterest', symbol: '◈' },
                { id: 'social-tiktok', label: 'TikTok', symbol: '◆' },
              ].map(s => (
                <a
                  key={s.id}
                  id={s.id}
                  href="#"
                  className="social-icon"
                  aria-label={s.label}
                  role="listitem"
                >
                  {s.symbol}
                </a>
              ))}
            </div>
          </div>

          {[
            {
              title: 'Koleksi',
              links: ['Haute Couture', 'Siap Pakai', 'Aksesori', 'Wewangian', 'Kecantikan'],
            },
            {
              title: 'Maison',
              links: ['Kisah Kami', 'Atelier', 'Keahlian', 'Keberlanjutan', 'Pers'],
            },
            {
              title: 'Layanan Pelanggan',
              links: ['Pesanan Khusus', 'Panduan Ukuran', 'Pengiriman', 'Pengembalian', 'Kontak'],
            },
          ].map(col => (
            <div key={col.title}>
              <p className="footer__col-title">{col.title}</p>
              <ul className="footer__links" role="list">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="footer__link">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} Maison LUMIÈRE. Seluruh hak cipta dilindungi.
          </p>
          <nav className="footer__legal" aria-label="Tautan hukum">
            <a href="#">Kebijakan Privasi</a>
            <a href="#">Syarat Penggunaan</a>
            <a href="#">Pengaturan Cookie</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

// ── App ────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <MarqueeStrip />
        <Collections />
        <BrandStory />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}
