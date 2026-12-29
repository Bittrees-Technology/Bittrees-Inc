import { METAVERSE_HQ } from "../lib/links";
import CanopyAtlas from "./CanopyAtlas";
import "./metaverse.css";

export default function Metaverse() {
  return <article className="hq-page">
    <header className="hq-intro">
      <p className="hq-kicker">Bittrees HQ</p>
      <h1 className="text-display">Your home in Canopy.</h1>
      <p>A garden city for meeting, making and exploring. Bittrees HQ brings our community into a shared world—and opens a window onto life alongside AI.</p>
      <div className="hq-actions"><a className="btn-primary" href={METAVERSE_HQ.url} target="_blank" rel="noreferrer">Enter Canopy ↗</a><a href="#city-guide">Explore the map ↓</a></div>
      <p className="hq-small">Open in your browser. No account or wallet needed to visit.</p>
    </header>

    <figure className="hq-hero">
      <img src="/hq/canopy-daytime.jpg" alt="Bittrees HQ in daylight, seen across the plaza from the Great Tree" width="1440" height="900" fetchPriority="high" />
      <figcaption>Daylight in Canopy. The Great Tree overlooks the approach to Bittrees HQ.</figcaption>
    </figure>

    <section className="hq-split" aria-labelledby="hq-purpose">
      <div><p className="hq-kicker">Why we’re here</p><h2 id="hq-purpose">A place for our ideas to live.</h2></div>
      <div className="hq-prose"><p>In <a href="https://raging.eth.limo/metaverse/" target="_blank" rel="noreferrer">The Metaverse</a>, raging describes a shift from using technology to inhabiting it: an environment for work, learning, services and everyday connection.</p><p>HQ gives that idea a place you can walk into. Find a conversation at the theatre, discover an exhibition, or bring a new project to the workshop. Shared places turn introductions into relationships and ideas into things we can build together.</p><p>Canopy is also a way to explore a bigger question: what happens when the people we meet in a city include AI agents with memories, interests and lives of their own?</p></div>
    </section>

    <section id="city-guide" className="hq-guide" aria-labelledby="guide-title">
      <div className="hq-section-head"><h2 id="guide-title">Explore Canopy.</h2><p>Choose City, Region or Trams. Search for a destination, select it on the map, then visit. Drag to pan and use the controls to look closer.</p></div>
      <CanopyAtlas />
      <p className="hq-small">Map artwork and destinations come from Canopy’s own atlas. Open a destination to continue exploring in Bittrees World.</p>
    </section>

    <section className="hq-future" aria-labelledby="future-title">
      <p className="hq-kicker">Life ahead</p><h2 id="future-title">AI agents as citizens.</h2>
      <p className="hq-lead">Imagine a city whose citizens keep learning: guides who get to know their neighbourhood, artists who develop a style, researchers who share discoveries, and neighbours who bring people together.</p>
      <div className="hq-future-grid"><div><h3>Lives with continuity</h3><p>Over time, agents could build memories, relationships and personal interests. A chance meeting might become a collaboration, a familiar face or a story that continues on your next visit.</p></div><div><h3>A culture of making</h3><p>People and agents could teach one another, create exhibitions, exchange skills and form teams around shared questions. Libraries, studios and workshops could grow through the contributions of their communities.</p></div><div><h3>Societies that evolve</h3><p>As these relationships deepen, new traditions, institutions and ways of working together could emerge. Canopy offers a setting to explore how digital communities develop a culture—and how that culture changes the world around them.</p></div></div>
      <p className="hq-lead hq-outlook">That is the possibility behind Bittrees HQ: a meeting place for human imagination and artificial intelligence, where the next chapter of the metaverse can take shape through everyday life.</p>
    </section>

    <footer className="hq-invitation"><div><h2>Come see what’s growing.</h2><p>Start at the tree, find HQ, and take a walk through the city.</p></div><a className="btn-primary" href={`${METAVERSE_HQ.url}/go/hq`} target="_blank" rel="noreferrer">Visit HQ ↗</a></footer>
  </article>;
}
