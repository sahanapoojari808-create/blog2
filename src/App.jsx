import { useState } from "react";

// ─── Google Fonts (injected) ───────────────────────────────────────────────
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
    :root {
      --ink: #0f0e0d;
      --paper: #faf8f4;
      --cream: #f2ede4;
      --accent: #c84b2f;
      --accent2: #2a6b5e;
      --muted: #7a746b;
      --border: #e0d9ce;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: var(--paper); font-family: 'DM Sans', sans-serif; color: var(--ink); }
    h1,h2,h3,h4 { font-family: 'Playfair Display', serif; }
    a { text-decoration: none; color: inherit; }
    img { display: block; max-width: 100%; }

    /* scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--cream); }
    ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 3px; }

    /* animations */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .fade-up { animation: fadeUp 0.55s ease both; }
    .fade-up-1 { animation-delay: 0.05s; }
    .fade-up-2 { animation-delay: 0.15s; }
    .fade-up-3 { animation-delay: 0.25s; }
    .fade-up-4 { animation-delay: 0.35s; }

    /* card hover */
    .post-card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
    .post-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,0.10); }

    /* category pill */
    .pill { display: inline-block; padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; cursor: pointer; transition: all 0.2s; border: 1.5px solid transparent; }
    .pill-active { background: var(--accent); color: #fff; }
    .pill-inactive { background: var(--cream); color: var(--muted); border-color: var(--border); }
    .pill-inactive:hover { border-color: var(--accent); color: var(--accent); }

    /* nav */
    nav { position: sticky; top: 0; z-index: 100; background: rgba(250,248,244,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); }

    /* hero */
    .hero-bg {
      background: linear-gradient(135deg, #0f0e0d 0%, #1e2d2b 100%);
      position: relative; overflow: hidden;
    }
    .hero-bg::before {
      content: '';
      position: absolute; inset: 0;
      background: radial-gradient(ellipse at 70% 50%, rgba(200,75,47,0.25) 0%, transparent 60%);
    }
    .hero-tag { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 600; }

    /* article body */
    .article-body p { margin-bottom: 1.4em; line-height: 1.85; }
    .article-body h2 { font-size: 1.6rem; margin: 2em 0 0.7em; }
    .article-body blockquote { border-left: 3px solid var(--accent); padding-left: 1.2em; color: var(--muted); font-style: italic; margin: 1.5em 0; }

    /* form */
    input, textarea, select {
      width: 100%; padding: 12px 14px; border: 1.5px solid var(--border);
      background: var(--cream); border-radius: 6px; font-family: 'DM Sans', sans-serif;
      font-size: 15px; outline: none; transition: border-color 0.2s;
    }
    input:focus, textarea:focus, select:focus { border-color: var(--accent); }
    label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 6px; letter-spacing: 0.02em; }

    /* btn */
    .btn-primary { background: var(--accent); color: #fff; border: none; padding: 13px 28px; border-radius: 6px; font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 15px; cursor: pointer; transition: background 0.2s, transform 0.15s; }
    .btn-primary:hover { background: #a83823; transform: translateY(-1px); }
    .btn-outline { background: transparent; color: var(--ink); border: 1.5px solid var(--ink); padding: 11px 24px; border-radius: 6px; font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 14px; cursor: pointer; transition: all 0.2s; }
    .btn-outline:hover { background: var(--ink); color: var(--paper); }

    /* divider */
    .serif-divider { font-family: 'Playfair Display', serif; font-style: italic; color: var(--muted); font-size: 1.5rem; text-align: center; margin: 0 12px; }

    /* grid responsive */
    .post-grid { display: grid; gap: 28px; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }
    .author-grid { display: grid; gap: 20px; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }

    /* search bar */
    .search-wrap { position: relative; }
    .search-wrap input { padding-left: 42px; }
    .search-icon { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); color: var(--muted); pointer-events: none; }

    /* footer */
    footer { background: var(--ink); color: rgba(255,255,255,0.75); }
    footer a:hover { color: var(--accent); }

    @media (max-width: 640px) {
      .hero-title { font-size: 2.2rem !important; }
      .post-grid { grid-template-columns: 1fr; }
    }
  `}</style>
);

// ─── DATA ──────────────────────────────────────────────────────────────────
const AUTHORS = [
  { id: 1, name: "Arjun Mehta", role: "Tech & Culture", bio: "Software engineer turned writer. I explore the intersection of code, culture, and creativity. Based in Bengaluru.", avatar: "https://api.dicebear.com/7.x/personas/svg?seed=arjun&backgroundColor=b6e3f4", posts: [1, 3, 6] },
  { id: 2, name: "Priya Nair", role: "Design & Lifestyle", bio: "UX designer by day, essayist by night. Obsessed with how design shapes human experience.", avatar: "https://api.dicebear.com/7.x/personas/svg?seed=priya&backgroundColor=ffd5dc", posts: [2, 5] },
  { id: 3, name: "Rohan Das", role: "Science & Philosophy", bio: "PhD dropout, full-time curious person. I write long-form pieces on science, ethics, and the future.", avatar: "https://api.dicebear.com/7.x/personas/svg?seed=rohan&backgroundColor=c0aede", posts: [4, 7] },
];

const CATEGORIES = ["All", "Technology", "Design", "Science", "Culture", "Philosophy", "Lifestyle"];

const POSTS = [
  {
    id: 1, title: "The Quiet Revolution of Local-First Software", category: "Technology",
    author: 1, date: "Apr 12, 2026", readTime: "6 min",
    excerpt: "Why the next wave of apps will store your data on your device — and what that means for privacy, speed, and ownership.",
    cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    tags: ["Tech", "Privacy", "Software"],
    body: `<p>For most of the last decade, the dominant paradigm in software has been the cloud. Your notes, your photos, your work — all of it lives on servers you don't own, managed by companies whose incentives don't always align with yours.</p><h2>What is Local-First?</h2><p>Local-first software is a set of principles that prioritize keeping data on the user's device. Apps should work offline by default, sync when a connection is available, and never hold your data hostage.</p><blockquote>"Your data is yours. The app is just a tool."</blockquote><p>Projects like Obsidian, Linear, and Figma have started moving in this direction — and users are responding enthusiastically. The performance alone is transformative. No more loading spinners for basic operations.</p><p>The technical foundation is also maturing. CRDTs (Conflict-free Replicated Data Types) solve the thorny problem of merging changes from multiple devices without a central server. Libraries like Automerge and Yjs are making this accessible to everyday developers.</p>`
  },
  {
    id: 2, title: "Designing for Stillness: Why Less Is Finally Winning", category: "Design",
    author: 2, date: "Apr 8, 2026", readTime: "5 min",
    excerpt: "In an era of infinite scroll and dopamine loops, a quiet counter-movement is emerging: design that respects your attention.",
    cover: "https://images.unsplash.com/photo-1483058712412-4245e9b90334?w=800&q=80",
    tags: ["Design", "UX", "Minimalism"],
    body: `<p>I've been designing digital products for eight years. And for most of that time, my metrics were engagement, retention, time-on-site. More was better. Always more.</p><h2>The Attention Economy's Hangover</h2><p>We're living through a reckoning. Users are exhausted. The products that are winning in 2026 aren't the ones with the most features — they're the ones that get out of the way.</p><blockquote>"Good design is as little design as possible." — Dieter Rams</blockquote><p>Consider the resurgence of plain-text editors, monochrome interfaces, and apps that deliberately limit notifications. There's a market for software that respects you.</p><p>The business case is becoming clearer too. Calm apps have better retention in the long run. Users who feel respected come back, and they recommend the product to others.</p>`
  },
  {
    id: 3, title: "Why Every Developer Should Learn Some Linguistics", category: "Culture",
    author: 1, date: "Apr 3, 2026", readTime: "7 min",
    excerpt: "Language shapes thought. The Sapir-Whorf hypothesis has more implications for programming than most coders realize.",
    cover: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
    tags: ["Culture", "Programming", "Language"],
    body: `<p>There's a question I return to often: does the programming language you use shape how you think about problems? Not just syntactically — but fundamentally?</p><h2>The Sapir-Whorf Connection</h2><p>The Sapir-Whorf hypothesis posits that the language you speak influences (or even determines) the thoughts you can think. In its strong form, it's largely discredited. But in its weak form — that language influences thought — the evidence is compelling.</p><blockquote>"The limits of my language mean the limits of my world." — Wittgenstein</blockquote><p>Consider the difference between thinking in Python, Haskell, and Prolog. Each forces you to decompose problems differently. Functional programmers naturally reach for immutability and composition. Logic programmers think in terms of constraints and unification.</p>`
  },
  {
    id: 4, title: "The Fermi Paradox is Getting Weirder", category: "Science",
    author: 3, date: "Mar 28, 2026", readTime: "9 min",
    excerpt: "New data from the James Webb Telescope and updated Drake Equation estimates are making the Great Silence stranger than ever.",
    cover: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=800&q=80",
    tags: ["Science", "Astronomy", "Philosophy"],
    body: `<p>In 1950, Enrico Fermi sat down to lunch with colleagues and asked a deceptively simple question: if intelligent life is common in the universe, where is everybody?</p><h2>The Updated Drake Equation</h2><p>Recent estimates using James Webb data have significantly revised upward the number of potentially habitable planets. We now believe there may be billions of Earth-like worlds in our galaxy alone. And yet — silence.</p><blockquote>"Two possibilities exist: either we are alone in the universe, or we are not. Both are equally terrifying." — Arthur C. Clarke</blockquote><p>The "dark forest" hypothesis — that civilizations hide to avoid predation — is gaining traction among astrobiologists. But it's not the only explanation. The simulation hypothesis, the berserker hypothesis, and simple statistical bad luck all remain on the table.</p>`
  },
  {
    id: 5, title: "Morning Routines Are Overrated. Here's What Actually Works.", category: "Lifestyle",
    author: 2, date: "Mar 22, 2026", readTime: "4 min",
    excerpt: "The productivity industry sold us a lie. The best routine is the one that fits your chronotype, your season, and your life.",
    cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    tags: ["Lifestyle", "Productivity", "Health"],
    body: `<p>I spent two years chasing the perfect morning routine. 5am wake-ups, cold showers, journaling, meditation, exercise — all before 8am. I was miserable and mildly productive.</p><h2>Chronotypes Are Real</h2><p>The science is unambiguous: roughly 20% of people are genuine "morning types," 20% are evening types, and the rest fall somewhere in between. Forcing a night owl into a lark's schedule doesn't make them more productive — it just makes them worse at being themselves.</p><blockquote>"The early bird catches the worm. The late bird avoids the crowd."</blockquote><p>The best routine I've found is embarrassingly simple: protect your peak cognitive hours for deep work, schedule meetings and admin for your off-peak hours, and stop optimizing everything else.</p>`
  },
  {
    id: 6, title: "AI is a Mirror, Not a Mind", category: "Philosophy",
    author: 1, date: "Mar 15, 2026", readTime: "8 min",
    excerpt: "What does it mean to have a conversation with something that has no inner life? A philosophical look at LLMs and the nature of meaning.",
    cover: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    tags: ["Philosophy", "AI", "Technology"],
    body: `<p>I've been using large language models daily for two years now. And I keep returning to one nagging question: what exactly am I talking to?</p><h2>The Chinese Room, Revisited</h2><p>John Searle's Chinese Room argument — that symbol manipulation without understanding isn't real cognition — feels more relevant than ever. LLMs produce coherent, contextually appropriate responses. But is there anything it is like to be an LLM?</p><blockquote>"We ask machines to tell us who we are, and we're surprised when they answer."</blockquote><p>The mirror metaphor feels apt. When I talk to an LLM, I'm not encountering a mind — I'm seeing a reflection of the vast corpus of human thought that trained it. My questions come back shaped by millions of other human voices.</p>`
  },
  {
    id: 7, title: "The Case for Slowness in a Fast World", category: "Philosophy",
    author: 3, date: "Mar 8, 2026", readTime: "6 min",
    excerpt: "Speed is worshipped. But the most important things — understanding, trust, craft — all require time. A philosophical defence of slow.",
    cover: "https://images.unsplash.com/photo-1473177104440-ffee2f376098?w=800&q=80",
    tags: ["Philosophy", "Culture", "Lifestyle"],
    body: `<p>We live in an age that idolizes velocity. Fast shipping, fast food, fast fashion, fast thinking. The measure of a good product is how quickly it can be built; the measure of a good decision is how quickly it can be made.</p><h2>What Speed Costs Us</h2><p>The philosopher Albert Borgman wrote about "hypergoods" — the things that can only be achieved slowly, that are destroyed by acceleration. Deep friendship. Genuine expertise. Aesthetic mastery. A meaningful life.</p><blockquote>"Wisely and slow. They stumble that run fast." — Shakespeare</blockquote><p>The Slow Movement — which began with food but has spread to cities, parenting, and work — is not anti-technology. It's pro-intentionality. The question isn't how fast you can go, but whether speed serves the thing you're actually trying to do.</p>`
  },
];

// ─── COMPONENTS ────────────────────────────────────────────────────────────

function Navbar({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Blog", id: "blog" },
    { label: "Categories", id: "categories" },
    { label: "Authors", id: "authors" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];
  return (
    <nav>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        {/* Logo */}
        <div onClick={() => setPage("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: "var(--accent)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 900, lineHeight: 1 }}>B</span>
          </div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, letterSpacing: "-0.01em" }}>The Brief</span>
        </div>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="desktop-nav">
          {navLinks.map(l => (
            <button key={l.id} onClick={() => { setPage(l.id); setMenuOpen(false); }}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 500, fontFamily: "'DM Sans', sans-serif", color: page === l.id ? "var(--accent)" : "var(--ink)", borderBottom: page === l.id ? "2px solid var(--accent)" : "2px solid transparent", paddingBottom: 2, transition: "color 0.2s" }}>
              {l.label}
            </button>
          ))}
        </div>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", fontSize: 22 }} className="hamburger">☰</button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ padding: "12px 24px 16px", borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 12 }}>
          {navLinks.map(l => (
            <button key={l.id} onClick={() => { setPage(l.id); setMenuOpen(false); }}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: 16, fontWeight: 500, fontFamily: "'DM Sans', sans-serif", color: page === l.id ? "var(--accent)" : "var(--ink)", textAlign: "left" }}>
              {l.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}

function PostCard({ post, onClick }) {
  const author = AUTHORS.find(a => a.id === post.author);
  return (
    <div className="post-card" onClick={() => onClick(post)}
      style={{ background: "#fff", borderRadius: 10, overflow: "hidden", border: "1px solid var(--border)", cursor: "pointer" }}>
      <div style={{ height: 200, overflow: "hidden" }}>
        <img src={post.cover} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
          onMouseEnter={e => e.target.style.transform = "scale(1.04)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"} />
      </div>
      <div style={{ padding: "20px 22px 22px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <span className="pill pill-active" style={{ fontSize: 11 }}>{post.category}</span>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>{post.readTime} read</span>
        </div>
        <h3 style={{ fontSize: "1.1rem", lineHeight: 1.4, marginBottom: 10 }}>{post.title}</h3>
        <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.65, marginBottom: 16 }}>{post.excerpt}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img src={author.avatar} alt={author.name} style={{ width: 32, height: 32, borderRadius: "50%", border: "2px solid var(--border)" }} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{author.name}</div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>{post.date}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAGES ─────────────────────────────────────────────────────────────────

function HomePage({ setPage, setCurrentPost }) {
  const featured = POSTS[0];
  const recent = POSTS.slice(1, 4);
  const featuredAuthor = AUTHORS.find(a => a.id === featured.author);

  return (
    <div>
      {/* Hero */}
      <div className="hero-bg fade-up">
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px 72px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
          <div style={{ color: "#fff" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
              <div style={{ width: 28, height: 2, background: "var(--accent)" }} />
              <span className="hero-tag" style={{ color: "rgba(255,255,255,0.6)" }}>Featured Story</span>
            </div>
            <h1 className="hero-title" style={{ fontSize: "2.8rem", lineHeight: 1.2, marginBottom: 18, fontWeight: 900 }}>{featured.title}</h1>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, lineHeight: 1.7, marginBottom: 28 }}>{featured.excerpt}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
              <img src={featuredAuthor.avatar} alt={featuredAuthor.name} style={{ width: 40, height: 40, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.3)" }} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>{featuredAuthor.name}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{featured.date} · {featured.readTime} read</div>
              </div>
            </div>
            <button className="btn-primary" onClick={() => { setCurrentPost(featured); setPage("article"); }} style={{ fontSize: 14 }}>
              Read Article →
            </button>
          </div>
          <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.4)" }}>
            <img src={featured.cover} alt={featured.title} style={{ width: "100%", height: 360, objectFit: "cover" }} />
          </div>
        </div>
      </div>

      {/* Category strip */}
      <div style={{ borderBottom: "1px solid var(--border)", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", gap: 8, overflowX: "auto", padding: "14px 24px" }}>
          {CATEGORIES.slice(1).map(cat => (
            <button key={cat} className="pill pill-inactive" onClick={() => setPage("blog")} style={{ whiteSpace: "nowrap" }}>{cat}</button>
          ))}
        </div>
      </div>

      {/* Recent posts */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 36 }}>
          <h2 style={{ fontSize: "1.9rem" }}>Recent Stories</h2>
          <span className="serif-divider">✦</span>
          <button className="btn-outline" onClick={() => setPage("blog")} style={{ fontSize: 13, padding: "8px 18px" }}>All Posts</button>
        </div>
        <div className="post-grid">
          {recent.map((p, i) => (
            <div key={p.id} className={`fade-up fade-up-${i + 1}`}>
              <PostCard post={p} onClick={(post) => { setCurrentPost(post); setPage("article"); }} />
            </div>
          ))}
        </div>
      </div>

      {/* Banner */}
      <div style={{ background: "var(--cream)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", padding: "64px 24px", textAlign: "center" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: 12 }}>Stay in the loop</h2>
          <p style={{ color: "var(--muted)", marginBottom: 24, lineHeight: 1.7 }}>New essays on tech, design, and ideas — delivered to your inbox. No spam, ever.</p>
          <div style={{ display: "flex", gap: 10 }}>
            <input type="email" placeholder="your@email.com" style={{ flex: 1 }} />
            <button className="btn-primary">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BlogPage({ setPage, setCurrentPost }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = POSTS.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "52px 24px" }}>
      {/* Header */}
      <div className="fade-up" style={{ marginBottom: 44 }}>
        <h1 style={{ fontSize: "2.6rem", marginBottom: 8 }}>All Stories</h1>
        <p style={{ color: "var(--muted)", fontSize: 16 }}>Essays, observations, and ideas worth your time.</p>
      </div>

      {/* Filters */}
      <div className="fade-up fade-up-1" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
        {CATEGORIES.map(cat => (
          <button key={cat} className={`pill ${activeCategory === cat ? "pill-active" : "pill-inactive"}`}
            onClick={() => setActiveCategory(cat)}>{cat}</button>
        ))}
      </div>

      {/* Search */}
      <div className="search-wrap fade-up fade-up-2" style={{ maxWidth: 440, marginBottom: 40 }}>
        <span className="search-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
        </span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search articles…" />
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: "var(--muted)" }}>
          <p style={{ fontSize: 48, marginBottom: 12 }}>✦</p>
          <p>No articles match your search.</p>
        </div>
      ) : (
        <div className="post-grid">
          {filtered.map((p, i) => (
            <div key={p.id} className={`fade-up fade-up-${(i % 4) + 1}`}>
              <PostCard post={p} onClick={(post) => { setCurrentPost(post); setPage("article"); }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ArticlePage({ post, setPage }) {
  const author = AUTHORS.find(a => a.id === post.author);
  const related = POSTS.filter(p => p.id !== post.id && p.category === post.category).slice(0, 2);

  const share = (platform) => {
    const url = window.location.href;
    const text = encodeURIComponent(post.title);
    const links = {
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${text}`,
    };
    window.open(links[platform], "_blank");
  };

  return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "52px 24px 80px" }}>
      {/* Back */}
      <button onClick={() => setPage("blog")} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 14, marginBottom: 32, display: "flex", alignItems: "center", gap: 6 }}>
        ← Back to Blog
      </button>

      {/* Header */}
      <div className="fade-up">
        <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
          <span className="pill pill-active">{post.category}</span>
          <span style={{ fontSize: 13, color: "var(--muted)", lineHeight: "28px" }}>{post.readTime} read</span>
        </div>
        <h1 style={{ fontSize: "2.4rem", lineHeight: 1.25, marginBottom: 20 }}>{post.title}</h1>
        <p style={{ fontSize: 18, color: "var(--muted)", lineHeight: 1.7, marginBottom: 28 }}>{post.excerpt}</p>

        {/* Author row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 24, borderBottom: "1px solid var(--border)", flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img src={author.avatar} alt={author.name} style={{ width: 48, height: 48, borderRadius: "50%", border: "2px solid var(--border)" }} />
            <div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{author.name}</div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>{post.date}</div>
            </div>
          </div>
          {/* Share */}
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => share("twitter")} className="btn-outline" style={{ padding: "8px 16px", fontSize: 13 }}>Twitter</button>
            <button onClick={() => share("linkedin")} className="btn-outline" style={{ padding: "8px 16px", fontSize: 13 }}>LinkedIn</button>
          </div>
        </div>
      </div>

      {/* Cover */}
      <div className="fade-up fade-up-1" style={{ margin: "36px 0", borderRadius: 10, overflow: "hidden" }}>
        <img src={post.cover} alt={post.title} style={{ width: "100%", height: 400, objectFit: "cover" }} />
      </div>

      {/* Body */}
      <div className="article-body fade-up fade-up-2" style={{ fontSize: 17, lineHeight: 1.85 }}
        dangerouslySetInnerHTML={{ __html: post.body }} />

      {/* Tags */}
      <div style={{ display: "flex", gap: 8, marginTop: 40, flexWrap: "wrap" }}>
        {post.tags.map(t => <span key={t} className="pill pill-inactive">{t}</span>)}
      </div>

      {/* Author card */}
      <div style={{ marginTop: 52, background: "var(--cream)", borderRadius: 10, padding: "28px 32px", border: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 20 }}>
          <img src={author.avatar} alt={author.name} style={{ width: 72, height: 72, borderRadius: "50%", border: "2px solid var(--border)", flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 12, letterSpacing: "0.08em", color: "var(--muted)", textTransform: "uppercase", marginBottom: 4 }}>Written by</div>
            <h3 style={{ fontSize: "1.3rem", marginBottom: 8 }}>{author.name}</h3>
            <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.65 }}>{author.bio}</p>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div style={{ marginTop: 60 }}>
          <h3 style={{ fontSize: "1.5rem", marginBottom: 24 }}>Related Stories</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {related.map(p => <PostCard key={p.id} post={p} onClick={() => window.scrollTo(0, 0)} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function CategoriesPage({ setPage, setCurrentPost }) {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? POSTS : POSTS.filter(p => p.category === active);

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "52px 24px" }}>
      <h1 className="fade-up" style={{ fontSize: "2.6rem", marginBottom: 8 }}>Categories</h1>
      <p className="fade-up fade-up-1" style={{ color: "var(--muted)", marginBottom: 36, fontSize: 16 }}>Browse by topic.</p>

      {/* Category pills big */}
      <div className="fade-up fade-up-2" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 48 }}>
        {CATEGORIES.map(cat => {
          const count = cat === "All" ? POSTS.length : POSTS.filter(p => p.category === cat).length;
          return (
            <button key={cat} onClick={() => setActive(cat)}
              style={{ padding: "10px 20px", borderRadius: 8, border: "1.5px solid", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14, transition: "all 0.2s",
                background: active === cat ? "var(--ink)" : "var(--cream)",
                color: active === cat ? "#fff" : "var(--ink)",
                borderColor: active === cat ? "var(--ink)" : "var(--border)" }}>
              {cat} <span style={{ opacity: 0.5, fontSize: 12 }}>({count})</span>
            </button>
          );
        })}
      </div>

      <div className="post-grid">
        {filtered.map((p, i) => (
          <div key={p.id} className={`fade-up fade-up-${(i % 4) + 1}`}>
            <PostCard post={p} onClick={(post) => { setCurrentPost(post); setPage("article"); }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function AuthorsPage({ setPage, setCurrentPost }) {
  const [selected, setSelected] = useState(null);

  if (selected) {
    const authorPosts = POSTS.filter(p => selected.posts.includes(p.id));
    return (
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "52px 24px" }}>
        <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 14, marginBottom: 32 }}>
          ← All Authors
        </button>
        {/* Profile */}
        <div className="fade-up" style={{ display: "flex", alignItems: "center", gap: 28, marginBottom: 48, background: "var(--cream)", padding: "32px", borderRadius: 12, border: "1px solid var(--border)" }}>
          <img src={selected.avatar} alt={selected.name} style={{ width: 100, height: 100, borderRadius: "50%", border: "3px solid var(--border)" }} />
          <div>
            <h1 style={{ fontSize: "2rem", marginBottom: 6 }}>{selected.name}</h1>
            <div style={{ color: "var(--accent)", fontWeight: 600, fontSize: 14, marginBottom: 12 }}>{selected.role}</div>
            <p style={{ color: "var(--muted)", lineHeight: 1.7 }}>{selected.bio}</p>
          </div>
        </div>
        <h2 style={{ fontSize: "1.5rem", marginBottom: 24 }}>Articles by {selected.name}</h2>
        <div className="post-grid">
          {authorPosts.map(p => <PostCard key={p.id} post={p} onClick={(post) => { setCurrentPost(post); setPage("article"); }} />)}
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "52px 24px" }}>
      <h1 className="fade-up" style={{ fontSize: "2.6rem", marginBottom: 8 }}>Our Writers</h1>
      <p className="fade-up fade-up-1" style={{ color: "var(--muted)", marginBottom: 48, fontSize: 16 }}>The minds behind The Brief.</p>
      <div className="author-grid">
        {AUTHORS.map((a, i) => (
          <div key={a.id} className={`post-card fade-up fade-up-${i + 1}`}
            style={{ background: "#fff", borderRadius: 10, border: "1px solid var(--border)", padding: "28px 24px", cursor: "pointer", textAlign: "center" }}
            onClick={() => setSelected(a)}>
            <img src={a.avatar} alt={a.name} style={{ width: 80, height: 80, borderRadius: "50%", border: "2px solid var(--border)", margin: "0 auto 16px" }} />
            <h3 style={{ fontSize: "1.15rem", marginBottom: 4 }}>{a.name}</h3>
            <div style={{ color: "var(--accent)", fontSize: 13, fontWeight: 600, marginBottom: 12 }}>{a.role}</div>
            <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6, marginBottom: 16 }}>{a.bio}</p>
            <span style={{ fontSize: 13, color: "var(--muted)" }}>{a.posts.length} articles</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "70px 24px 90px" }}>
      <div className="fade-up" style={{ textAlign: "center", marginBottom: 60 }}>
        <div style={{ width: 56, height: 56, background: "var(--accent)", borderRadius: 8, margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 900 }}>B</span>
        </div>
        <h1 style={{ fontSize: "2.8rem", marginBottom: 16 }}>About The Brief</h1>
        <p style={{ fontSize: 18, color: "var(--muted)", lineHeight: 1.75 }}>
          A publication for people who think carefully and read slowly.
        </p>
      </div>

      {[
        { title: "Our Mission", text: "The Brief exists to make room for ideas that don't fit in a tweet. We publish long-form essays on technology, design, science, culture, and philosophy — written by practitioners who care deeply about their subjects." },
        { title: "Our Niche", text: "We sit at the intersection of the technical and the humanistic. Our readers are engineers who read philosophy, designers who think about ethics, scientists who care about narrative. We write for the intellectually curious generalist." },
        { title: "Our Standards", text: "We don't chase traffic or optimize for engagement. Every piece we publish has to pass one test: would a smart person still find this valuable in five years? If the answer is yes, it belongs here." },
      ].map((s, i) => (
        <div key={i} className={`fade-up fade-up-${i + 1}`} style={{ marginBottom: 40, padding: "32px", background: i % 2 === 0 ? "#fff" : "var(--cream)", borderRadius: 10, border: "1px solid var(--border)" }}>
          <h2 style={{ fontSize: "1.4rem", marginBottom: 12 }}>{s.title}</h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>{s.text}</p>
        </div>
      ))}
    </div>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", type: "collaboration", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div style={{ maxWidth: 600, margin: "80px auto", padding: "0 24px", textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>✦</div>
        <h2 style={{ fontSize: "2rem", marginBottom: 12 }}>Message Sent!</h2>
        <p style={{ color: "var(--muted)", lineHeight: 1.7 }}>Thanks for reaching out. We'll get back to you within 2–3 business days.</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "60px 24px 90px" }}>
      <div className="fade-up" style={{ marginBottom: 44 }}>
        <h1 style={{ fontSize: "2.6rem", marginBottom: 8 }}>Get In Touch</h1>
        <p style={{ color: "var(--muted)", fontSize: 16 }}>For collaboration, guest posts, or general inquiries.</p>
      </div>

      <div className="fade-up fade-up-1" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label>Your Name</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Jane Smith" />
          </div>
          <div>
            <label>Email Address</label>
            <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="jane@example.com" />
          </div>
        </div>
        <div>
          <label>Inquiry Type</label>
          <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            <option value="collaboration">Collaboration</option>
            <option value="guest-post">Guest Post Submission</option>
            <option value="sponsorship">Sponsorship</option>
            <option value="general">General Inquiry</option>
          </select>
        </div>
        <div>
          <label>Message</label>
          <textarea rows={6} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us what's on your mind…" />
        </div>
        <button className="btn-primary" onClick={handleSubmit} style={{ alignSelf: "flex-start" }}>Send Message →</button>
      </div>
    </div>
  );
}

function Footer({ setPage }) {
  return (
    <footer>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "52px 24px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 32, height: 32, background: "var(--accent)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 900 }}>B</span>
              </div>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: "#fff" }}>The Brief</span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 280 }}>Essays on tech, design, science, and ideas that matter. Published independently since 2024.</p>
          </div>
          {[
            { title: "Navigate", links: ["Home", "Blog", "Categories", "Authors"] },
            { title: "Company", links: ["About", "Contact"] },
            { title: "Topics", links: ["Technology", "Design", "Science", "Philosophy"] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ color: "#fff", fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>{col.title}</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map(l => (
                  <button key={l} onClick={() => setPage(l.toLowerCase())}
                    style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, textAlign: "left", color: "rgba(255,255,255,0.6)", fontFamily: "'DM Sans', sans-serif", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = "var(--accent)"}
                    onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.6)"}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontSize: 13 }}>© 2026 The Brief. All rights reserved.</span>
          <span style={{ fontSize: 13 }}>Made with ✦ and good taste.</span>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ───────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [currentPost, setCurrentPost] = useState(null);

  const renderPage = () => {
    switch (page) {
      case "home":       return <HomePage setPage={setPage} setCurrentPost={setCurrentPost} />;
      case "blog":       return <BlogPage setPage={setPage} setCurrentPost={setCurrentPost} />;
      case "article":    return currentPost ? <ArticlePage post={currentPost} setPage={setPage} /> : null;
      case "categories": return <CategoriesPage setPage={setPage} setCurrentPost={setCurrentPost} />;
      case "authors":    return <AuthorsPage setPage={setPage} setCurrentPost={setCurrentPost} />;
      case "about":      return <AboutPage />;
      case "contact":    return <ContactPage />;
      default:           return <HomePage setPage={setPage} setCurrentPost={setCurrentPost} />;
    }
  };

  return (
    <>
      <FontLoader />
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar page={page} setPage={setPage} />
        <main style={{ flex: 1 }}>{renderPage()}</main>
        <Footer setPage={setPage} />
      </div>
    </>
  );
}