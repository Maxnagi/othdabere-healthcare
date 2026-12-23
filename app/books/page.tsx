"use client"

import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ScrollReveal from "@/components/ScrollReveal"
import Link from "next/link"

type Book = {
  num: number
  slug: string
  title: string
  subtitle: string
  tagline: string
  body: string[]
  discover?: string[]
  closing?: string
  image: string
  accent: string
  accentSoft: string
  amazonUrl?: string
}

const books: Book[] = [
  {
    num: 1,
    slug: "healing",
    title: "Healing",
    subtitle: "Healing Generational Trauma",
    tagline: "Your past does not have to determine your future.",
    body: [
      "Have you ever wondered why certain painful patterns seem to repeat from one generation to another? Have you struggled with emotional wounds, family brokenness, rejection, fear or experiences from the past that continue to affect your present?",
      "In HEALING: Healing Generational Trauma, Pastor Dorothy Ohenewa invites you on a journey of faith, healing, restoration and spiritual freedom. Drawing from her own experiences, Christian faith, pastoral ministry and professional background, she shares an encouraging message of hope for anyone who longs to break free from the chains of the past.",
    ],
    discover: [
      "How to break generational cycles and release inherited pain",
      "The power of faith in emotional and spiritual healing",
      "Practical steps for deliverance and inner freedom",
      "How to rebuild broken relationships and family bonds",
      "Walking in God's purpose, peace, and joy",
    ],
    closing: "Healing is possible. Freedom is available. A new beginning is within reach.",
    image: "/images/books/healing.png",
    accent: "#166534",
    accentSoft: "#DCFCE7",
    amazonUrl: "https://www.amazon.com/dp/B0HWYSZSFW",
  },
  {
    num: 2,
    slug: "unequally-yoked",
    title: "Unequally Yoked",
    subtitle: "The Importance of Being Equally Yoked as a Believer",
    tagline: "Love is powerful, but alignment is essential.",
    body: [
      "In a world that tells you to \u201cfollow your heart,\u201d God's Word calls believers to guard it with wisdom. Every relationship you enter carries spiritual weight \u2013 it will either pull you closer to your God-given destiny or quietly draw you away from your faith.",
      "In Unequally Yoked, Pastor Dorothy Ohenewa unpacks the timeless biblical principle of 2 Corinthians 6:14 with clarity, compassion, and spiritual authority. Whether you are single, dating, engaged, or mentoring others, this book will equip you to look beyond surface attraction and recognise the vital importance of spiritual unity.",
    ],
    discover: [
      "What it truly means to be \u201cequally yoked\u201d in modern relationships, friendships, and partnerships",
      "The hidden spiritual and emotional dangers of compromising your faith for companionship",
      "Practical signs to discern whether a relationship is aligned with God's purpose for your life",
      "How to heal, rebuild, and trust God's timing if you have previously walked an unequally yoked path",
      "Biblical prayers and foundational principles for building a Christ-centred marriage",
    ],
    closing: "Don't settle for a connection that costs you your spiritual peace.",
    image: "/images/books/unequally-yoked.png",
    accent: "#1E3A8A",
    accentSoft: "#DBEAFE",
    amazonUrl: "https://share.google/K90AFFPu6XBY4cDuQ",
  },
  {
    num: 3,
    slug: "betrayal-of-trust",
    title: "Betrayal of Trust",
    subtitle: "How God Meets You in the Pain of Broken Trust, Restores Your Identity, and Guides You Through Forgiveness and Wisdom Across Every Relationship",
    tagline: "When the person you trusted most shatters your heart, how do you pick up the pieces?",
    body: [
      "Betrayal is one of the deepest wounds the human soul can experience. Whether it comes from a spouse, a close friend, a family member, or a spiritual leader, broken trust leaves you questioning your worth, your judgment, and even God's presence in your pain.",
      "In Betrayal of Trust, Pastor Dorothy Ohenewa meets you right in the middle of the wreckage with compassion, biblical truth, and practical wisdom. Drawing from scripture and real-life spiritual insight, this book will guide you step-by-step from devastation to deliverance.",
    ],
    discover: [
      "Invite God into your deepest hurt without hiding your grief or anger",
      "Reclaim your true identity in Christ when betrayal makes you feel rejected or unworthy",
      "Walk the path of genuine forgiveness \u2013 releasing bitterness without excusing toxic behaviour",
      "Rebuild healthy boundaries and discernment across romantic, family, workplace, and ministry relationships",
    ],
    closing: "Walk in God's purpose. Live in His peace.",
    image: "/images/books/betrayal-of-trust.png",
    accent: "#14532D",
    accentSoft: "#FEF3C7",
    amazonUrl: "https://share.google/GSyQJvFAEYRJ0GiVF",
  },
  {
    num: 4,
    slug: "seen-known-unashamed",
    title: "Seen, Known, and Unashamed",
    subtitle: "Thriving as a Single Mother in the Body of Christ",
    tagline: "You are not a second-class citizen in the Kingdom of God\u2026",
    body: [
      "Discover how single motherhood is a sacred assignment where His strength shines brightest.",
    ],
    image: "/images/books/seen-known-unashamed.png",
    accent: "#701A75",
    accentSoft: "#FAE8FF",
  },
  {
    num: 5,
    slug: "dismantling-lack-of-faith",
    title: "Dismantling the \u201cLack of Faith\u201d Stigma",
    subtitle: "Finding Grace, Healing, and Freedom Beyond Spiritual Shame",
    tagline: "Are you tired of the quiet shame that says your struggle means you \u201clack faith\u201d?",
    body: [
      "This book is a compassionate, biblical guide to breaking free. Discover how true grace embraces your humanity, offers profound healing for spiritual exhaustion, and provides the freedom you need to thrive in your relationship with God.",
    ],
    image: "/images/books/dismantling-lack-of-faith.png",
    accent: "#581C87",
    accentSoft: "#F3E8FF",
  },
  {
    num: 6,
    slug: "before-you-say-i-do-again",
    title: "Before You Say \u201cI Do\u201d Again",
    subtitle: "Rebuilding Trust and Covenant in a Broken Culture",
    tagline: "Healing from relational trauma requires more than time \u2013 it requires truth.",
    body: [
      "In Before You Say \u201cI Do\u201d Again, Pastor Dorothy Ohenewa blends clinical wisdom with biblical grace to guide the broken-hearted from emotional wreckage to spiritual restoration.",
    ],
    image: "/images/books/before-you-say-i-do-again.png",
    accent: "#14532D",
    accentSoft: "#FEF9C3",
    amazonUrl: "https://amzn.eu/d/07dQIO2p",
  },
]

const bio = [
  "Pastor Dorothy Ohenewa is a UK-based minister, healthcare leader, entrepreneur, and humanitarian dedicated to healing broken lives and empowering communities.",
  "She is the Founder and Senior Pastor of Shelter of the Most High Global Ministry, a spiritual refuge established out of her personal testimony of overcoming deep adversity, betrayal, and loss through faith. In April 2022, she was formally ordained and graduated with First Class honours as the First Best Student at the Word of Faith Bible School Institute.",
  "Beyond the pulpit, Pastor Dorothy brings decades of leadership in healthcare, social services, and business. A registered nurse, social worker, and therapeutic counsellor, she holds a BSc from London South Bank University, a Level 5 qualification in Strategic Management and Project Management from London Metropolitan University, and postgraduate theological studies.",
  "She serves as the CEO of Othdabere Group of Companies and leads the Othdabere Fresh Start Foundation Worldwide, a charity supporting vulnerable children, families, widowers, and the unhoused.",
  "Through her writing, ministry, and humanitarian initiatives, Pastor Dorothy combines practical care with spiritual truth to help readers find restoration, resilience, and purpose.",
]

const font = "'Plus Jakarta Sans',sans-serif"
const serif = "'Cormorant Garamond',serif"
const gold = "#B8860B"

export default function BooksPage() {
  return (
    <>
      <Navbar />
      <style>{`
        .book-row { display: grid; grid-template-columns: 1fr 1.15fr; gap: 56px; align-items: center; }
        .book-row.flip > .book-img-col { order: 2; }
        .book-shelf { display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px; }
        .book-shelf a:hover img { transform: translateY(-6px) scale(1.03); }
        .bio-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 56px; align-items: flex-start; }
        @media (max-width: 960px) {
          .book-shelf { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 860px) {
          .book-row, .bio-grid { grid-template-columns: 1fr; gap: 32px; }
          .book-row.flip > .book-img-col { order: 0; }
        }
        @media (max-width: 520px) {
          .book-shelf { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>

      {/* Hero */}
      <section style={{ position: "relative", padding: "110px 0 80px", backgroundImage: "url('/images/hero-about.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="hero-overlay" style={{ position: "absolute", inset: 0 }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <ScrollReveal>
            <span className="section-label" style={{ marginBottom: 20, display: "inline-flex", background: "rgba(13,148,136,0.18)", border: "1px solid rgba(20,184,166,0.35)", color: "#5EEAD4" }}>
              📚 Books
            </span>
            <h1 style={{ fontFamily: serif, fontSize: "clamp(2.4rem,6vw,4.5rem)", fontWeight: 700, color: "white", lineHeight: 1.08, marginTop: 20, marginBottom: 20 }}>
              Books by Pastor <span className="text-shimmer">Dorothy Ohenewa</span>
            </h1>
            <p style={{ fontFamily: font, color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", maxWidth: 600, lineHeight: 1.72 }}>
              Writing on healing, faith, relationships and freedom – published through Amazon KDP.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Biography */}
      <section className="section-pad" style={{ background: "white" }}>
        <div className="container">
          <div className="bio-grid">
            <ScrollReveal direction="left">
              <div style={{ borderRadius: 28, overflow: "hidden", boxShadow: "0 24px 64px rgba(11,37,69,0.18)", aspectRatio: "3/4" }}>
                <img src="/images/founder.jpeg" alt="Pastor Dorothy Ohenewa" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
              </div>
              <div style={{ marginTop: 20, textAlign: "center", background: "linear-gradient(135deg,#0B2545,#163a6b)", borderRadius: 18, padding: "18px 22px" }}>
                <div style={{ fontFamily: serif, fontSize: "1.5rem", fontWeight: 700, color: "white" }}>Pastor Dorothy Ohenewa</div>
                <div style={{ fontFamily: font, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#FCD34D", marginTop: 6 }}>
                  Minister · Healthcare Leader · Entrepreneur · Humanitarian
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <span className="section-label" style={{ marginBottom: 16, display: "inline-flex" }}>✍️ About the Author</span>
              <h2 style={{ fontFamily: serif, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 700, color: "#0B2545", lineHeight: 1.18, marginTop: 16, marginBottom: 8 }}>
                Biography of Pastor Dorothy Ohenewa
              </h2>
              <div className="divider-teal" style={{ marginBottom: 24 }} />
              {bio.map((p, i) => (
                <p key={i} style={{ fontFamily: font, color: "#334155", fontSize: "0.95rem", lineHeight: 1.82, marginBottom: 16 }}>{p}</p>
              ))}
              <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: "1.6rem", fontWeight: 700, color: gold, marginTop: 20 }}>
                Healing Lives. Empowering Communities.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* The collection – shelf */}
      <section className="section-pad" style={{ background: "#F8FAFD" }}>
        <div className="container">
          <ScrollReveal style={{ textAlign: "center", marginBottom: 44 }}>
            <span className="section-label" style={{ marginBottom: 16, display: "inline-flex" }}>📖 The Collection</span>
            <h2 style={{ fontFamily: serif, fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, color: "#0B2545", marginTop: 16, marginBottom: 12 }}>
              Six Books
            </h2>
            <div className="divider-teal" style={{ margin: "0 auto" }} />
          </ScrollReveal>
          <div className="book-shelf">
            {books.map((b, i) => (
              <ScrollReveal key={b.slug} delay={i * 70}>
                <a href={`#${b.slug}`} style={{ display: "block", textDecoration: "none", textAlign: "center" }}>
                  <div style={{ background: "white", borderRadius: 16, padding: 10, border: "1.5px solid #E2E8F0", boxShadow: "0 6px 20px rgba(11,37,69,0.06)" }}>
                    <img src={b.image} alt={b.title} style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", borderRadius: 10, transition: "transform 0.35s ease" }} />
                  </div>
                  <div style={{ fontFamily: font, fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.12em", color: "#0D9488", marginTop: 12 }}>BOOK {b.num}</div>
                  <div style={{ fontFamily: serif, fontSize: "1.05rem", fontWeight: 700, color: "#0B2545", lineHeight: 1.2, marginTop: 4 }}>{b.title}</div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Book details */}
      {books.map((b, i) => (
        <section key={b.slug} id={b.slug} className="section-pad" style={{ background: i % 2 === 0 ? "white" : "#F8FAFD", scrollMarginTop: 170 }}>
          <div className="container">
            <div className={`book-row${i % 2 === 1 ? " flip" : ""}`}>
              <ScrollReveal direction={i % 2 === 1 ? "right" : "left"} className="book-img-col">
                <div style={{ borderRadius: 24, overflow: "hidden", boxShadow: "0 24px 64px rgba(11,37,69,0.16)", background: b.accentSoft }}>
                  <img src={b.image} alt={`${b.title} by Pastor Dorothy Ohenewa`} style={{ width: "100%", display: "block" }} />
                </div>
              </ScrollReveal>

              <ScrollReveal direction={i % 2 === 1 ? "left" : "right"}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: font, fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "7px 14px", borderRadius: 50, background: b.amazonUrl ? "#DCFCE7" : "#FEF3C7", color: b.amazonUrl ? "#166534" : "#92400E" }}>
                  Book {b.num} · {b.amazonUrl ? "Available now on Amazon" : "Coming soon on Amazon"}
                </span>
                <h2 style={{ fontFamily: serif, fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, color: b.accent, lineHeight: 1.1, marginTop: 18, marginBottom: 8, textTransform: "uppercase" }}>
                  {b.title}
                </h2>
                <p style={{ fontFamily: serif, fontSize: "1.25rem", fontWeight: 600, color: "#0B2545", lineHeight: 1.35, marginBottom: 16 }}>{b.subtitle}</p>
                <div style={{ width: 60, height: 3, borderRadius: 3, background: `linear-gradient(90deg,${gold},#FCD34D)`, marginBottom: 20 }} />
                <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: "1.3rem", fontWeight: 600, color: gold, lineHeight: 1.4, marginBottom: 16 }}>{b.tagline}</p>
                {b.body.map((p, j) => (
                  <p key={j} style={{ fontFamily: font, color: "#334155", fontSize: "0.94rem", lineHeight: 1.8, marginBottom: 14 }}>{p}</p>
                ))}

                {b.discover && (
                  <div style={{ background: b.accentSoft, borderRadius: 18, padding: "20px 22px", margin: "20px 0" }}>
                    <div style={{ fontFamily: font, fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: b.accent, marginBottom: 12 }}>
                      Inside this book, you will discover
                    </div>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                      {b.discover.map((d, j) => (
                        <li key={j} style={{ display: "flex", gap: 10, fontFamily: font, fontSize: "0.9rem", color: "#1E293B", lineHeight: 1.6, marginBottom: 8 }}>
                          <span style={{ color: gold, flexShrink: 0 }}>✦</span>{d}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {b.closing && (
                  <p style={{ fontFamily: font, fontWeight: 700, color: b.accent, fontSize: "0.95rem", marginBottom: 18 }}>{b.closing}</p>
                )}

                <p style={{ fontFamily: font, fontSize: "0.8rem", color: "#64748B", marginBottom: 20 }}>By Pastor Dorothy Ohenewa · Published through Amazon KDP</p>

                {b.amazonUrl ? (
                  <a href={b.amazonUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "linear-gradient(135deg,#F59E0B,#D97706)", color: "white", padding: "14px 28px", borderRadius: 50, fontFamily: font, fontWeight: 700, fontSize: "0.92rem", textDecoration: "none", boxShadow: "0 8px 24px rgba(217,119,6,0.35)" }}>
                    🛒 Buy on Amazon (Kindle)
                  </a>
                ) : (
                  <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "white", border: `1.5px solid ${b.accent}`, color: b.accent, padding: "13px 26px", borderRadius: 50, fontFamily: font, fontWeight: 700, fontSize: "0.9rem", textDecoration: "none" }}>
                    🔔 Tell me when it&apos;s available
                  </Link>
                )}
              </ScrollReveal>
            </div>
          </div>
        </section>
      ))}

      {/* Amazon note */}
      <section className="section-pad" style={{ background: "linear-gradient(135deg,#0B2545,#163a6b)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: 720 }}>
          <ScrollReveal>
            <span className="section-label" style={{ marginBottom: 16, display: "inline-flex", background: "rgba(245,158,11,0.15)", border: "1px solid rgba(252,211,77,0.35)", color: "#FCD34D" }}>Amazon KDP</span>
            <h2 style={{ fontFamily: serif, fontSize: "clamp(2rem,4vw,2.8rem)", fontWeight: 700, color: "white", marginTop: 16, marginBottom: 14 }}>Available on Amazon</h2>
            <p style={{ fontFamily: font, color: "rgba(255,255,255,0.78)", fontSize: "0.96rem", lineHeight: 1.8 }}>
              Pastor Dorothy&apos;s books are published through Amazon KDP. Where a title is already live, select &ldquo;Buy on Amazon&rdquo;; for the others, a link will appear here as soon as they launch.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  )
}
