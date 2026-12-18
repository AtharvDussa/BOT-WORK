import { useEffect, useMemo, useState } from "react"
import {
  academicProjects,
  componentProducts,
  GRADES,
  COMPONENT_CATEGORIES,
  type AcademicProject,
  type ComponentProduct,
} from "../catalogueData"
import logo from "../assets/brand-logo.png"
import "../catalogue.css"

const money = (n: number | null) =>
  n === null ? "Contact for Pricing" : `₹${n.toLocaleString("en-IN")}`

const apiBase = import.meta.env.VITE_API_URL || "https://bot-work-production-44c5.up.railway.app"

async function loadCatalogue<T>(path: string, fallback: T[]): Promise<T[]> {
  try {
    const response = await fetch(`${apiBase}/api${path}`)
    if (!response.ok) return fallback
    const data = await response.json()
    return Array.isArray(data) && data.length ? data as T[] : fallback
  } catch {
    return fallback
  }
}

export type CatalogueCartLine = {
  id: string
  productId?: number
  name: string
  price: number | null
  quantity: number
  image: string
}
type CartLine = CatalogueCartLine

const CART_KEY = "bot-catalogue-cart"
function readCart(): CartLine[] {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]") as CartLine[]
  } catch {
    return []
  }
}
function saveCart(lines: CartLine[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(lines))
  window.dispatchEvent(new CustomEvent("catalogue-cart", { detail: lines.length }))
}
export function clearCatalogueCart() {
  localStorage.removeItem(CART_KEY)
  window.dispatchEvent(new CustomEvent("catalogue-cart", { detail: 0 }))
}
function addLine(line: CartLine) {
  const lines = readCart()
  const found = lines.find((item) => item.id === line.id)
  if (found) found.quantity += line.quantity
  else lines.push(line)
  saveCart(lines)
}

function Image({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={(event) => {
        const image = event.currentTarget
        if (image.src !== logo) image.src = logo
      }}
    />
  )
}

function EnquiryModal({
  title,
  onClose,
  notify,
}: {
  title: string
  onClose: () => void
  notify: (message: string) => void
}) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  return (
    <div className="cat-modal-backdrop" role="presentation" onClick={onClose}>
      <div className="cat-modal" role="dialog" aria-modal="true" aria-label="Enquiry" onClick={(e) => e.stopPropagation()}>
        <button className="cat-modal-close" onClick={onClose} aria-label="Close enquiry">×</button>
        <h3>Enquire about {title}</h3>
        <p>Tell us what you need and our team will get back to you.</p>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" type="email" />
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your message" aria-label="Your message" rows={4} />
        <button
          className="btn btn-primary"
          onClick={() => {
            if (!name.trim() || !email.trim()) {
              notify("Please enter your name and email address.")
              return
            }
            notify("Enquiry submitted. Our team will contact you shortly.")
            onClose()
          }}
        >
          Send enquiry
        </button>
      </div>
    </div>
  )
}

function CartDrawer({
  open,
  onClose,
  onCheckout,
}: {
  open: boolean
  onClose: () => void
  onCheckout: (lines: CatalogueCartLine[]) => void
}) {
  const [lines, setLines] = useState<CartLine[]>(readCart)
  useEffect(() => {
    if (open) setLines(readCart())
  }, [open])
  if (!open) return null
  const total = lines.reduce((sum, line) => sum + (line.price || 0) * line.quantity, 0)
  return (
    <div className="cat-modal-backdrop" role="presentation" onClick={onClose}>
      <aside className="cat-cart" onClick={(e) => e.stopPropagation()}>
        <div className="cat-cart-head">
          <h3>Your catalogue cart</h3>
          <button onClick={onClose} aria-label="Close cart">×</button>
        </div>
        {lines.length === 0 ? (
          <div className="cat-empty">Your catalogue cart is empty. Add a project or component to get started.</div>
        ) : (
          <>
            {lines.map((line) => (
              <div className="cat-cart-line" key={line.id}>
                <Image src={line.image} alt={line.name} />
                <div>
                  <strong>{line.name}</strong>
                  <span>{money(line.price)} × {line.quantity}</span>
                </div>
                <button
                  onClick={() => {
                    const next = lines.filter((item) => item.id !== line.id)
                    setLines(next)
                    saveCart(next)
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
            <div className="cat-cart-total"><span>Estimated total</span><strong>{money(total)}</strong></div>
            <p className="cat-note">Your items will be moved to the main cart, where you can complete payment and place the order.</p>
            <button className="btn btn-primary" onClick={() => { onCheckout(lines); onClose() }}>Proceed to Checkout</button>
          </>
        )}
      </aside>
    </div>
  )
}

export function AcademicCatalogue({
  notify,
  onCheckout,
}: {
  notify: (message: string) => void
  onCheckout: (lines: CatalogueCartLine[]) => void
}) {
  const [projects, setProjects] = useState<AcademicProject[]>(academicProjects)
  const [selected, setSelected] = useState<AcademicProject | null>(null)
  const [enquiry, setEnquiry] = useState<string | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  useEffect(() => {
    void loadCatalogue<AcademicProject>("/academic/projects", academicProjects).then(setProjects)
  }, [])
  const [search, setSearch] = useState("")
  const [grade, setGrade] = useState("All Grades")
  const [difficulty, setDifficulty] = useState("All Levels")
  const [category, setCategory] = useState("All Categories")
  const [sort, setSort] = useState("Recommended")

  const list = useMemo(() => {
    let result = projects.filter((project) => {
      const q = search.trim().toLowerCase()
      return (
        (!q || `${project.displayName} ${project.sourceName} ${project.grade}`.toLowerCase().includes(q)) &&
        (grade === "All Grades" || project.grade === grade) &&
        (difficulty === "All Levels" || project.difficulty === difficulty) &&
        (category === "All Categories" || project.category === category)
      )
    })
    if (sort === "Price: Low to High") result = [...result].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity))
    if (sort === "Price: High to Low") result = [...result].sort((a, b) => (b.price ?? -1) - (a.price ?? -1))
    if (sort === "Name: A to Z") result = [...result].sort((a, b) => a.displayName.localeCompare(b.displayName))
    if (sort === "Grade") result = [...result].sort((a, b) => GRADES.indexOf(a.grade) - GRADES.indexOf(b.grade))
    return result
  }, [projects, search, grade, difficulty, category, sort])

  if (selected) {
    return <ProjectDetail project={selected} onBack={() => setSelected(null)} notify={notify} onEnquire={setEnquiry} onCart={() => setCartOpen(true)} />
  }

  return (
    <main className="cat-page container">
      <div className="cat-hero">
        <div>
          <span className="cat-eyebrow">ACADEMIC YEAR 2026–27</span>
          <h1>Academic Robotics Projects</h1>
          <p>Every project is a hands-on learning experience — from LKG paper circuits to Grade 10–12 STEM kits. Explore by grade, compare prices and choose a 3D body variant where available.</p>
        </div>
        <button className="btn btn-outline" onClick={() => setCartOpen(true)}>View catalogue cart</button>
      </div>

      <div className="cat-filters">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search projects, grades…" aria-label="Search academic projects" />
        <select value={grade} onChange={(e) => setGrade(e.target.value)} aria-label="Filter by grade">
          <option>All Grades</option>
          {GRADES.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} aria-label="Filter by difficulty">
          <option>All Levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by project type">
          <option>All Categories</option><option>Robotics</option><option>Electronics</option><option>Software</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort projects">
          <option>Recommended</option><option>Price: Low to High</option><option>Price: High to Low</option><option>Name: A to Z</option><option>Grade</option>
        </select>
      </div>

      <div className="cat-count">{list.length} of {projects.length} projects</div>
      {list.length === 0 ? (
        <div className="cat-empty">No projects match those filters. Try a different grade or search term.</div>
      ) : (
        <div className="cat-grid">
          {list.map((project) => (
            <article className="cat-card" key={project.id}>
              <div className="cat-card-image">
                <Image src={project.image} alt={project.displayName} />
                <span className="cat-chip">{project.grade}</span>
              </div>
              <div className="cat-card-body">
                <div className="cat-card-tags"><span>{project.category}</span><span>{project.difficulty}</span></div>
                <h3>{project.displayName}</h3>
                <p>{project.description}</p>
                <div className="cat-price">
                  <strong>{money(project.price)}</strong>
                  {project.threeDPrice !== null && <span>With 3D body: {money(project.threeDPrice)}</span>}
                </div>
                <div className="cat-card-actions">
                  <button className="btn btn-primary" onClick={() => setSelected(project)}>View Details</button>
                  <button className="btn btn-outline" onClick={() => setEnquiry(project.displayName)}>Enquire Now</button>
                </div>
                <button
                  className="cat-link"
                  disabled={project.price === null}
                  title={project.price === null ? "Contact for Pricing — please enquire" : undefined}
                  onClick={() => {
                    addLine({ id: `project-${project.id}`, productId: 10000 + project.id, name: project.displayName, price: project.price, quantity: 1, image: project.image })
                    notify(`${project.displayName} added to your catalogue cart.`)
                  }}
                >
                  {project.price === null ? "Enquire for Pricing" : "Add to Cart"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      {enquiry && <EnquiryModal title={enquiry} onClose={() => setEnquiry(null)} notify={notify} />}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onCheckout={onCheckout} />
    </main>
  )
}

export function ProjectDetail({
  project,
  onBack,
  notify,
  onEnquire,
  onCart,
}: {
  project: AcademicProject
  onBack: () => void
  notify: (message: string) => void
  onEnquire: (title: string | null) => void
  onCart: () => void
}) {
  const [variant, setVariant] = useState<"standard" | "3d">("standard")
  const [tab, setTab] = useState("Overview")
  const activePrice = variant === "3d" && project.threeDPrice !== null ? project.threeDPrice : project.price
  const bomVerified = project.bomVerified === true
  const bomTotal = project.suggestedComponents.reduce((sum, item) => sum + (item.unitPrice || 0) * item.quantity, 0)
  const related = academicProjects.filter((p) => p.grade === project.grade && p.id !== project.id).slice(0, 4)
  const tabs = ["Overview", "How It Works", "Required Components", "Technical Specifications", "Learning Outcomes", "Project Images", "Related Projects", "FAQ"]

  return (
    <main className="cat-page container">
      <button className="cat-back" onClick={onBack}>← Back to Academic Projects</button>
      <div className="cat-detail">
        <div className="cat-gallery">
          <Image src={project.image} alt={project.displayName} className="cat-main-image" />
          <div className="cat-thumbs">
            <Image src={project.image} alt={`${project.displayName} view 1`} />
            <Image src={project.image} alt={`${project.displayName} view 2`} />
            <Image src={project.image} alt={`${project.displayName} view 3`} />
          </div>
          <p className="cat-note">Reference illustration for learning purposes. Final kit imagery is confirmed by the admin team.</p>
        </div>
        <div className="cat-buy">
          <span className="cat-chip">{project.grade}</span>
          <h1>{project.displayName}</h1>
          <p className="cat-source">Source name: {project.sourceName}</p>
          <div className="cat-price-big">{money(activePrice)}</div>
          {project.threeDPrice !== null && (
            <div className="cat-variants">
              <label><input type="radio" checked={variant === "standard"} onChange={() => setVariant("standard")} /> Standard Project Kit — {money(project.price)}</label>
              <label><input type="radio" checked={variant === "3d"} onChange={() => setVariant("3d")} /> Project Kit with 3D Body — {money(project.threeDPrice)}</label>
            </div>
          )}
          <div className="cat-availability"><span className="cat-dot" /> {project.availability}</div>
          <div className="cat-buy-actions">
            <button
              className="btn btn-primary"
              disabled={activePrice === null}
              title={activePrice === null ? "Contact for Pricing — please enquire" : undefined}
              onClick={() => {
                const productId = variant === "3d" ? 11000 + project.id : 10000 + project.id
                addLine({ id: `project-${project.id}-${variant}`, productId, name: `${project.displayName}${variant === "3d" ? " (with 3D body)" : ""}`, price: activePrice, quantity: 1, image: project.image })
                notify(`${project.displayName} added to your catalogue cart.`)
                onCart()
              }}
            >{activePrice === null ? "Enquire for Pricing" : "Add to Cart"}</button>
            <button className="btn btn-outline" onClick={() => onEnquire(project.displayName)}>Enquire Now</button>
          </div>
        </div>
      </div>

      <div className="cat-tabs">
        {tabs.map((item) => <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>{item}</button>)}
      </div>
      <section className="cat-panel">
        {tab === "Overview" && (
          <>
            <h2>Project Overview</h2>
            <p>{project.description}</p>
            <h3>Project features</h3>
            <ul>{project.features.map((item) => <li key={item}>{item}</li>)}</ul>
          </>
        )}
        {tab === "How It Works" && (
          <>
            <h2>How It Works</h2>
            <p>{project.workingPrinciple}</p>
          </>
        )}
        {tab === "Required Components" && (
          <>
            <h2>Bill of Materials</h2>
            {bomVerified ? (
              <div className="cat-warning">Verified BOM — approved by the administration team.</div>
            ) : (
              <div className="cat-warning">Suggested Components – Requires Verification. This is not the official project BOM.</div>
            )}
            <table className="cat-table">
              <thead><tr><th>Component</th><th>Quantity</th><th>Unit price</th>{bomVerified && <th>Total</th>}</tr></thead>
              <tbody>
                {project.suggestedComponents.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td><td>{item.quantity}</td><td>{money(item.unitPrice)}</td>
                    {bomVerified && <td>{money((item.unitPrice || 0) * item.quantity)}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
            {bomVerified && <p className="cat-note">Verified component cost: {money(bomTotal)}.</p>}
          </>
        )}
        {tab === "Technical Specifications" && (
          <>
            <h2>Technical Specifications</h2>
            <p>Grade: {project.grade} · Difficulty: {project.difficulty} · Category: {project.category}</p>
            <p className="cat-note">Detailed verified specifications are added by the administration team after kit validation.</p>
          </>
        )}
        {tab === "Learning Outcomes" && (
          <>
            <h2>Learning Outcomes</h2>
            <ul>{project.learningOutcomes.map((item) => <li key={item}>{item}</li>)}</ul>
          </>
        )}
        {tab === "Project Images" && (
          <>
            <h2>Project Images</h2>
            <div className="cat-thumbs big"><Image src={project.image} alt={project.displayName} /><Image src={project.image} alt={project.displayName} /></div>
          </>
        )}
        {tab === "Related Projects" && (
          <>
            <h2>Related Projects</h2>
            <div className="cat-grid small">
              {related.map((item) => (
                <article className="cat-card" key={item.id}>
                  <Image src={item.image} alt={item.displayName} />
                  <div className="cat-card-body"><h3>{item.displayName}</h3><strong>{money(item.price)}</strong></div>
                </article>
              ))}
            </div>
          </>
        )}
        {tab === "FAQ" && (
          <>
            <h2>Frequently Asked Questions</h2>
            <details open><summary>Is this a pre-built project?</summary><p>No. These are educational kits for students to assemble and learn from.</p></details>
            <details><summary>Are 3D bodies included by default?</summary><p>Only where a separate 3D body price is listed above.</p></details>
            <details><summary>Are the component lists final?</summary><p>Suggested lists require admin verification before they become an official BOM.</p></details>
          </>
        )}
      </section>
      {onEnquire && null}
      {onCart && null}
    </main>
  )
}

export function ComponentsStore({
  notify,
  onCheckout,
}: {
  notify: (message: string) => void
  onCheckout: (lines: CatalogueCartLine[]) => void
}) {
  const [components, setComponents] = useState<ComponentProduct[]>(componentProducts)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All Categories")
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")
  const [sort, setSort] = useState("Recommended")
  useEffect(() => {
    void loadCatalogue<ComponentProduct>("/components", componentProducts).then(setComponents)
  }, [])
  const [enquiry, setEnquiry] = useState<string | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [quantities, setQuantities] = useState<Record<number, number>>({})

  const list = useMemo(() => {
    let result = components.filter((item) => {
      const q = search.trim().toLowerCase()
      const price = item.price ?? 0
      return (!q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)) &&
        (category === "All Categories" || item.category === category) &&
        (minPrice === "" || price >= Number(minPrice)) &&
        (maxPrice === "" || price <= Number(maxPrice))
    })
    if (sort === "Price: Low to High") result = [...result].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity))
    if (sort === "Price: High to Low") result = [...result].sort((a, b) => (b.price ?? -1) - (a.price ?? -1))
    if (sort === "Name: A to Z") result = [...result].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === "Category") result = [...result].sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name))
    return result
  }, [components, search, category, minPrice, maxPrice, sort])

  return (
    <main className="cat-page container">
      <div className="cat-hero">
        <div>
          <span className="cat-eyebrow">ELECTRONIC COMPONENTS</span>
          <h1>Component Store</h1>
          <p>Individual components from the Black Orange Talent price list. Search by name, filter by category and price, and add items to your catalogue cart.</p>
        </div>
        <button className="btn btn-outline" onClick={() => setCartOpen(true)}>View catalogue cart</button>
      </div>
      <div className="cat-filters">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search components…" aria-label="Search components" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by component category">
          <option>All Categories</option>
          {COMPONENT_CATEGORIES.map((item) => <option key={item}>{item}</option>)}
        </select>
        <input type="number" min={0} value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Min price" aria-label="Minimum price" />
        <input type="number" min={0} value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max price" aria-label="Maximum price" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort components">
          <option>Recommended</option><option>Price: Low to High</option><option>Price: High to Low</option><option>Name: A to Z</option><option>Category</option>
        </select>
      </div>
      <div className="cat-count">{list.length} of {components.length} components</div>
      {list.length === 0 ? (
        <div className="cat-empty">No components found. Try clearing a filter.</div>
      ) : (
        <div className="cat-grid compact">
          {list.map((item: ComponentProduct) => {
            const qty = quantities[item.id] || 1
            return (
              <article className="cat-card component" key={item.id}>
                {(() => { const imgs = item.images?.length ? item.images : (item.image ? [item.image] : []); return imgs.length > 0 ? (
                  <div className="cat-card-media cat-card-media-gallery">
                    <img className="cat-img-main" src={imgs[0]} alt={item.name} loading="lazy" />
                    {imgs.length > 1 && <div className="cat-card-thumbs">{imgs.slice(0, 3).map((src, i) => <img key={i} src={src} alt={`${item.name} view ${i + 1}`} loading="lazy" />)}</div>}
                  </div>
                ) : null })()}
                <div className="cat-card-body">
                  <span className="cat-chip">{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="cat-price"><strong>{money(item.price)}</strong><span>{item.availability}</span></div>
                  <div className="cat-qty">
                    <button onClick={() => setQuantities((s) => ({ ...s, [item.id]: Math.max(1, qty - 1) }))} aria-label="Decrease quantity">−</button>
                    <span>{qty}</span>
                    <button onClick={() => setQuantities((s) => ({ ...s, [item.id]: qty + 1 }))} aria-label="Increase quantity">+</button>
                  </div>
                  <div className="cat-card-actions">
                    <button
                      className="btn btn-primary"
                      disabled={item.price === null}
                      title={item.price === null ? "Contact for Pricing — please enquire" : undefined}
                      onClick={() => {
                        addLine({ id: `component-${item.id}`, productId: 12000 + item.id, name: item.name, price: item.price, quantity: qty, image: item.image || logo })
                        notify(`${item.name} × ${qty} added to your catalogue cart.`)
                      }}
                    >{item.price === null ? "Enquire for Pricing" : "Add to Cart"}</button>
                    <button className="btn btn-outline" onClick={() => setEnquiry(item.name)}>Enquire Now</button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
      {enquiry && <EnquiryModal title={enquiry} onClose={() => setEnquiry(null)} notify={notify} />}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onCheckout={onCheckout} />
    </main>
  )
}
