const restingCards = [
  { name: 'card-a', left: '5%', rotation: -7 },
  { name: 'card-b', left: '29%', rotation: 5 },
  { name: 'card-c', left: '53%', rotation: -4 },
  { name: 'card-d', left: '77%', rotation: -5 },
];

function Glasses() {
  return (
    <a className="specs" href="#menu" aria-label="Scroll down to the menu">
      <img src="/media/ui/glasses.webp" width="1000" height="386" alt="" decoding="async" loading="lazy" />
      <span className="specs__eye specs__eye--l" aria-hidden="true"><i><b /></i></span>
      <span className="specs__eye specs__eye--r" aria-hidden="true"><i><b /></i></span>
    </a>
  );
}

export function Hero() {
  return (
    <div className="hero-stage" id="hero-stage">
      <section className="hero" id="hero" aria-label="Introduction">
        <div className="hero__name">
          <h1 className="wordmark">
            <span>Elias</span> <span>Varn</span>
            <canvas className="hero__liquid" aria-hidden="true" />
          </h1>
          <p className="hero__sub">
            is a Creative Director, Songwriter and Part-Time Lighthouse&nbsp;Keeper.
          </p>
        </div>
        <Glasses />
        <div className="trail" id="trail" aria-hidden="true">
          {restingCards.map(({ name, left, rotation }) => (
            <figure
              className="trail__card trail__card--rest"
              style={{ left, transform: `rotate(${rotation}deg)` }}
              data-r={rotation}
              key={name}
            >
              <img src={`/media/trail/${name}.webp`} alt="" loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
