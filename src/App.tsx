import { useState, useEffect, useRef } from 'react'
import './App.css'

// ── Data ─────────────────────────────────────────────────────

const PRODUCTS = [
  {
    id: 'perfume-noir',
    category: 'Fragrance',
    name: 'Nuit Éternelle',
    desc: 'A deep, seductive blend of black oud, dark rose, and smoked amber.',
    price: '$285',
    badge: 'Bestseller',
    image: '/product_perfume.png',
  },
  {
    id: 'handbag-luxe',
    category: 'Accessories',
    name: 'Le Cuir Sacré',
    desc: 'Hand-stitched full-grain leather with 18k gold-plated hardware.',
    price: '$1,940',
    badge: 'New Arrival',
    image: '/product_handbag.png',
  },
  {
    id: 'gown-atelier',
    category: 'Couture',
    name: 'Robe de Lumière',
    desc: 'Silk charmeuse evening gown with Swarovski crystal embroidery.',
    price: '$4,200',
    badge: 'Limited',
    image: '/product_gown.png',
  },
]

const TESTIMONIALS = [
  {
    id: 'testimonial-1',
    quote: `LUMIÈRE transformed the way I think about fashion. Each piece is a work of art — I feel like I'm wearing a museum.`,
    name: 'Isabelle Fontaine',
    title: 'Creative Director, Paris',
    initial: 'I',
  },
  {
    id: 'testimonial-2',
    quote: `The craftsmanship is extraordinary. You can feel the decades of heritage in every stitch and every detail.`,
    name: 'Arabella Singh',
    title: 'Fashion Editor, Vogue',
    initial: 'A',
  },
  {
    id: 'testimonial-3',
    quote: `Nuit Éternelle is the most captivating fragrance I've ever encountered. It lingers for days and turns heads everywhere.`,
    name: 'Celeste Morano',
    title: 'Luxury Lifestyle Curator',
    initial: 'C',
  },
]

const MARQUEE_ITEMS = [
  'Haute Couture', 'Artisan Craftsmanship', 'Exclusive Collections',
  'Timeless Beauty', 'New Arrivals', 'Made to Measure',
  'Haute Couture', 'Artisan Craftsmanship', 'Exclusive Collections',
  'Timeless Beauty', 'New Arrivals', 'Made to Measure',
]

const NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Our Story', href: '#story' },
  { label: 'Beauty', href: '#beauty' },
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
    <nav id="navbar" className={`navbar ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="container">
        <div className="navbar__inner">
          <a href="#" className="navbar__logo" aria-label="LUMIÈRE home">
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
            Shop Now
          </a>
          <button
            className="navbar__hamburger"
            aria-label="Open menu"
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
            Where Beauty
            <em>Becomes Legend</em>
          </h1>

          <p className="hero__subtitle animate-in animate-in-delay-2">
            Discover an unparalleled world of haute couture, rare fragrances,
            and handcrafted accessories. Each creation is a testament to
            fifty years of Parisian artistry.
          </p>

          <div className="hero__actions animate-in animate-in-delay-3">
            <a id="hero-explore-cta" href="#collections" className="btn-primary">
              Explore Collections
              <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a id="hero-story-link" href="#story" className="btn-ghost">
              Our Story
            </a>
          </div>
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <span>Scroll</span>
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
            aria-label={`Add ${product.name} to bag`}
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
          <p className="eyebrow">The Collection</p>
          <div className="gold-divider" />
          <h2 className="heading-lg">Curated for the Discerning</h2>
          <p className="subheading" style={{ marginTop: '0.75rem' }}>
            Each piece, a chapter in an ongoing story of elegance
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
              alt="LUMIÈRE atelier — artisan craftsmanship behind the scenes"
              loading="lazy"
            />
          </div>

          <div className="story__content animate-in animate-in-delay-2">
            <div>
              <p className="eyebrow">Our Maison</p>
              <div className="gold-divider gold-divider--left" />
              <h2 className="heading-lg">Fifty Years of<br />Parisian Soul</h2>
            </div>

            <blockquote className="story__quote">
              "Fashion is not something that exists in dresses only.
              Fashion is in the sky, in the street — fashion has to do
              with ideas, the way we live, what is happening."
            </blockquote>

            <p className="story__body">
              Founded in 1976 by Élise Vaumont in the heart of Paris, LUMIÈRE
              has defined luxury through restraint, precision, and an
              unwavering devotion to the craft. Each garment passes through
              the hands of over forty artisans before it becomes yours.
            </p>

            <div className="story__stats">
              <div className="stat">
                <span className="stat__number">50+</span>
                <span className="stat__label">Years of heritage</span>
              </div>
              <div className="stat">
                <span className="stat__number">40+</span>
                <span className="stat__label">Artisan hands</span>
              </div>
              <div className="stat">
                <span className="stat__number">12</span>
                <span className="stat__label">Annual collections</span>
              </div>
            </div>

            <a id="story-atelier-link" href="#atelier" className="btn-ghost" style={{ alignSelf: 'flex-start' }}>
              Visit the Atelier →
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
          <p className="eyebrow">What They Say</p>
          <div className="gold-divider" />
          <h2 className="heading-lg">Words of Those Who Wear Us</h2>
        </header>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((t, i) => (
            <article
              key={t.id}
              id={t.id}
              className={`testimonial-card animate-in animate-in-delay-${i + 1}`}
            >
              <div className="testimonial-card__stars" aria-label="5 stars">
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
            <p className="eyebrow">Stay in the Know</p>
            <div className="gold-divider gold-divider--left" />
            <h2 className="heading-md newsletter__heading">
              The World of LUMIÈRE, Delivered
            </h2>
            <p className="newsletter__sub">
              Be the first to receive invitations to private previews,
              early access to new collections, and curated beauty
              dispatches from Paris.
            </p>
          </div>

          <div className="animate-in animate-in-delay-2">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--cream)', marginBottom: '0.5rem' }}>
                  Merci
                </p>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                  You're on the list. Expect something beautiful soon.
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
                    placeholder="Your email address"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    aria-label="Email address for newsletter"
                  />
                  <button
                    id="newsletter-submit"
                    type="submit"
                    className="newsletter__submit"
                  >
                    Subscribe
                  </button>
                </div>
                <p className="newsletter__note">
                  We respect your privacy. Unsubscribe at any time.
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
              The House of Fashion & Beauty,<br />
              Paris since 1976.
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
              title: 'Collections',
              links: ['Haute Couture', 'Ready-to-Wear', 'Accessories', 'Fragrances', 'Beauty'],
            },
            {
              title: 'Maison',
              links: ['Our Story', 'The Atelier', 'Craftsmanship', 'Sustainability', 'Press'],
            },
            {
              title: 'Client Services',
              links: ['Bespoke Orders', 'Size Guide', 'Delivery', 'Returns', 'Contact'],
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
            © {year} Maison LUMIÈRE. All rights reserved.
          </p>
          <nav className="footer__legal" aria-label="Legal links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Cookie Settings</a>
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
