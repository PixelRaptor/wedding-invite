import details from '../weddingDetails.js'

export default function Providers() {
  return (
    <section className="section">
      <h2>With Thanks To</h2>
      <p>Our wonderful service providers</p>
      <ul className="providers">
        {details.serviceProviders.map((p) => (
          <li key={p.role} className="provider">
            <span className="provider-role">{p.role}</span>
            <span className="provider-name">{p.name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
