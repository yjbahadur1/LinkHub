import { useState, useMemo } from "react";

// ─────────────────────────────────────────────
//  DATA  — edit this JSON to add/remove links
// ─────────────────────────────────────────────
const LINKS_DATA = [
  {
    group: "Admin",
    color: "#0091DA",
    icon: "⚙️",
    links: [
      { title: "HR Portal",       url: "https://example.com", desc: "Leave, payroll & HR requests" },
      { title: "IT Helpdesk",     url: "https://example.com", desc: "Raise & track IT tickets" },
      { title: "Asset Manager",   url: "https://example.com", desc: "Software & hardware inventory" },
      { title: "Expense Tracker", url: "https://example.com", desc: "Submit & approve expenses" },
    ],
  },
  {
    group: "Process",
    color: "#00B8A9",
    icon: "🔄",
    links: [
      { title: "Jira Board",       url: "https://example.com",          desc: "Sprint planning & task tracking" },
      { title: "Confluence",       url: "https://example.com",          desc: "Team wikis & documentation" },
      { title: "Notion Workspace", url: "https://example.com",          desc: "Project notes & planning" },
      { title: "Miro Board",       url: "https://example.com",          desc: "Visual collaboration & flows" },
    ],
  },
  {
    group: "Design",
    color: "#7213EA",
    icon: "🎨",
    links: [
      { title: "Figma",    url: "https://figma.com",       desc: "UI/UX design & prototyping" },
      { title: "Adobe XD", url: "https://example.com",     desc: "Interface design tool" },
      { title: "Zeplin",   url: "https://example.com",     desc: "Design-to-dev handoff" },
      { title: "Coolors",  url: "https://coolors.co",      desc: "Color palette generator" },
      { title: "Unsplash", url: "https://unsplash.com",    desc: "Free high-res stock photos" },
    ],
  },
  {
    group: "Learning",
    color: "#00A3A1",
    icon: "📚",
    links: [
      { title: "Udemy",            url: "https://udemy.com",                  desc: "Online courses & certifications" },
      { title: "Coursera",         url: "https://coursera.com",               desc: "University-backed learning" },
      { title: "MDN Web Docs",     url: "https://developer.mozilla.org",      desc: "Web dev reference" },
      { title: "Frontend Masters", url: "https://frontendmasters.com",        desc: "Advanced frontend courses" },
    ],
  },
  {
    group: "Dev Tools",
    color: "#005EB8",
    icon: "🛠️",
    links: [
      { title: "GitHub",      url: "https://github.com",        desc: "Code repos & version control" },
      { title: "CodeSandbox", url: "https://codesandbox.io",    desc: "Online code playground" },
      { title: "Vercel",      url: "https://vercel.com",        desc: "Deploy & host web projects" },
      { title: "Netlify",     url: "https://netlify.com",       desc: "JAMstack deployment platform" },
      { title: "Postman",     url: "https://postman.com",       desc: "API testing & documentation" },
    ],
  },
  {
    group: "Communication",
    color: "#483698",
    icon: "💬",
    links: [
      { title: "Slack",       url: "https://slack.com",           desc: "Team messaging & channels" },
      { title: "Google Meet", url: "https://meet.google.com",     desc: "Video conferencing" },
      { title: "Zoom",        url: "https://zoom.us",             desc: "Virtual meetings & webinars" },
      { title: "Gmail",       url: "https://mail.google.com",     desc: "Team email & inbox" },
    ],
  },
];

// ─────────────────────────────────────────────
//  APP
// ─────────────────────────────────────────────
export default function LinkHub() {
  const [search, setSearch]           = useState("");
  const [activeGroup, setActiveGroup] = useState("All");

  const allGroups = ["All", ...LINKS_DATA.map((g) => g.group)];

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return LINKS_DATA.map((group) => ({
      ...group,
      links: group.links.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.desc.toLowerCase().includes(q)  ||
          group.group.toLowerCase().includes(q)
      ),
    })).filter((g) => {
      if (activeGroup !== "All" && g.group !== activeGroup) return false;
      return g.links.length > 0;
    });
  }, [search, activeGroup]);

  const totalLinks = LINKS_DATA.reduce((s, g) => s + g.links.length, 0);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;500;600;700&family=Source+Serif+4:wght@600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body { background: #F0F2F7; }

        /* ── KPMG Brand Tokens ── */
        :root {
          --kpmg-blue:       #00338D;
          --kpmg-mid-blue:   #005EB8;
          --kpmg-light-blue: #0091DA;
          --kpmg-cobalt:     #483698;
          --kpmg-violet:     #7213EA;
          --kpmg-teal:       #00A3A1;
          --kpmg-bg:         #F0F2F7;
          --kpmg-surface:    #FFFFFF;
          --kpmg-border:     #DDE1EC;
          --kpmg-text:       #1A1F36;
          --kpmg-muted:      #6B7280;
          --kpmg-subtle:     #9CA3AF;
        }

        .lh-root {
          min-height: 100vh;
          background: var(--kpmg-bg);
          font-family: 'Source Sans 3', sans-serif;
          color: var(--kpmg-text);
          padding-bottom: 80px;
        }

        /* top accent bar */
        .lh-root::before {
          content: '';
          display: block;
          height: 4px;
          background: linear-gradient(90deg, var(--kpmg-blue) 0%, var(--kpmg-mid-blue) 40%, var(--kpmg-light-blue) 100%);
        }

        /* ── Header ── */
        .lh-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: var(--kpmg-blue);
          padding: 0 40px;
          display: flex;
          align-items: center;
          gap: 28px;
          flex-wrap: wrap;
          min-height: 64px;
        }

        .lh-logo {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-shrink: 0;
          padding: 14px 0;
        }

        .lh-kpmg-mark {
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--kpmg-surface);
          border-radius: 4px;
          padding: 5px 10px;
          font-family: 'Source Serif 4', serif;
          font-weight: 700;
          font-size: 1.15rem;
          color: var(--kpmg-blue);
          letter-spacing: 2.5px;
          line-height: 1;
        }

        .lh-divider-v {
          width: 1px;
          height: 28px;
          background: rgba(255,255,255,0.25);
        }

        .lh-logo-text {
          font-family: 'Source Sans 3', sans-serif;
          font-weight: 600;
          font-size: 0.95rem;
          color: rgba(255,255,255,0.9);
          letter-spacing: 0.2px;
        }

        .lh-logo-sub {
          font-size: 0.7rem;
          color: rgba(255,255,255,0.5);
          font-weight: 300;
          letter-spacing: 0.8px;
          display: block;
          margin-top: 2px;
        }

        .lh-search-wrap {
          flex: 1;
          max-width: 400px;
          position: relative;
        }

        .lh-search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          opacity: 0.5;
          font-size: 14px;
          pointer-events: none;
        }

        .lh-search {
          width: 100%;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 6px;
          padding: 9px 14px 9px 38px;
          color: #fff;
          font-family: 'Source Sans 3', sans-serif;
          font-size: 0.88rem;
          outline: none;
          transition: background 0.2s, border-color 0.2s;
        }

        .lh-search:focus {
          background: rgba(255,255,255,0.15);
          border-color: rgba(255,255,255,0.45);
        }

        .lh-search::placeholder { color: rgba(255,255,255,0.4); }

        .lh-stats {
          margin-left: auto;
          display: flex;
          gap: 28px;
          flex-shrink: 0;
        }

        .lh-stat { text-align: center; }

        .lh-stat-num {
          font-family: 'Source Serif 4', serif;
          font-size: 1.25rem;
          font-weight: 700;
          color: #fff;
          display: block;
          line-height: 1;
        }

        .lh-stat-label {
          font-size: 0.62rem;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: rgba(255,255,255,0.45);
          margin-top: 3px;
          display: block;
        }

        /* ── Hero ── */
        .lh-hero {
          background: var(--kpmg-surface);
          border-bottom: 1px solid var(--kpmg-border);
          padding: 36px 40px 32px;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        .lh-hero-eyebrow {
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: var(--kpmg-light-blue);
          margin-bottom: 8px;
          font-weight: 600;
        }

        .lh-hero h1 {
          font-family: 'Source Serif 4', serif;
          font-size: clamp(1.8rem, 3.5vw, 2.6rem);
          font-weight: 700;
          line-height: 1.1;
          color: var(--kpmg-blue);
          letter-spacing: -0.5px;
        }

        .lh-hero h1 em {
          font-style: normal;
          color: var(--kpmg-mid-blue);
          border-bottom: 3px solid var(--kpmg-light-blue);
          padding-bottom: 1px;
        }

        .lh-hero-sub {
          margin-top: 10px;
          color: var(--kpmg-muted);
          font-size: 0.95rem;
          font-weight: 400;
          max-width: 440px;
          line-height: 1.6;
        }

        .lh-hero-badge {
          background: var(--kpmg-blue);
          color: #fff;
          font-size: 0.72rem;
          padding: 8px 18px;
          border-radius: 4px;
          font-weight: 600;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* ── Filter Tabs ── */
        .lh-tabs-wrap {
          padding: 18px 40px;
          background: var(--kpmg-surface);
          border-bottom: 1px solid var(--kpmg-border);
          overflow-x: auto;
          scrollbar-width: none;
        }

        .lh-tabs-wrap::-webkit-scrollbar { display: none; }

        .lh-tabs {
          display: flex;
          gap: 6px;
          width: max-content;
        }

        .lh-tab {
          padding: 6px 16px;
          border-radius: 4px;
          border: 1px solid var(--kpmg-border);
          background: transparent;
          color: var(--kpmg-muted);
          font-family: 'Source Sans 3', sans-serif;
          font-size: 0.82rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.16s ease;
          white-space: nowrap;
        }

        .lh-tab:hover {
          border-color: var(--kpmg-mid-blue);
          color: var(--kpmg-mid-blue);
          background: rgba(0,94,184,0.05);
        }

        .lh-tab.active {
          background: var(--kpmg-blue);
          border-color: var(--kpmg-blue);
          color: #fff;
          font-weight: 600;
        }

        /* ── Grid ── */
        .lh-grid {
          padding: 28px 40px;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 20px;
        }

        /* ── Group Card ── */
        .lh-group {
          background: var(--kpmg-surface);
          border: 1px solid var(--kpmg-border);
          border-radius: 8px;
          overflow: hidden;
          transition: box-shadow 0.2s, border-color 0.2s;
        }

        .lh-group:hover {
          box-shadow: 0 4px 20px rgba(0,51,141,0.1);
          border-color: rgba(0,94,184,0.25);
        }

        .lh-group-header {
          padding: 16px 18px 13px;
          border-bottom: 1px solid var(--kpmg-border);
          display: flex;
          align-items: center;
          gap: 10px;
          position: relative;
        }

        .lh-group-accent {
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 3px;
        }

        .lh-group-icon {
          font-size: 16px;
          width: 32px;
          height: 32px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .lh-group-name {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 0.9rem;
          font-weight: 700;
          letter-spacing: 0.3px;
          text-transform: uppercase;
        }

        .lh-group-count {
          margin-left: auto;
          font-size: 0.68rem;
          padding: 2px 8px;
          border-radius: 3px;
          font-weight: 600;
          letter-spacing: 0.3px;
        }

        /* ── Links List ── */
        .lh-links-list {
          padding: 8px 10px 10px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .lh-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 9px 10px;
          border-radius: 5px;
          text-decoration: none;
          color: inherit;
          transition: background 0.14s;
        }

        .lh-link:hover { background: #F0F4FB; }

        .lh-link:hover .lh-link-title { color: var(--kpmg-mid-blue); }

        .lh-link:hover .lh-link-arrow {
          opacity: 1;
          transform: translate(2px, -2px);
        }

        .lh-link-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .lh-link-info { flex: 1; min-width: 0; }

        .lh-link-title {
          font-size: 0.87rem;
          font-weight: 600;
          color: var(--kpmg-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          transition: color 0.14s;
        }

        .lh-link-desc {
          font-size: 0.72rem;
          color: var(--kpmg-subtle);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-top: 1px;
          font-weight: 400;
        }

        .lh-link-arrow {
          font-size: 11px;
          opacity: 0;
          transition: all 0.14s ease;
          color: var(--kpmg-mid-blue);
          flex-shrink: 0;
        }

        /* ── Empty state ── */
        .lh-empty {
          grid-column: 1 / -1;
          text-align: center;
          padding: 80px 20px;
        }

        .lh-empty-icon { font-size: 2.5rem; margin-bottom: 14px; display: block; }

        .lh-empty-text {
          font-family: 'Source Serif 4', serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--kpmg-blue);
        }

        .lh-empty-sub {
          font-size: 0.82rem;
          margin-top: 6px;
          color: var(--kpmg-muted);
        }

        /* ── Footer ── */
        .lh-footer {
          margin: 40px 40px 0;
          padding: 18px 0;
          border-top: 1px solid var(--kpmg-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .lh-footer-left {
          font-size: 0.75rem;
          color: var(--kpmg-subtle);
        }

        .lh-footer-left strong {
          color: var(--kpmg-blue);
          font-weight: 600;
        }

        .lh-footer-right {
          font-size: 0.7rem;
          color: var(--kpmg-subtle);
          letter-spacing: 0.3px;
        }

        .lh-footer-right code {
          background: #EEF1F8;
          padding: 1px 5px;
          border-radius: 3px;
          font-size: 0.68rem;
          color: var(--kpmg-blue);
        }

        /* ── Responsive ── */
        @media (max-width: 640px) {
          .lh-header    { padding: 0 20px; }
          .lh-hero      { padding: 24px 20px 20px; }
          .lh-hero-badge { display: none; }
          .lh-tabs-wrap { padding: 14px 20px; }
          .lh-grid      { padding: 20px; gap: 14px; }
          .lh-stats     { display: none; }
          .lh-footer    { margin: 32px 20px 0; }
        }
      `}</style>

      <div className="lh-root">

        {/* ── Header ── */}
        <header className="lh-header">
          <div className="lh-logo">
            <div className="lh-kpmg-mark">KPMG</div>
            <div className="lh-divider-v" />
            <div>
              <div className="lh-logo-text">Link Hub</div>
              <span className="lh-logo-sub">Digital &amp; Design Team</span>
            </div>
          </div>

          <div className="lh-search-wrap">
            <span className="lh-search-icon">🔍</span>
            <input
              className="lh-search"
              type="text"
              placeholder="Search tools, links, resources…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="lh-stats">
            <div className="lh-stat">
              <span className="lh-stat-num">{LINKS_DATA.length}</span>
              <span className="lh-stat-label">Groups</span>
            </div>
            <div className="lh-stat">
              <span className="lh-stat-num">{totalLinks}</span>
              <span className="lh-stat-label">Links</span>
            </div>
          </div>
        </header>

        {/* ── Hero ── */}
        <div className="lh-hero">
          <div>
            <div className="lh-hero-eyebrow">Digital &amp; Design · Internal Tools</div>
            <h1>All your tools,<br /><em>one place.</em></h1>
            <p className="lh-hero-sub">
              Your team's go-to command centre — every link organised by group and searchable in seconds.
            </p>
          </div>
          <div className="lh-hero-badge">
            {totalLinks} Links across {LINKS_DATA.length} groups
          </div>
        </div>

        {/* ── Filter Tabs ── */}
        <div className="lh-tabs-wrap">
          <div className="lh-tabs">
            {allGroups.map((g) => (
              <button
                key={g}
                className={`lh-tab ${activeGroup === g ? "active" : ""}`}
                onClick={() => setActiveGroup(g)}
              >
                {g === "All"
                  ? `All (${totalLinks})`
                  : `${LINKS_DATA.find((d) => d.group === g)?.icon} ${g}`}
              </button>
            ))}
          </div>
        </div>

        {/* ── Cards Grid ── */}
        <div className="lh-grid">
          {filtered.length === 0 ? (
            <div className="lh-empty">
              <span className="lh-empty-icon">🔍</span>
              <div className="lh-empty-text">No links found</div>
              <div className="lh-empty-sub">Try a different keyword or group filter</div>
            </div>
          ) : (
            filtered.map((group) => (
              <div className="lh-group" key={group.group}>
                <div className="lh-group-header">
                  <span className="lh-group-accent" style={{ background: group.color }} />
                  <div
                    className="lh-group-icon"
                    style={{ background: group.color + "18" }}
                  >
                    {group.icon}
                  </div>
                  <span className="lh-group-name" style={{ color: group.color }}>
                    {group.group}
                  </span>
                  <span
                    className="lh-group-count"
                    style={{ background: group.color + "15", color: group.color }}
                  >
                    {group.links.length}
                  </span>
                </div>

                <div className="lh-links-list">
                  {group.links.map((link) => (
                    <a
                      key={link.title}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lh-link"
                    >
                      <div className="lh-link-dot" style={{ background: group.color }} />
                      <div className="lh-link-info">
                        <div className="lh-link-title">{link.title}</div>
                        <div className="lh-link-desc">{link.desc}</div>
                      </div>
                      <span className="lh-link-arrow">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* ── Footer ── */}
        <footer className="lh-footer">
          <div className="lh-footer-left">
            <strong>KPMG</strong> · Digital &amp; Design Team · Internal Tool
          </div>
          <div className="lh-footer-right">
            Edit <code>LINKS_DATA</code> in LinkHub.jsx to add groups &amp; links
          </div>
        </footer>

      </div>
    </>
  );
}
