import { useState } from "react"
import { communityInterests, disciplines, researchFocus, researchRoles } from "../data.js"

function Enquiry({ id, kicker, title, lede, noteLabel, submitLabel, fields }) {
  const blank = {
    name: "",
    email: "",
    note: "",
    ...Object.fromEntries(fields.map((field) => [field.name, field.options?.[0] ?? ""])),
  }
  const [form, setForm] = useState(blank)
  const [sent, setSent] = useState(null)

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const submit = (event) => {
    event.preventDefault()
    const name = form.name.trim()
    const note = form.note.trim()
    if (!name || !note) return
    setSent({ name, summary: fields.filter((field) => field.summary).map((field) => form[field.name]) })
    setForm(blank)
  }

  return (
    <article className="form-panel" id={id}>
      <p className="kicker kicker-gold">{kicker}</p>
      <h2>{title}</h2>
      <p className="lede">{lede}</p>
      {sent ? (
        <div className="form-success" role="status">
          <h3>Kept in this browser only.</h3>
          <p>
            Thank you, {sent.name}. This preview stored your {sent.summary.join(" · ")} note
            locally. Connect a form endpoint before the lab collects real enquiries.
          </p>
          <button type="button" className="btn btn-gold" onClick={() => setSent(null)}>
            Write another note
          </button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <div className="form-grid">
            <label>
              Name
              <input name="name" value={form.name} onChange={update} autoComplete="name" required maxLength={80} />
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={update} autoComplete="email" required maxLength={120} />
            </label>
            {fields.map((field) => (
              <label key={field.name}>
                {field.label}
                {field.options ? (
                  <select name={field.name} value={form[field.name]} onChange={update}>
                    {field.options.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    name={field.name}
                    value={form[field.name]}
                    onChange={update}
                    required={field.required}
                    maxLength={120}
                    autoComplete={field.autoComplete}
                  />
                )}
              </label>
            ))}
            <label>
              {noteLabel}
              <textarea name="note" value={form.note} onChange={update} required maxLength={800} rows={5} />
            </label>
          </div>
          <button className="btn btn-gold" type="submit">
            {submitLabel}
          </button>
        </form>
      )}
    </article>
  )
}

const disciplineOptions = [...disciplines.map((item) => item.title), "Another discipline"]

export default function Join() {
  return (
    <section className="section section-navy" id="take-part">
      <div className="wrap">
        <header className="section-head">
          <p className="kicker kicker-gold">Join</p>
          <h2>Be part of the science behind human intelligence.</h2>
          <p className="lede">
            Researchers, scientists, data professionals, academics, and scientific
            writers are welcome. Neuroscience, cognitive science, research methods,
            data engineering, and scientific communication all have a place in the work.
          </p>
        </header>
        <div className="forms-pair">
          <Enquiry
            id="join"
            kicker="Community"
            title="Join our research community"
            lede="For people who want to follow the lab, contribute a discipline, or open a collaboration."
            noteLabel="Why do you want to join?"
            submitLabel="Join the community"
            fields={[
              { name: "discipline", label: "Discipline", options: disciplineOptions, summary: true },
              { name: "interest", label: "I would like to", options: communityInterests, summary: true },
              { name: "organisation", label: "Organisation", autoComplete: "organization" },
            ]}
          />
          <Enquiry
            id="participate"
            kicker="Research"
            title="Be a part of research"
            lede="For people who want to take part in a study, or to collaborate on the research."
            noteLabel="How would you like to take part?"
            submitLabel="Be a part of research"
            fields={[
              { name: "role", label: "I am joining as", options: researchRoles, summary: true },
              { name: "focus", label: "Research interest", options: researchFocus, summary: true },
              { name: "organisation", label: "Organisation or institution", autoComplete: "organization" },
            ]}
          />
        </div>
      </div>
    </section>
  )
}
