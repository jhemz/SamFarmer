import './App.css'

const img = (name) => `${import.meta.env.BASE_URL}images/${name}.jpg`

const rows = [
  {
    layout: 'wide-narrow',
    items: [
      { src: 'bowls', caption: 'Bowls — made together, each one its own' },
      { src: 'mug', caption: 'Mug' },
    ],
  },
  {
    layout: 'thirds',
    items: [
      { src: 'jug', caption: 'Jug' },
      { src: 'bottle', caption: 'Bottle' },
      { src: 'altered-vase', caption: 'Altered vase' },
    ],
  },
  {
    layout: 'wide-narrow',
    items: [
      { src: 'glaze-closeup', caption: 'Glaze surface, close up' },
      { src: 'bottles-small-to-large', caption: 'Bottles, small to large' },
    ],
  },
  {
    layout: 'thirds square',
    items: [
      { src: 'bud-vases', caption: 'Bud vases' },
      { src: 'small-jug', caption: 'Small jug' },
      { src: 'bowl-rim', caption: 'Bowl — rim and foot' },
    ],
  },
]

function Figure({ src, caption, className = '' }) {
  return (
    <figure className={className}>
      <img src={img(src)} alt={caption} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function App() {
  return (
    <>
      <header className="site-header wrap">
        <a className="brand" href="#top">Sam Farmer</a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#trade">For galleries &amp; shops</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-text">
            <span className="rule" aria-hidden="true" />
            <p className="eyebrow">Pottery from the edge of Dartmoor</p>
            <h1>Tableware and vessels</h1>
            <p>
              Reduction-fired stoneware shaped by organic forms, river movement
              and the marks of making.
            </p>
            <a className="text-link" href="#work">See the work</a>
          </div>
          <img
            className="hero-img"
            src={img('hero-vase')}
            alt="Blue speckled stoneware vase holding tall green stems"
          />
        </section>

        <section id="work" className="work wrap">
          <div className="section-head">
            <h2>Selected work</h2>
            <p>Bowls, mugs, jugs, bottles and vessels.</p>
          </div>

          <Figure src="bottles-wall" caption="Bottles, jugs, bowls and teapots" className="full" />

          {rows.map((row, i) => (
            <div key={i} className={`grid ${row.layout}`}>
              {row.items.map((item) => (
                <Figure key={item.src} {...item} />
              ))}
            </div>
          ))}

          <figure className="misty">
            <img src={img('misty-bottle')} alt="Blue bottle in a field on a misty morning" loading="lazy" />
            <figcaption>A bottle outside on a misty morning.</figcaption>
          </figure>
        </section>

        <section id="about" className="about wrap">
          <img src={img('studio')} alt="Shelves of pots in Sam's studio" loading="lazy" />
          <div className="about-text">
            <h2>About</h2>
            <p className="intro">
              I make wheel-thrown stoneware for the table and home on the edge of
              Dartmoor: bowls, cups, plates, jugs and bottles, made to be used
              every day.
            </p>
            <p>
              Each piece is reduction-fired in a gas kiln to around 1300°C, which
              gives the glazes their depth. I layer runny glazes over black slip at
              the rims and feet, so the colour pools, breaks and runs the way water
              moves in the river near me. Small amounts of river clay, foraged
              oxides and ash from my garden go into the surfaces.
            </p>
            <p>
              I’m self-taught. I came to clay after a master’s degree that led
              somewhere I didn’t want to stay, and a kick wheel, a gift from my
              partner, took me somewhere better. Making pots now sits alongside
              growing food and flowers.
            </p>
            <p>
              I’m drawn to Japanese ceramics, where a tea bowl or a sake cup has its
              own character and asks to be picked up. I leave throwing lines and
              fingerprints on the work, and pieces in a set are made together but
              each keeps its own shape.
            </p>
            <div className="pair">
              <div>
                <h3>Made for use</h3>
                <p>Food-safe stoneware for everyday use.</p>
              </div>
              <div>
                <h3>Made to last</h3>
                <p>I believe stoneware that is looked after can last for centuries.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="trade" className="trade">
          <div className="wrap trade-inner">
            <div>
              <h2>For galleries &amp; shops</h2>
              <p>
                I work with independent galleries and shops looking for
                distinctive, functional stoneware. Email me to talk about the work
                — we can arrange a call, or I can bring pieces to show you.
              </p>
            </div>
            <div>
              <ul className="offer">
                <li>Tableware, tea bowls and sake sets</li>
                <li>Vases and vessels, from bud vases to moon jars</li>
                <li>Coordinated sets, with each piece individual</li>
                <li>Some commissions, by conversation</li>
              </ul>
              <p className="eyebrow">Trade enquiries by email</p>
              {/* PLACEHOLDER: replace with a mailto: link once the trade email exists */}
              <span className="email-placeholder">[ trade email — not set up yet ]</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer wrap">
        <p>
          <strong>Sam Farmer</strong>
          <span>Pottery from the edge of Dartmoor</span>
        </p>
        <p>Trade email: [to come]</p>
      </footer>
    </>
  )
}

export default App
