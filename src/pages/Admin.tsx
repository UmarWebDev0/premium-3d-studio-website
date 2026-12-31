import { useEffect, useState } from "react";
import { readInquiries, writeInquiries, inquiryText, type Inquiry } from "../lib/inquiries";
import { PROJECTS } from "../content/projects";
import { SERVICES } from "../content/services";
import { SITE } from "../content/site";
import { Link } from "../lib/router";
import { Logo } from "../components/ui";

const TABS = ["Overview", "Inquiries", "Projects", "Services", "Settings"] as const;
const STATUSES: Inquiry["status"][] = ["New", "Reviewing", "Quoted", "Closed"];

/** UI-only dashboard. It has NO authentication: add a protected backend before deploying. */
export default function Admin() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Overview");
  const [list, setList] = useState<Inquiry[]>(readInquiries);
  const [sel, setSel] = useState<string | null>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    const meta = Object.assign(document.createElement("meta"), { name: "robots", content: "noindex,nofollow" });
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  const save = (next: Inquiry[]) => {
    setList(next);
    writeInquiries(next);
  };
  const shown = list.filter((i) => `${i.name} ${i.email} ${i.services.join(" ")}`.toLowerCase().includes(q.toLowerCase()));
  const current = list.find((i) => i.id === sel);
  const exportJson = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(list, null, 2)], { type: "application/json" }));
    Object.assign(document.createElement("a"), { href: url, download: "inquiries.json" }).click();
    URL.revokeObjectURL(url);
  };

  const table = (rows: Inquiry[]) =>
    rows.length === 0 ? (
      <p className="adm-empty">No enquiries saved in this browser yet. Submit the contact form to see one here.</p>
    ) : (
      <div className="adm-table">
        <table>
          <thead><tr><th>Name</th><th>Services</th><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            {rows.map((i) => (
              <tr key={i.id} className={sel === i.id ? "is-on" : ""}>
                <td><button onClick={() => { setSel(i.id); setTab("Inquiries"); }}><b>{i.name}</b><small>{i.email}</small></button></td>
                <td>{i.services.join(", ")}</td>
                <td>{new Date(i.createdAt).toLocaleDateString()}</td>
                <td>
                  <select aria-label={`Status for ${i.name}`} value={i.status} onChange={(e) => save(list.map((x) => (x.id === i.id ? { ...x, status: e.target.value as Inquiry["status"] } : x)))}>
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );

  return (
    <div className="adm">
      <aside>
        <div className="adm-brand"><Logo size={28} /><b>{SITE.name}</b><span className="chip">Admin</span></div>
        <nav aria-label="Dashboard">
          {TABS.map((t) => <button key={t} aria-current={tab === t ? "page" : undefined} onClick={() => setTab(t)}>{t}</button>)}
        </nav>
        <Link to="/" className="tlink">← View website</Link>
      </aside>
      <main>
        <p className="adm-warn" role="note">Interface preview. There is no login, database or server yet, so do not publish this route without protection.</p>
        <h1>{tab}</h1>
        {tab === "Overview" && (
          <>
            <div className="adm-stats">
              {[["Saved enquiries", list.length], ["New", list.filter((i) => i.status === "New").length], ["Concept projects", PROJECTS.filter((p) => p.concept).length], ["Services", SERVICES.length]].map(([k, v]) => (
                <div key={k}><span>{k}</span><b>{v}</b></div>
              ))}
            </div>
            <div className="adm-panel">
              <h2>Pipeline</h2>
              {STATUSES.map((s) => {
                const n = list.filter((i) => i.status === s).length;
                return <div className="adm-bar" key={s}><span>{s}</span><i><b style={{ width: `${list.length ? (n / list.length) * 100 : 0}%` }} /></i><em>{n}</em></div>;
              })}
            </div>
            <div className="adm-panel"><h2>Recent enquiries</h2>{table(list.slice(0, 4))}</div>
          </>
        )}
        {tab === "Inquiries" && (
          <>
            <div className="adm-tools">
              <input type="search" placeholder="Search enquiries" aria-label="Search enquiries" value={q} onChange={(e) => setQ(e.target.value)} />
              <button onClick={exportJson} disabled={!list.length}>Export JSON</button>
            </div>
            <div className="adm-panel">{table(shown)}</div>
            {current && (
              <div className="adm-panel">
                <h2>{current.name}</h2>
                <pre>{inquiryText(current)}</pre>
                <div className="adm-tools">
                  <a href={`mailto:${current.email}`}>Reply by email</a>
                  <button onClick={() => { if (window.confirm("Delete this enquiry from this browser?")) { save(list.filter((x) => x.id !== current.id)); setSel(null); } }}>Delete</button>
                </div>
              </div>
            )}
          </>
        )}
        {tab === "Projects" && (
          <div className="adm-panel adm-table">
            <table>
              <thead><tr><th>Project</th><th>Category</th><th>Type</th><th /></tr></thead>
              <tbody>{PROJECTS.map((p) => <tr key={p.slug}><td><b>{p.title} {p.accentWord}</b></td><td>{p.label}</td><td>{p.concept ? "Concept / demo" : "Client"}</td><td><Link to={`/work/${p.slug}`} className="tlink">Open</Link></td></tr>)}</tbody>
            </table>
            <p className="adm-empty">Edit projects in src/content/projects.ts.</p>
          </div>
        )}
        {tab === "Services" && (
          <div className="adm-panel adm-table">
            <table>
              <thead><tr><th>Service</th><th>Deliverables</th><th /></tr></thead>
              <tbody>{SERVICES.map((s) => <tr key={s.id}><td><b>{s.title}</b></td><td>{s.deliverables.join(", ")}</td><td><Link to={`/services/${s.id}`} className="tlink">Open</Link></td></tr>)}</tbody>
            </table>
            <p className="adm-empty">Edit services in src/content/services.ts.</p>
          </div>
        )}
        {tab === "Settings" && (
          <div className="adm-panel">
            <h2>Studio details</h2>
            <dl className="adm-dl">{[["Name", SITE.name], ["Email", SITE.email], ["Phone", SITE.phone], ["Location", SITE.location]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <p className="adm-empty">Read-only until a backend exists. Edit src/content/site.ts.</p>
          </div>
        )}
      </main>
    </div>
  );
}
