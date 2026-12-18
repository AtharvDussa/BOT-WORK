import { useCallback, useEffect, useState } from "react"
import type { AcademicProject, ComponentProduct } from "../catalogueData"
import "../catalogue.css"

const apiBase = import.meta.env.VITE_API_URL || ""
async function adminRequest<T>(path: string, token: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${apiBase}/api${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, ...options.headers },
  })
  const payload = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(payload.error || `Request failed (${response.status})`)
  return payload as T
}

export default function CatalogueAdmin() {
  const token = sessionStorage.getItem("bot-admin-token") || ""
  const [tab, setTab] = useState<"projects" | "components" | "bom">("projects")
  const [projects, setProjects] = useState<AcademicProject[]>([])
  const [components, setComponents] = useState<ComponentProduct[]>([])
  const [draft, setDraft] = useState<AcademicProject | null>(null)
  const [componentDraft, setComponentDraft] = useState<ComponentProduct | null>(null)
  const [bomId, setBomId] = useState(0)
  const [approved, setApproved] = useState(false)
  const [notice, setNotice] = useState("")
  const [error, setError] = useState("")

  const load = useCallback(async () => {
    if (!token) return
    try {
      const [p, c] = await Promise.all([
        adminRequest<AcademicProject[]>("/admin/academic/projects", token),
        adminRequest<ComponentProduct[]>("/admin/components", token),
      ])
      setProjects(p); setComponents(c)
      setBomId((current) => current || p[0]?.id || 0)
      setError("")
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load catalogue data.")
    }
  }, [token])

  useEffect(() => { void load() }, [load])

  const editorOpen = draft !== null || componentDraft !== null
  useEffect(() => {
    if (!editorOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDraft(null)
        setComponentDraft(null)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [editorOpen])

  const run = async (task: () => Promise<unknown>, message: string) => {
    try { await task(); setNotice(message); setError(""); await load() }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Request failed.") }
  }

  return (
    <div className="cat-admin">
      <div className="admin-panel-header">
        <div><h2>Catalogue management</h2><p>Imported from Component_Kit Pricing.pdf. Source prices are preserved.</p></div>
      </div>
      <div className="cat-tabs">
        <button className={tab === "projects" ? "active" : ""} onClick={() => setTab("projects")}>Academic Projects ({projects.length})</button>
        <button className={tab === "components" ? "active" : ""} onClick={() => setTab("components")}>Components ({components.length})</button>
        <button className={tab === "bom" ? "active" : ""} onClick={() => setTab("bom")}>BOM Approvals</button>
      </div>
      {notice && <div className="cat-warning">{notice}</div>}
      {error && <div className="cat-warning">{error}</div>}

      {tab === "projects" && (
        <>
          <button className="btn btn-primary" onClick={() => setDraft({ ...projects[0], id: 0, displayName: "", sourceName: "", price: null, threeDPrice: null } as AcademicProject)}>Add project</button>
          <table className="cat-table">
            <thead><tr><th>Project</th><th>Grade</th><th>Price</th><th>3D Body</th><th>BOM</th><th>Image</th><th>Actions</th></tr></thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id}>
                  <td><strong className="project-title">{project.displayName}</strong>{project.sourceName && project.sourceName.trim().toLowerCase() !== project.displayName.trim().toLowerCase() && <small className="admin-cell-subtitle">{project.sourceName}</small>}</td>
                  <td>{project.grade}</td><td>{project.price === null ? "Contact" : `₹${project.price}`}</td>
                  <td>{project.threeDPrice === null ? "—" : `₹${project.threeDPrice}`}</td>
                  <td>{project.bomVerified ? "Verified" : "Suggested"}</td>
                  <td><ImageField value={project.image} onChange={(image) => setDraft({ ...project, image })} /></td>
                  <td>
                    <button className="admin-table-action" onClick={() => setDraft({ ...project })}>Edit</button>
                    <button className="admin-table-action" onClick={() => { if (window.confirm(`Delete ${project.displayName}?`)) void run(() => adminRequest(`/admin/academic/projects/${project.id}`, token, { method: "DELETE" }), "Project deleted.") }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {draft && (
            <div className="cat-modal-backdrop" role="presentation" onClick={() => setDraft(null)}>
              <div className="cat-modal cat-modal-form" role="dialog" aria-modal="true" aria-label={draft.id ? "Edit project" : "Add project"} onClick={(e) => e.stopPropagation()}>
                <button className="cat-modal-close" onClick={() => setDraft(null)} aria-label="Close project editor">×</button>
                <h3>{draft.id ? "Edit" : "Add"} project</h3>
                <div className="cat-inline-grid">
                  <label>Display name<input value={draft.displayName} onChange={(e) => setDraft({ ...draft, displayName: e.target.value })} /></label>
                  <label>Source name<input value={draft.sourceName} onChange={(e) => setDraft({ ...draft, sourceName: e.target.value })} /></label>
                  <label>Grade<input value={draft.grade} onChange={(e) => setDraft({ ...draft, grade: e.target.value })} /></label>
                  <label>Category<input value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} /></label>
                  <label>Price (blank = contact)<input type="number" value={draft.price ?? ""} onChange={(e) => setDraft({ ...draft, price: e.target.value === "" ? null : Number(e.target.value) })} /></label>
                  <label>3D body price<input type="number" value={draft.threeDPrice ?? ""} onChange={(e) => setDraft({ ...draft, threeDPrice: e.target.value === "" ? null : Number(e.target.value) })} /></label>
                  <label>Difficulty<input value={draft.difficulty} onChange={(e) => setDraft({ ...draft, difficulty: e.target.value })} /></label>
                  <label>Availability<input value={draft.availability} onChange={(e) => setDraft({ ...draft, availability: e.target.value })} /></label>
                  <label className="wide">Image URL<input value={draft.image} onChange={(e) => setDraft({ ...draft, image: e.target.value })} /></label>
                  <label className="wide">Description<textarea rows={2} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} /></label>
                </div>
                <div className="cat-modal-actions">
                  <button className="btn btn-primary" onClick={() => void run(async () => {
                    const { id, ...body } = draft
                    await adminRequest(id ? `/admin/academic/projects/${id}` : "/admin/academic/projects", token, { method: id ? "PUT" : "POST", body: JSON.stringify(body) })
                    setDraft(null)
                  }, "Project saved.")}>Save project</button>
                  <button className="btn btn-outline" onClick={() => setDraft(null)}>Cancel</button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {tab === "components" && (
        <>
          <button className="btn btn-primary" onClick={() => setComponentDraft({ id: 0, name: "", category: "Other Electronic Components", price: null, description: "", specifications: [], availability: "In Stock", image: "" })}>Add component</button>
          <table className="cat-table">
            <thead><tr><th>Component</th><th>Category</th><th>Price</th><th>Availability</th><th>Actions</th></tr></thead>
            <tbody>
              {components.map((component) => (
                <tr key={component.id}>
                  <td><strong>{component.name}</strong></td><td>{component.category}</td>
                  <td>{component.price === null ? "Contact" : `₹${component.price}`}</td><td>{component.availability}</td>
                  <td>
                    <button className="admin-table-action" onClick={() => setComponentDraft({ ...component })}>Edit</button>
                    <button className="admin-table-action" onClick={() => { if (window.confirm(`Delete ${component.name}?`)) void run(() => adminRequest(`/admin/components/${component.id}`, token, { method: "DELETE" }), "Component deleted.") }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {componentDraft && (
            <div className="cat-modal-backdrop" role="presentation" onClick={() => setComponentDraft(null)}>
              <div className="cat-modal cat-modal-form" role="dialog" aria-modal="true" aria-label={componentDraft.id ? "Edit component" : "Add component"} onClick={(e) => e.stopPropagation()}>
                <button className="cat-modal-close" onClick={() => setComponentDraft(null)} aria-label="Close component editor">×</button>
                <h3>{componentDraft.id ? "Edit" : "Add"} component</h3>
                <div className="cat-inline-grid">
                  <label>Name<input value={componentDraft.name} onChange={(e) => setComponentDraft({ ...componentDraft, name: e.target.value })} /></label>
                  <label>Category<input value={componentDraft.category} onChange={(e) => setComponentDraft({ ...componentDraft, category: e.target.value })} /></label>
                  <label>Price<input type="number" value={componentDraft.price ?? ""} onChange={(e) => setComponentDraft({ ...componentDraft, price: e.target.value === "" ? null : Number(e.target.value) })} /></label>
                  <label>Availability<input value={componentDraft.availability} onChange={(e) => setComponentDraft({ ...componentDraft, availability: e.target.value })} /></label>
                  <label className="wide">Image URL<input value={componentDraft.image || ""} onChange={(e) => setComponentDraft({ ...componentDraft, image: e.target.value })} placeholder="/catalogue/components/your-image.jpg" /></label>
                  <label className="wide">Description<textarea rows={2} value={componentDraft.description} onChange={(e) => setComponentDraft({ ...componentDraft, description: e.target.value })} /></label>
                </div>
                <div className="cat-modal-actions">
                  <button className="btn btn-primary" onClick={() => void run(async () => {
                    const { id, ...body } = componentDraft
                    await adminRequest(id ? `/admin/components/${id}` : "/admin/components", token, { method: id ? "PUT" : "POST", body: JSON.stringify(body) })
                    setComponentDraft(null)
                  }, "Component saved.")}>Save component</button>
                  <button className="btn btn-outline" onClick={() => setComponentDraft(null)}>Cancel</button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {tab === "bom" && (
        <div className="cat-modal-inline">
          <h3>Approve a project Bill of Materials</h3>
          <p className="cat-note">Only verified BOMs are shown as official. The suggested list below is editable before approval.</p>
          <label>Project<select value={bomId} onChange={(e) => setBomId(Number(e.target.value))}>{projects.map((project) => <option key={project.id} value={project.id}>{project.displayName}</option>)}</select></label>
          <textarea
            rows={8}
            defaultValue={JSON.stringify(projects.find((project) => project.id === bomId)?.suggestedComponents || [], null, 2)}
            key={bomId}
            id="bom-items"
          />
          <label className="cat-variants"><input type="checkbox" checked={approved} onChange={(e) => setApproved(e.target.checked)} /> Mark this BOM as verified</label>
          <button className="btn btn-primary" onClick={() => void run(() => adminRequest(`/admin/academic/projects/${bomId}/bom`, token, {
            method: "PUT",
            body: JSON.stringify({ approved, items: JSON.parse((document.getElementById("bom-items") as HTMLTextAreaElement).value) }),
          }), "BOM saved.")}>Save BOM</button>
        </div>
      )}
    </div>
  )
}

function ImageField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <input value={value} onChange={(e) => onChange(e.target.value)} aria-label="Image URL" />
}
