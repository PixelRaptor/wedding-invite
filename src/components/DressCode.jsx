import details from '../weddingDetails.js'

export default function DressCode() {
  const { title, note, colours } = details.dressCode
  return (
    <section className="section">
      <h2>Dress Code</h2>
      <h3 className="dress-title">{title}</h3>
      <p>{note}</p>
      <div className="swatches">
        {colours.map((c) => (
          <span key={c} className="swatch" style={{ background: c }} title={c} />
        ))}
      </div>
    </section>
  )
}
