import './App.css'

// PLACEHOLDER: swap these for Sam's real pieces. Put photos in public/images/
// and set `image: 'images/your-photo.jpg'` (no leading slash).
const pieces = [
  { name: 'Speckled mug', note: 'Stoneware, oatmeal glaze', tone: 'oat' },
  { name: 'Serving bowl', note: 'Wheel-thrown, celadon', tone: 'sage' },
  { name: 'Bud vases', note: 'Set of three, iron red', tone: 'clay' },
  { name: 'Dinner plate', note: 'Stoneware, tenmoku rim', tone: 'umber' },
  { name: 'Pouring jug', note: 'Ash glaze', tone: 'sand' },
  { name: 'Tea bowl', note: 'Hand-pinched, shino', tone: 'blush' },
]

const year = new Date().getFullYear()

function Placeholder({ tone, label }) {
  return (
    <div className={`placeholder tone-${tone}`} role="img" aria-label={label}>
      <span>Photo coming soon</span>
    </div>
  )
}

function App() {


  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top">Sam Farmer <span>Pottery</span></a>
        <nav>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow">Handmade stoneware</p>
            <h1>Pots made slowly, for everyday use.</h1>
            <p className="lede">
              {/* PLACEHOLDER */}
              Mugs, bowls and vases thrown by hand in a small studio and glazed in
              soft, earthy colours.
            </p>
            <div className="actions">
              <a className="button" href="#work">See the work</a>
              <a className="button ghost" href="#contact">Get in touch</a>
            </div>
          </div>
          <Placeholder tone="clay" label="Hero photo placeholder" />
        </section>

        <section id="about" className="about">
          <Placeholder tone="sand" label="Photo of Sam placeholder" />
          <div>
            <h2>About Sam</h2>
            {/* PLACEHOLDER: replace with Sam's own words */}
            <p>
              Sam Farmer is a potter making functional stoneware. Every piece is
              thrown on the wheel, trimmed by hand and fired in small batches, so
              no two are quite the same.
            </p>
            <p>
              This is placeholder text. Add a few lines about how Sam got into
              clay, where the studio is, and what inspires the work.
            </p>
          </div>
        </section>

        <section id="work" className="work">
          <h2>Recent work</h2>
          <p className="section-lede">A few pieces from the studio. (Placeholder gallery.)</p>
          <ul className="gallery">
            {pieces.map((p) => (
              <li key={p.name}>
                <Placeholder tone={p.tone} label={`${p.name} placeholder`} />
                <h3>{p.name}</h3>
                <p>{p.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="contact">
          <h2>Commissions and enquiries</h2>
          {/* PLACEHOLDER: real email and social links */}
          <p>
            For commissions, stockists or studio visits, get in touch at{' '}
            <a href="mailto:hello@example.com">hello@example.com</a>.
          </p>
          <p className="small">Instagram: @placeholder</p>
        </section>
      </main>

      <footer className="site-footer">
        <p>© {year} Sam Farmer Pottery</p>
      </footer>
    </>
  )
}

export default App
