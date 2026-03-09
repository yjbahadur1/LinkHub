import { useState, useMemo, useEffect } from "react";

// ─────────────────────────────────────────────
//  DEFAULT DATA — first load only.
//  All changes are saved to localStorage.
// ─────────────────────────────────────────────
const DEFAULT_DATA = [
  {
    group: "Admin", color: "#0091DA", icon: "⚙️",
    links: [
      { title: "HR Portal",       url: "https://example.com", desc: "Leave, payroll & HR requests" },
      { title: "IT Helpdesk",     url: "https://example.com", desc: "Raise & track IT tickets" },
      { title: "Asset Manager",   url: "https://example.com", desc: "Software & hardware inventory" },
      { title: "Expense Tracker", url: "https://example.com", desc: "Submit & approve expenses" },
    ],
  },
  {
    group: "Process", color: "#00B8A9", icon: "🔄",
    links: [
      { title: "Jira Board",       url: "https://example.com", desc: "Sprint planning & task tracking" },
      { title: "Confluence",       url: "https://example.com", desc: "Team wikis & documentation" },
      { title: "Notion Workspace", url: "https://example.com", desc: "Project notes & planning" },
      { title: "Miro Board",       url: "https://example.com", desc: "Visual collaboration & flows" },
    ],
  },
  {
    group: "Design", color: "#7213EA", icon: "🎨",
    links: [
      { title: "Figma",    url: "https://figma.com",    desc: "UI/UX design & prototyping" },
      { title: "Adobe XD", url: "https://example.com",  desc: "Interface design tool" },
      { title: "Zeplin",   url: "https://example.com",  desc: "Design-to-dev handoff" },
      { title: "Coolors",  url: "https://coolors.co",   desc: "Color palette generator" },
      { title: "Unsplash", url: "https://unsplash.com", desc: "Free high-res stock photos" },
    ],
  },
  {
    group: "Learning", color: "#00A3A1", icon: "📚",
    links: [
      { title: "Udemy",            url: "https://udemy.com",             desc: "Online courses & certifications" },
      { title: "Coursera",         url: "https://coursera.com",          desc: "University-backed learning" },
      { title: "MDN Web Docs",     url: "https://developer.mozilla.org", desc: "Web dev reference" },
      { title: "Frontend Masters", url: "https://frontendmasters.com",   desc: "Advanced frontend courses" },
    ],
  },
  {
    group: "Dev Tools", color: "#005EB8", icon: "🛠️",
    links: [
      { title: "GitHub",      url: "https://github.com",     desc: "Code repos & version control" },
      { title: "CodeSandbox", url: "https://codesandbox.io", desc: "Online code playground" },
      { title: "Vercel",      url: "https://vercel.com",     desc: "Deploy & host web projects" },
      { title: "Netlify",     url: "https://netlify.com",    desc: "JAMstack deployment platform" },
      { title: "Postman",     url: "https://postman.com",    desc: "API testing & documentation" },
    ],
  },
  {
    group: "Communication", color: "#483698", icon: "💬",
    links: [
      { title: "Slack",       url: "https://slack.com",       desc: "Team messaging & channels" },
      { title: "Google Meet", url: "https://meet.google.com", desc: "Video conferencing" },
      { title: "Zoom",        url: "https://zoom.us",         desc: "Virtual meetings & webinars" },
      { title: "Gmail",       url: "https://mail.google.com", desc: "Team email & inbox" },
    ],
  },
];

const STORAGE_KEY   = "kpmg_linkhub_data";
const COLOR_PALETTE = [
  "#0091DA","#005EB8","#00338D","#483698","#7213EA",
  "#00A3A1","#00B8A9","#E8172B","#FF6B35","#F7C948",
];
const EMOJI_LIST = ["🔗","⚙️","🔄","🎨","📚","🛠️","💬","📊","🚀","📁","🌐","🔒","📌","💡","🎯","📋"];

function loadData() {
  try { const r = localStorage.getItem(STORAGE_KEY); return r ? JSON.parse(r) : DEFAULT_DATA; }
  catch { return DEFAULT_DATA; }
}
function saveData(d) { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); }
function ensureHttp(u) { return /^https?:\/\//i.test(u.trim()) ? u.trim() : "https://" + u.trim(); }

// ── Modal shell ───────────────────────────────
function Modal({ title, onClose, children }) {
  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">{title}</span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ── Confirm dialog ────────────────────────────
function Confirm({ message, onConfirm, onCancel }) {
  return (
    <Modal title="Confirm Delete" onClose={onCancel}>
      <p className="confirm-msg">{message}</p>
      <div className="modal-actions">
        <button className="btn-ghost" onClick={onCancel}>Cancel</button>
        <button className="btn-danger" onClick={onConfirm}>Delete</button>
      </div>
    </Modal>
  );
}

// ── Link Form (shared by Add + Edit) ─────────
function LinkForm({ initial, groupName, onSave, onClose, isEdit }) {
  const [form, setForm] = useState(initial);
  const [err,  setErr]  = useState("");

  function handleSave() {
    if (!form.title.trim() || !form.url.trim()) { setErr("Title and URL are required."); return; }
    onSave({ title: form.title.trim(), url: ensureHttp(form.url), desc: form.desc.trim() });
  }

  return (
    <>
      <div className="modal-body">
        <div className="form-field">
          <label className="form-label">Title *</label>
          <input className="form-input" placeholder="e.g. Google Analytics"
            value={form.title} autoFocus
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleSave()} />
        </div>
        <div className="form-field">
          <label className="form-label">URL *</label>
          <input className="form-input" placeholder="https://..."
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleSave()} />
        </div>
        <div className="form-field">
          <label className="form-label">Description <span className="form-label-opt">(optional)</span></label>
          <input className="form-input" placeholder="Short description"
            value={form.desc}
            onChange={(e) => setForm({ ...form, desc: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleSave()} />
        </div>
        {err && <div className="form-error">⚠ {err}</div>}
      </div>
      <div className="modal-actions">
        <button className="btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn-primary" onClick={handleSave}>
          {isEdit ? "Save Changes" : "Add Link"}
        </button>
      </div>
    </>
  );
}

// ── Group Form (shared by Add + Edit group) ───
function GroupForm({ initial, isEdit, onSave, onClose }) {
  const [form, setForm] = useState(initial);
  const [err,  setErr]  = useState("");

  function handleSave() {
    if (!form.group.trim()) { setErr("Group name is required."); return; }
    onSave(form, setErr);
  }

  return (
    <>
      <div className="modal-body">
        <div className="form-field">
          <label className="form-label">Group Name *</label>
          <input className="form-input" placeholder="e.g. Analytics"
            value={form.group} autoFocus
            onChange={(e) => setForm({ ...form, group: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleSave()} />
        </div>
        <div className="form-field">
          <label className="form-label">Icon</label>
          <div className="emoji-row">
            {EMOJI_LIST.map((em) => (
              <button key={em} className={`emoji-btn${form.icon === em ? " sel" : ""}`}
                onClick={() => setForm({ ...form, icon: em })}>{em}</button>
            ))}
          </div>
        </div>
        <div className="form-field">
          <label className="form-label">Colour</label>
          <div className="color-row">
            {COLOR_PALETTE.map((c) => (
              <div key={c} className={`color-swatch${form.color === c ? " sel" : ""}`}
                style={{ background: c }} onClick={() => setForm({ ...form, color: c })} />
            ))}
          </div>
        </div>
        {err && <div className="form-error">⚠ {err}</div>}
      </div>
      <div className="modal-actions">
        <button className="btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn-primary" onClick={handleSave}>
          {isEdit ? "Save Changes" : "Create Group"}
        </button>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────
//  MAIN APP
// ─────────────────────────────────────────────
export default function LinkHub() {
  const [data, setData]               = useState(loadData);
  const [search, setSearch]           = useState("");
  const [activeGroup, setActiveGroup] = useState("All");
  const [editMode, setEditMode]       = useState(false);

  // modal state: null | { mode, groupName, link? }
  const [linkModal,  setLinkModal]  = useState(null);
  // modal state: null | { mode, groupName? }
  const [groupModal, setGroupModal] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);

  useEffect(() => { saveData(data); }, [data]);

  const allGroups  = ["All", ...data.map((g) => g.group)];
  const totalLinks = data.reduce((s, g) => s + g.links.length, 0);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return data
      .map((group) => ({
        ...group,
        links: group.links.filter(
          (l) =>
            l.title.toLowerCase().includes(q) ||
            l.desc.toLowerCase().includes(q)  ||
            group.group.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => {
        if (activeGroup !== "All" && g.group !== activeGroup) return false;
        return editMode ? true : g.links.length > 0;
      });
  }, [search, activeGroup, data, editMode]);

  // ── Link CRUD ─────────────────────────────────
  function handleSaveLink({ title, url, desc }) {
    const { mode, groupName, link: oldLink } = linkModal;
    if (mode === "add") {
      setData((prev) =>
        prev.map((g) =>
          g.group === groupName ? { ...g, links: [...g.links, { title, url, desc }] } : g
        )
      );
    } else {
      // edit — replace matching link by old title
      setData((prev) =>
        prev.map((g) =>
          g.group === groupName
            ? { ...g, links: g.links.map((l) => l.title === oldLink.title ? { title, url, desc } : l) }
            : g
        )
      );
    }
    setLinkModal(null);
  }

  function deleteLink(groupName, linkTitle) {
    setData((prev) =>
      prev.map((g) =>
        g.group === groupName ? { ...g, links: g.links.filter((l) => l.title !== linkTitle) } : g
      )
    );
  }

  // ── Group CRUD ────────────────────────────────
  function handleSaveGroup(form, setErr) {
    const { mode, groupName: oldName } = groupModal;
    if (mode === "add") {
      if (data.find((g) => g.group.toLowerCase() === form.group.trim().toLowerCase())) {
        setErr("A group with this name already exists."); return;
      }
      setData((prev) => [...prev, { group: form.group.trim(), icon: form.icon, color: form.color, links: [] }]);
    } else {
      // edit group name/icon/colour
      if (
        form.group.trim().toLowerCase() !== oldName.toLowerCase() &&
        data.find((g) => g.group.toLowerCase() === form.group.trim().toLowerCase())
      ) { setErr("A group with this name already exists."); return; }
      setData((prev) =>
        prev.map((g) =>
          g.group === oldName
            ? { ...g, group: form.group.trim(), icon: form.icon, color: form.color }
            : g
        )
      );
      if (activeGroup === oldName) setActiveGroup(form.group.trim());
    }
    setGroupModal(null);
  }

  function deleteGroup(groupName) {
    setData((prev) => prev.filter((g) => g.group !== groupName));
    if (activeGroup === groupName) setActiveGroup("All");
  }

  function handleConfirm() {
    if (!confirmDel) return;
    if (confirmDel.type === "link")  deleteLink(confirmDel.groupName, confirmDel.linkTitle);
    if (confirmDel.type === "group") deleteGroup(confirmDel.groupName);
    setConfirmDel(null);
  }

  function resetToDefault() {
    if (window.confirm("Reset all data back to defaults? Your changes will be erased.")) {
      setData(DEFAULT_DATA);
      setActiveGroup("All");
    }
  }

  // ─────────────────────────────────────────────
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;500;600;700&family=Source+Serif+4:wght@600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #F0F2F7; }

        :root {
          --kblue:    #00338D;
          --kmid:     #005EB8;
          --klight:   #0091DA;
          --bg:       #F0F2F7;
          --surface:  #FFFFFF;
          --border:   #DDE1EC;
          --text:     #1A1F36;
          --muted:    #6B7280;
          --subtle:   #9CA3AF;
          --danger:   #DC2626;
        }

        .lh-root {
          min-height: 100vh; background: var(--bg);
          font-family: 'Source Sans 3', sans-serif;
          color: var(--text); padding-bottom: 80px;
        }
        .lh-root::before {
          content: ''; display: block; height: 4px;
          background: linear-gradient(90deg, var(--kblue) 0%, var(--kmid) 40%, var(--klight) 100%);
        }

        /* ── Header ── */
        .lh-header {
          position: sticky; top: 0; z-index: 100;
          background: var(--kblue); padding: 0 40px;
          display: flex; align-items: center; gap: 20px; flex-wrap: wrap; min-height: 64px;
        }
        .lh-logo          { display: flex; align-items: center; gap: 14px; flex-shrink: 0; padding: 14px 0; }
        .lh-kpmg-mark     { background: #fff; border-radius: 4px; padding: 5px 10px; font-family: 'Source Serif 4', serif; font-weight: 700; font-size: 1.15rem; color: var(--kblue); letter-spacing: 2.5px; line-height: 1; }
        .lh-divider-v     { width: 1px; height: 28px; background: rgba(255,255,255,0.25); }
        .lh-logo-text     { font-weight: 600; font-size: 0.95rem; color: rgba(255,255,255,0.9); }
        .lh-logo-sub      { font-size: 0.7rem; color: rgba(255,255,255,0.5); font-weight: 300; letter-spacing: 0.8px; display: block; margin-top: 2px; }

        .lh-search-wrap   { flex: 1; max-width: 380px; position: relative; }
        .lh-search-icon   { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); opacity: 0.5; font-size: 14px; pointer-events: none; }
        .lh-search        { width: 100%; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 6px; padding: 9px 14px 9px 38px; color: #fff; font-family: 'Source Sans 3', sans-serif; font-size: 0.88rem; outline: none; transition: background .2s, border-color .2s; }
        .lh-search:focus  { background: rgba(255,255,255,0.15); border-color: rgba(255,255,255,0.45); }
        .lh-search::placeholder { color: rgba(255,255,255,0.4); }

        .lh-header-right  { margin-left: auto; display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
        .lh-stats         { display: flex; gap: 22px; }
        .lh-stat          { text-align: center; }
        .lh-stat-num      { font-family: 'Source Serif 4', serif; font-size: 1.2rem; font-weight: 700; color: #fff; display: block; line-height: 1; }
        .lh-stat-label    { font-size: 0.62rem; text-transform: uppercase; letter-spacing: 1.2px; color: rgba(255,255,255,0.45); margin-top: 3px; display: block; }

        .btn-hdr          { padding: 7px 14px; border-radius: 5px; font-family: 'Source Sans 3', sans-serif; font-size: 0.78rem; font-weight: 600; cursor: pointer; border: 1px solid transparent; transition: all .15s; white-space: nowrap; }
        .btn-hdr-outline  { background: transparent; border-color: rgba(255,255,255,0.35); color: rgba(255,255,255,0.85); }
        .btn-hdr-outline:hover { background: rgba(255,255,255,0.1); }
        .btn-hdr-active   { background: #FFD700; color: #1a1a1a; border-color: #FFD700; }
        .btn-hdr-active:hover { background: #f0c800; }

        /* ── Edit banner ── */
        .lh-edit-banner   { background: #FFF8E1; border-bottom: 2px solid #FFD700; padding: 9px 40px; display: flex; align-items: center; gap: 10px; font-size: 0.82rem; color: #7A5F00; font-weight: 500; }
        .lh-edit-banner span { flex: 1; }
        .btn-reset        { padding: 4px 12px; background: transparent; border: 1px solid #c8a000; border-radius: 4px; color: #7A5F00; font-size: 0.75rem; font-weight: 600; cursor: pointer; }
        .btn-reset:hover  { background: rgba(200,160,0,0.1); }

        /* ── Hero ── */
        .lh-hero          { background: var(--surface); border-bottom: 1px solid var(--border); padding: 36px 40px 32px; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; flex-wrap: wrap; }
        .lh-hero-eyebrow  { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 2px; color: var(--klight); margin-bottom: 8px; font-weight: 600; }
        .lh-hero h1       { font-family: 'Source Serif 4', serif; font-size: clamp(1.8rem, 3.5vw, 2.6rem); font-weight: 700; line-height: 1.1; color: var(--kblue); letter-spacing: -0.5px; }
        .lh-hero h1 em    { font-style: normal; color: var(--kmid); border-bottom: 3px solid var(--klight); padding-bottom: 1px; }
        .lh-hero-sub      { margin-top: 10px; color: var(--muted); font-size: 0.95rem; max-width: 440px; line-height: 1.6; }
        .lh-hero-badge    { background: var(--kblue); color: #fff; font-size: 0.72rem; padding: 8px 18px; border-radius: 4px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; white-space: nowrap; }

        /* ── Tabs ── */
        .lh-tabs-wrap     { padding: 18px 40px; background: var(--surface); border-bottom: 1px solid var(--border); overflow-x: auto; scrollbar-width: none; }
        .lh-tabs-wrap::-webkit-scrollbar { display: none; }
        .lh-tabs          { display: flex; gap: 6px; width: max-content; }
        .lh-tab           { padding: 6px 16px; border-radius: 4px; border: 1px solid var(--border); background: transparent; color: var(--muted); font-family: 'Source Sans 3', sans-serif; font-size: 0.82rem; font-weight: 500; cursor: pointer; transition: all .15s; white-space: nowrap; }
        .lh-tab:hover     { border-color: var(--kmid); color: var(--kmid); background: rgba(0,94,184,0.05); }
        .lh-tab.active    { background: var(--kblue); border-color: var(--kblue); color: #fff; font-weight: 600; }

        /* ── Grid ── */
        .lh-grid          { padding: 28px 40px; display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px; }

        /* add-group placeholder */
        .lh-add-group-card { background: transparent; border: 2px dashed var(--border); border-radius: 8px; min-height: 120px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: border-color .15s, background .15s; }
        .lh-add-group-card:hover { border-color: var(--kmid); background: rgba(0,94,184,0.03); }
        .lh-add-group-inner { text-align: center; color: var(--muted); }
        .lh-add-group-inner div:first-child { font-size: 1.8rem; margin-bottom: 6px; }
        .lh-add-group-inner div:last-child  { font-size: 0.82rem; font-weight: 600; }

        /* ── Group Card ── */
        .lh-group         { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; overflow: hidden; transition: box-shadow .2s, border-color .2s; }
        .lh-group:hover   { box-shadow: 0 4px 20px rgba(0,51,141,.1); border-color: rgba(0,94,184,.25); }
        .lh-group.edit-mode { border-style: dashed; }

        .lh-group-header  { padding: 14px 14px 12px; border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 8px; position: relative; }
        .lh-group-accent  { position: absolute; left: 0; top: 0; bottom: 0; width: 3px; }
        .lh-group-icon    { font-size: 15px; width: 30px; height: 30px; border-radius: 6px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .lh-group-name    { font-size: 0.87rem; font-weight: 700; letter-spacing: 0.3px; text-transform: uppercase; }
        .lh-group-count   { font-size: 0.68rem; padding: 2px 8px; border-radius: 3px; font-weight: 600; margin-left: auto; }
        .lh-group-hdr-acts { margin-left: auto; display: flex; gap: 3px; }

        /* icon buttons */
        .btn-icon         { width: 27px; height: 27px; border-radius: 5px; border: 1px solid transparent; background: transparent; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 12px; transition: all .13s; flex-shrink: 0; }
        .btn-icon-edit    { color: var(--kmid); border-color: rgba(0,94,184,.2); }
        .btn-icon-edit:hover { background: rgba(0,94,184,.08); border-color: var(--kmid); }
        .btn-icon-add     { color: #059669; border-color: rgba(5,150,105,.2); }
        .btn-icon-add:hover  { background: rgba(5,150,105,.07); border-color: #059669; }
        .btn-icon-del     { color: var(--danger); border-color: rgba(220,38,38,.15); }
        .btn-icon-del:hover  { background: rgba(220,38,38,.07); border-color: var(--danger); }

        /* ── Links list ── */
        .lh-links-list    { padding: 8px 10px 10px; display: flex; flex-direction: column; gap: 2px; }
        .lh-link          { display: flex; align-items: center; gap: 10px; padding: 9px 10px; border-radius: 5px; text-decoration: none; color: inherit; transition: background .13s; }
        .lh-link:hover    { background: #F0F4FB; }
        .lh-link:hover .lh-link-title { color: var(--kmid); }
        .lh-link:hover .lh-link-arrow { opacity: 1; transform: translate(2px,-2px); }

        .lh-link-dot      { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
        .lh-link-info     { flex: 1; min-width: 0; }
        .lh-link-title    { font-size: 0.87rem; font-weight: 600; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: color .13s; }
        .lh-link-desc     { font-size: 0.72rem; color: var(--subtle); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 1px; }
        .lh-link-arrow    { font-size: 11px; opacity: 0; transition: all .13s; color: var(--kmid); flex-shrink: 0; }
        .lh-link-actions  { display: flex; gap: 3px; flex-shrink: 0; }

        .lh-add-link-row  { display: flex; align-items: center; gap: 8px; padding: 7px 10px; border-radius: 5px; border: 1px dashed var(--border); margin: 4px 0 2px; cursor: pointer; color: var(--muted); font-size: 0.8rem; font-weight: 500; font-family: 'Source Sans 3', sans-serif; transition: all .13s; background: transparent; width: 100%; text-align: left; }
        .lh-add-link-row:hover { border-color: var(--kmid); color: var(--kmid); background: rgba(0,94,184,.04); }

        /* ── Empty ── */
        .lh-empty         { grid-column: 1/-1; text-align: center; padding: 80px 20px; }
        .lh-empty-icon    { font-size: 2.5rem; margin-bottom: 14px; display: block; }
        .lh-empty-text    { font-family: 'Source Serif 4', serif; font-size: 1.1rem; font-weight: 700; color: var(--kblue); }
        .lh-empty-sub     { font-size: 0.82rem; margin-top: 6px; color: var(--muted); }

        /* ── Footer ── */
        .lh-footer        { margin: 40px 40px 0; padding: 18px 0; border-top: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
        .lh-footer-left   { font-size: 0.75rem; color: var(--subtle); }
        .lh-footer-left strong { color: var(--kblue); font-weight: 600; }
        .lh-footer-right  { font-size: 0.7rem; color: var(--subtle); }

        /* ── Modal ── */
        .modal-overlay    { position: fixed; inset: 0; background: rgba(0,0,0,.45); z-index: 999; display: flex; align-items: center; justify-content: center; padding: 20px; backdrop-filter: blur(3px); }
        .modal-box        { background: #fff; border-radius: 10px; width: 100%; max-width: 440px; box-shadow: 0 20px 60px rgba(0,0,0,.2); overflow: hidden; }
        .modal-header     { background: var(--kblue); padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; }
        .modal-title      { font-family: 'Source Serif 4', serif; font-size: 1rem; font-weight: 700; color: #fff; }
        .modal-close      { background: transparent; border: none; color: rgba(255,255,255,.7); font-size: 16px; cursor: pointer; padding: 2px 6px; border-radius: 4px; }
        .modal-close:hover { color: #fff; background: rgba(255,255,255,.1); }
        .modal-body       { padding: 22px 20px 6px; }

        .form-field       { margin-bottom: 16px; }
        .form-label       { display: block; font-size: 0.78rem; font-weight: 600; color: var(--text); margin-bottom: 5px; text-transform: uppercase; letter-spacing: 0.5px; }
        .form-label-opt   { font-weight: 400; text-transform: none; letter-spacing: 0; font-size: 0.75rem; color: var(--muted); }
        .form-input       { width: 100%; padding: 9px 12px; border: 1px solid var(--border); border-radius: 6px; font-family: 'Source Sans 3', sans-serif; font-size: 0.88rem; color: var(--text); outline: none; transition: border-color .15s; background: #fff; }
        .form-input:focus { border-color: var(--kmid); box-shadow: 0 0 0 3px rgba(0,94,184,.1); }
        .form-error       { font-size: 0.78rem; color: var(--danger); margin-bottom: 14px; }

        .color-row        { display: flex; gap: 7px; flex-wrap: wrap; margin-top: 6px; }
        .color-swatch     { width: 26px; height: 26px; border-radius: 50%; border: 2px solid transparent; cursor: pointer; transition: transform .12s; }
        .color-swatch:hover { transform: scale(1.15); }
        .color-swatch.sel { border-color: #333; transform: scale(1.15); }
        .emoji-row        { display: flex; gap: 5px; flex-wrap: wrap; margin-top: 6px; }
        .emoji-btn        { width: 30px; height: 30px; border-radius: 6px; border: 1px solid var(--border); background: transparent; cursor: pointer; font-size: 15px; display: flex; align-items: center; justify-content: center; transition: all .12s; }
        .emoji-btn:hover  { background: var(--bg); border-color: var(--kmid); }
        .emoji-btn.sel    { background: rgba(0,94,184,.08); border-color: var(--kmid); }

        .modal-actions    { padding: 16px 20px 20px; display: flex; justify-content: flex-end; gap: 8px; }
        .btn-primary      { padding: 9px 22px; background: var(--kblue); color: #fff; border: none; border-radius: 6px; font-family: 'Source Sans 3', sans-serif; font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: background .15s; }
        .btn-primary:hover { background: var(--kmid); }
        .btn-ghost        { padding: 9px 18px; background: transparent; color: var(--muted); border: 1px solid var(--border); border-radius: 6px; font-family: 'Source Sans 3', sans-serif; font-size: 0.85rem; cursor: pointer; transition: all .15s; }
        .btn-ghost:hover  { border-color: var(--muted); color: var(--text); }
        .btn-danger       { padding: 9px 22px; background: var(--danger); color: #fff; border: none; border-radius: 6px; font-family: 'Source Sans 3', sans-serif; font-size: 0.85rem; font-weight: 600; cursor: pointer; }
        .btn-danger:hover { background: #b91c1c; }

        .confirm-msg      { padding: 20px 20px 0; font-size: 0.92rem; color: var(--text); line-height: 1.5; }

        /* toast */
        .toast            { position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%); background: #1A1F36; color: #fff; padding: 10px 20px; border-radius: 8px; font-size: 0.82rem; font-weight: 500; z-index: 9999; box-shadow: 0 4px 20px rgba(0,0,0,.25); pointer-events: none; animation: toastIn .2s ease; }
        @keyframes toastIn { from { opacity: 0; transform: translateX(-50%) translateY(8px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }

        @media (max-width: 640px) {
          .lh-header      { padding: 0 16px; }
          .lh-hero        { padding: 24px 20px 20px; }
          .lh-hero-badge  { display: none; }
          .lh-tabs-wrap   { padding: 14px 20px; }
          .lh-grid        { padding: 16px; gap: 14px; }
          .lh-stats       { display: none; }
          .lh-footer      { margin: 32px 20px 0; }
          .lh-edit-banner { padding: 9px 16px; }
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

          <div className="lh-header-right">
            <div className="lh-stats">
              <div className="lh-stat">
                <span className="lh-stat-num">{data.length}</span>
                <span className="lh-stat-label">Groups</span>
              </div>
              <div className="lh-stat">
                <span className="lh-stat-num">{totalLinks}</span>
                <span className="lh-stat-label">Links</span>
              </div>
            </div>
            <button
              className={`btn-hdr ${editMode ? "btn-hdr-active" : "btn-hdr-outline"}`}
              onClick={() => setEditMode((v) => !v)}
            >
              {editMode ? "✓ Done Editing" : "✏️ Edit"}
            </button>
          </div>
        </header>

        {/* ── Edit banner ── */}
        {editMode && (
          <div className="lh-edit-banner">
            <span>
              ✏️ <strong>Edit mode on</strong> — Use <strong>＋</strong> to add, <strong>✎</strong> to edit, <strong>✕</strong> to delete. Changes save automatically.
            </span>
            <button className="btn-reset" onClick={resetToDefault}>↩ Reset to default</button>
          </div>
        )}

        {/* ── Hero ── */}
        <div className="lh-hero">
          <div>
            <div className="lh-hero-eyebrow">Digital &amp; Design · Internal Tools</div>
            <h1>All your tools,<br /><em>one place.</em></h1>
            <p className="lh-hero-sub">
              Your team's go-to command centre — every link organised by group and searchable in seconds.
            </p>
          </div>
          <div className="lh-hero-badge">{totalLinks} Links · {data.length} Groups</div>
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
                  : `${data.find((d) => d.group === g)?.icon} ${g}`}
              </button>
            ))}
          </div>
        </div>

        {/* ── Cards Grid ── */}
        <div className="lh-grid">

          {/* Add Group card (edit mode only) */}
          {editMode && activeGroup === "All" && (
            <div className="lh-add-group-card"
              onClick={() => setGroupModal({ mode: "add" })}>
              <div className="lh-add-group-inner">
                <div>＋</div>
                <div>Add New Group</div>
              </div>
            </div>
          )}

          {filtered.length === 0 && !editMode ? (
            <div className="lh-empty">
              <span className="lh-empty-icon">🔍</span>
              <div className="lh-empty-text">No links found</div>
              <div className="lh-empty-sub">Try a different keyword or group filter</div>
            </div>
          ) : (
            filtered.map((group) => (
              <div className={`lh-group${editMode ? " edit-mode" : ""}`} key={group.group}>

                {/* Group header */}
                <div className="lh-group-header">
                  <span className="lh-group-accent" style={{ background: group.color }} />
                  <div className="lh-group-icon" style={{ background: group.color + "18" }}>
                    {group.icon}
                  </div>
                  <span className="lh-group-name" style={{ color: group.color }}>
                    {group.group}
                  </span>

                  {!editMode && (
                    <span className="lh-group-count" style={{ background: group.color + "15", color: group.color }}>
                      {group.links.length}
                    </span>
                  )}

                  {editMode && (
                    <div className="lh-group-hdr-acts">
                      {/* Add link */}
                      <button className="btn-icon btn-icon-add" title="Add link"
                        onClick={() => setLinkModal({ mode: "add", groupName: group.group })}>＋</button>
                      {/* Edit group */}
                      <button className="btn-icon btn-icon-edit" title="Edit group"
                        onClick={() => setGroupModal({ mode: "edit", groupName: group.group, current: group })}>✎</button>
                      {/* Delete group */}
                      <button className="btn-icon btn-icon-del" title="Delete group"
                        onClick={() => setConfirmDel({ type: "group", groupName: group.group })}>🗑</button>
                    </div>
                  )}
                </div>

                {/* Links */}
                <div className="lh-links-list">
                  {group.links.map((link) => (
                    <a
                      key={link.title}
                      href={editMode ? undefined : link.url}
                      target={editMode ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="lh-link"
                      style={editMode ? { cursor: "default" } : {}}
                      onClick={editMode ? (e) => e.preventDefault() : undefined}
                    >
                      <div className="lh-link-dot" style={{ background: group.color }} />
                      <div className="lh-link-info">
                        <div className="lh-link-title">{link.title}</div>
                        <div className="lh-link-desc">{link.desc || link.url}</div>
                      </div>
                      {editMode ? (
                        <div className="lh-link-actions">
                          <button className="btn-icon btn-icon-edit" title="Edit link"
                            onClick={(e) => { e.preventDefault(); setLinkModal({ mode: "edit", groupName: group.group, link }); }}>
                            ✎
                          </button>
                          <button className="btn-icon btn-icon-del" title="Delete link"
                            onClick={(e) => { e.preventDefault(); setConfirmDel({ type: "link", groupName: group.group, linkTitle: link.title }); }}>
                            ✕
                          </button>
                        </div>
                      ) : (
                        <span className="lh-link-arrow">↗</span>
                      )}
                    </a>
                  ))}

                  {editMode && (
                    <button className="lh-add-link-row"
                      onClick={() => setLinkModal({ mode: "add", groupName: group.group })}>
                      ＋&nbsp; Add link to {group.group}
                    </button>
                  )}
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
            All changes auto-saved to browser storage
          </div>
        </footer>
      </div>

      {/* ── Link Modal (Add / Edit) ── */}
      {linkModal && (
        <Modal
          title={linkModal.mode === "add" ? `Add Link — ${linkModal.groupName}` : `Edit Link — ${linkModal.groupName}`}
          onClose={() => setLinkModal(null)}
        >
          <LinkForm
            initial={linkModal.mode === "edit"
              ? { title: linkModal.link.title, url: linkModal.link.url, desc: linkModal.link.desc || "" }
              : { title: "", url: "", desc: "" }
            }
            groupName={linkModal.groupName}
            isEdit={linkModal.mode === "edit"}
            onSave={handleSaveLink}
            onClose={() => setLinkModal(null)}
          />
        </Modal>
      )}

      {/* ── Group Modal (Add / Edit) ── */}
      {groupModal && (
        <Modal
          title={groupModal.mode === "add" ? "Add New Group" : `Edit Group — ${groupModal.groupName}`}
          onClose={() => setGroupModal(null)}
        >
          <GroupForm
            initial={groupModal.mode === "edit"
              ? { group: groupModal.current.group, icon: groupModal.current.icon, color: groupModal.current.color }
              : { group: "", icon: "🔗", color: COLOR_PALETTE[0] }
            }
            isEdit={groupModal.mode === "edit"}
            onSave={handleSaveGroup}
            onClose={() => setGroupModal(null)}
          />
        </Modal>
      )}

      {/* ── Confirm Delete ── */}
      {confirmDel && (
        <Confirm
          message={
            confirmDel.type === "link"
              ? `Delete "${confirmDel.linkTitle}" from ${confirmDel.groupName}?`
              : `Delete the entire "${confirmDel.groupName}" group and all its links? This cannot be undone.`
          }
          onConfirm={handleConfirm}
          onCancel={() => setConfirmDel(null)}
        />
      )}
    </>
  );
}
