import { METAVERSE_HQ, ROUTES } from "../lib/links";
import { Link } from "react-router";
import "./metaverse.css";

// Registered public destinations in Canopy src/places.js, ab6ea26.
// Coordinates orient landmarks only; the in-world map supplies walking routes.
const REGISTERED_PLACES = [
  { id: "south", name: "South Gate", x: 0, z: 179, detail: "Begin at the city entrance and follow the avenue toward the Great Tree." },
  { id: "tree", name: "Great Tree", x: 0, z: 0, detail: "Find your bearings at the central oak and its shaded ring walk." },
  { id: "hq", name: "Bittrees HQ", x: 120, z: 0, detail: "Head east of the tree. Approach the HQ by the front steps or curved ramp." },
  { id: "theatre", name: "Amphitheatre", x: -120, z: 0, detail: "Explore the gathering space on the western bank." },
  { id: "gallery", name: "NFT Gallery", x: 80, z: 80, detail: "Visit the waterfront exhibition hall in the southeast of the city." },
  { id: "workshop", name: "Voxel Workshop", x: 124, z: 80, detail: "Discover the studio for building with blocks and media, near the gallery." },
  { id: "gardens", name: "Hanging Gardens", x: -84, z: -84, detail: "Explore terraced walks above the canal in the northwest." },
  { id: "frontier", name: "Frontier Gate", x: 0, z: -160, detail: "Find the northern departure toward the wider region." },
];
const PLACES = ["tree", "south", "hq", "gallery", "workshop", "theatre", "gardens", "frontier"].map(id => REGISTERED_PLACES.find(p => p.id === id)!);
const world = (id: string) => `${METAVERSE_HQ.url}/go/${id}`;

export default function Metaverse() {
  return <article className="hq-page">
    <header className="hq-intro">
      <p className="hq-kicker">Canopy · Bittrees World</p>
      <h1 className="text-display">A place to build a shared future.</h1>
      <p>Bittrees HQ is our home in Canopy, the garden city at bittrees.world. Come for a walk, discover the city, and explore what a community can build together.</p>
      <div className="hq-actions"><a className="btn-primary" href={METAVERSE_HQ.url} target="_blank" rel="noreferrer">Enter Bittrees World ↗</a><a href="#city-guide">Find your way around ↓</a></div>
      <p className="hq-small">Visit in your browser with JavaScript enabled. No account or wallet is needed to visit.</p>
    </header>

    <figure className="hq-hero">
      <img src="/hq/canopy.jpg" alt="The illuminated Bittrees HQ entrance in Canopy, with front steps and a curved ramp" width="1280" height="720" fetchPriority="high" />
      <figcaption>The HQ approach in the public city, captured during a solo visit.</figcaption>
    </figure>

    <section className="hq-split" aria-labelledby="hq-purpose">
      <div><p className="hq-kicker">Why HQ exists</p><h2 id="hq-purpose">Give our ideas a place to meet.</h2></div>
      <div className="hq-prose"><p>Bittrees brings people, projects and technology together. A shared headquarters makes those connections easier to see: a place to arrive, explore, exchange ideas and imagine what comes next.</p><p>Canopy turns that purpose into a city you can visit. The tree, theatre, gallery and workshop give different kinds of discovery a common setting. HQ is a meeting point for the community’s work, curiosity and culture.</p><p>Conversations can begin in the world. Formal proposals, votes and contributor decisions continue through Bittrees Governance.</p><Link to={ROUTES.proposals}>Explore governance proposals →</Link></div>
    </section>

    <section id="city-guide" className="hq-guide" aria-labelledby="guide-title">
      <div className="hq-section-head"><p className="hq-kicker">Your first visit</p><h2 id="guide-title">Find your place in Canopy.</h2><p>Start at South Gate, find the Great Tree, then choose a destination. The guide uses the same landmark numbers as the city atlas. Each opens its registered city address in a new tab.</p></div>
      <figure className="hq-atlas"><a href="/hq/canopy-city-map.jpg" target="_blank" rel="noreferrer" aria-label="Open the full-size Canopy city atlas image"><img src="/hq/canopy-city-map.jpg" alt="Current Canopy city atlas with Bittrees HQ selected east of the Great Tree, the amphitheatre to the west, and tram lines around the city" width="1280" height="720" loading="lazy" /></a><figcaption>The public city atlas with HQ selected. <a href="/hq/canopy-city-map.jpg" target="_blank" rel="noreferrer">Open the full-size map ↗</a>. For live travel and walking guidance, use the map in Bittrees World.</figcaption></figure>
      <div className="hq-map-layout">
        <figure className="hq-map">
          <svg viewBox="0 0 600 560" role="group" aria-labelledby="map-title map-desc">
            <title id="map-title">Canopy landmark guide</title><desc id="map-desc">North is at the top. HQ is east of the Great Tree; the amphitheatre is west. South Gate is at the bottom. Numbered links correspond to the destination list.</desc>
            <rect width="600" height="560" rx="8" fill="#153d38" />
            <g transform="translate(300 255)"><circle r="176" fill="#285348" stroke="#b6cba7" strokeWidth="1"/><circle r="85" fill="#357b7b"/><circle r="60" fill="#59774d"/><circle r="26" fill="#a7c27f"/></g>
            <g fill="#f4edd8" fontSize="15" fontFamily="sans-serif"><text x="550" y="46" textAnchor="middle">N</text><path d="M550 56l-7 18 7-5 7 5z"/><text x="300" y="527" textAnchor="middle" fontSize="13">Landmark orientation · not a walking-route map</text></g>
            {PLACES.map((p,i)=><a key={p.id} href={world(p.id)} target="_blank" rel="noreferrer" aria-label={`${i}. ${p.name} — open in Bittrees World`} className="hq-map-link"><title>{p.name}</title><circle cx={300+p.x} cy={255+p.z} r="24" fill="transparent"/><circle cx={300+p.x} cy={255+p.z} r="16" fill={p.id==='hq'?'#ff9900':'#f3dfae'} stroke="#153d38" strokeWidth="2"/><text x={300+p.x} y={261+p.z} textAnchor="middle" fill="#153d38" fontSize="17" fontWeight="700" fontFamily="sans-serif">{i}</text></a>)}
          </svg>
          <figcaption>A schematic of Canopy’s registered landmarks. Use the map inside Bittrees World for walking guidance, the wider region and tram information.</figcaption>
        </figure>
        <ol className="hq-places" start={0}>{PLACES.map((p,i)=><li key={p.id}><a href={world(p.id)} target="_blank" rel="noreferrer">{i}. {p.name} ↗</a><p>{p.detail}</p></li>)}</ol>
      </div>
      <div className="hq-visit-note"><strong>Make the visit your own.</strong><p>The public introduction describes walking, map travel and theatre seating. Choose a solo visit or explore the shared city. Voice is optional; city sounds start off. Check the in-world controls and privacy information before using shared features.</p><p>Canopy’s BIT is simulated and has no real monetary value. A world visit does not grant an app role or authority over Bittrees funds.</p></div>
    </section>

    <section className="hq-future" aria-labelledby="future-title">
      <p className="hq-kicker">Future vision</p><h2 id="future-title">From a shared world to learning societies.</h2>
      <p className="hq-lead">We imagine a metaverse where people and agents learn from one another, coordinate useful work and develop richer communities over time.</p>
      <div className="hq-future-grid"><div><h3>Learn through experience</h3><p>Future agents could remember agreed lessons, practice skills and help visitors explore ideas. Their learning would need understandable evidence and review.</p></div><div><h3>Coordinate with purpose</h3><p>We want to explore agents helping people connect projects, rehearse decisions and organize shared tasks within clearly approved responsibilities.</p></div><div><h3>Evolve with accountability</h3><p>Agent societies could develop new customs and ways of collaborating. Changes to their behavior and permissions should remain reviewable, bounded and reversible by accountable humans.</p></div></div>
      <p className="hq-boundary">This is a direction for future development, not a promise of autonomous governance. Simulated citizens and in-world activity do not decide real votes, appoint roles or control treasury assets. Changes to real systems still require their existing human approvals and safeguards.</p>
    </section>

    <footer className="hq-invitation"><div><h2>Start with a walk.</h2><p>Explore the city, find HQ, and bring your ideas back to the community.</p></div><a className="btn-primary" href={world('hq')} target="_blank" rel="noreferrer">Visit Bittrees HQ ↗</a></footer>
  </article>;
}
