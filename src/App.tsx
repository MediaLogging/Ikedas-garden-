import { useEffect, useId, useMemo, useState } from "react";
import {
  californiaTowns,
  contacts,
  navItems,
  nevadaTowns,
  plantCategories,
  plants,
  type PlantCategory,
  type Town,
} from "./data";
import {
  ArchMark,
  CampusPlan,
  HeroVillage,
  MusicMark,
  OliveSprig,
  PlantGlyph,
} from "./illustrations";

function useActiveSection() {
  const [active, setActive] = useState("vision");

  useEffect(() => {
    const update = () => {
      const marker = window.scrollY + 120;
      let current: string = navItems[0].id;
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (!section) continue;
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = item.id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return active;
}

function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const menuId = useId();

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header">
      <a className="skip-link" href="#vision">
        Skip to vision
      </a>
      <div className="header-inner">
        <a className="brand" href="#vision" onClick={() => setOpen(false)}>
          <ArchMark className="brand-mark" title="" />
          <span>
            <strong>Ikeda&apos;s Garden</strong>
            <em>Village &amp; Care</em>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <nav id={menuId} className={open ? "site-nav is-open" : "site-nav"} aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "is-active" : undefined}
              aria-current={active === item.id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function SectionIntro({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: string;
}) {
  return (
    <div className="section-intro">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      <OliveSprig className="sprig" />
      <p className="lede">{children}</p>
    </div>
  );
}

function Hero() {
  return (
    <section id="vision" className="hero">
      <div className="hero-copy">
        <p className="kicker">Ikeda Village &amp; Care</p>
        <h1>Ikeda&apos;s Garden &amp; Desert Village Vision</h1>
        <p className="hero-subtitle">
          Restorative Housing, Wrap-Around Care, Sustainable Tiny Villages &amp; Community Commerce
          Across the Mojave–Sierra Corridor
        </p>
        <p className="lede">
          This masterplan unites dignified housing with wrap-around care, Paul R. Williams and
          Spanish Colonial hempcrete architecture, desert permaculture, neighborhood commerce, and
          cultural life. It is a garden village for people, not a warehouse of beds: casitas and
          courtyards, orchard shade, classrooms, and a main-street square where residents can
          recover, work, worship, and belong.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#housing">
            See housing &amp; care
          </a>
          <a className="button button-ghost" href="#contact">
            Partnership inquiry
          </a>
        </div>
        <ul className="hero-pills">
          <li>Dignified housing</li>
          <li>Hempcrete villages</li>
          <li>Desert orchard</li>
          <li>Corridor commerce</li>
        </ul>
      </div>
      <div className="hero-art">
        <HeroVillage className="hero-svg" />
        <p className="art-caption">A courtyard village drawn for shade, belonging, and daily care.</p>
      </div>
    </section>
  );
}

function Housing() {
  return (
    <section id="housing" className="section">
      <SectionIntro kicker="02  ·  Housing & Care" title="A LAHSA-aligned blueprint for restorative housing">
        Supportive housing here is a pathway home: gated, calm, and accompanied by the services that
        help a neighbor stabilize and return to community life. The model follows LAHSA-aligned
        wrap-around practice and welcomes funding collaborators; it does not claim an existing
        agency contract.
      </SectionIntro>

      <div className="card-grid three">
        <article className="card">
          <p className="card-kicker">Supportive housing</p>
          <h3>Unhoused neighbors, restored with dignity</h3>
          <p>
            Restorative, gated housing pathways for unhoused neighbors, modeled on LAHSA-aligned
            wrap-around services: case management, stabilization, life skills, and community
            reintegration. Each household is met with a plan, a key, and a neighborhood that knows
            their name.
          </p>
        </article>
        <article className="card">
          <p className="card-kicker">Group home services</p>
          <h3>Homes shaped to the people who live there</h3>
          <p>
            Dedicated residential programs serve Single Men, Single Women, and Parents / Families,
            with Military / Veteran housing support alongside them. Privacy, safety, and shared
            ritual matter as much as the roof.
          </p>
          <ul className="chip-row">
            <li>Single Men</li>
            <li>Single Women</li>
            <li>Parents / Families</li>
            <li>Military / Veteran</li>
          </ul>
        </article>
        <article className="card">
          <p className="card-kicker">Clinical care at home</p>
          <h3>Home health care and hospice care</h3>
          <p>
            Compassionate in-home clinical care, assisted daily living, and end-of-life hospice care
            sit inside the garden village itself. Healing and farewell belong in a peaceful setting,
            with family nearby and the orchard just beyond the door.
          </p>
        </article>
      </div>
    </section>
  );
}

function Village() {
  return (
    <section id="village" className="section section-sand">
      <SectionIntro kicker="03  ·  Village Design" title="The Valley Village Model">
        Architecture here is inheritance and climate wisdom together: Paul R. Williams grace,
        Spanish Colonial courtyards, and breathable hempcrete walls that hold the desert day and
        release it slowly after dusk.
      </SectionIntro>

      <div className="split">
        <div>
          <h3>Casitas, haciendas, and bungalows</h3>
          <p>
            The village is composed of Casitas, Haciendas, and Bungalows. Arches, shaded walks, and
            thick walls give each household a human scale. Construction is specified as Hempcrete
            Build-Out: breathable, fire-resistant, and rich in thermal mass, so rooms stay kinder in
            heat and cold.
          </p>
          <ul className="feature-list">
            <li>
              <strong>Paul R. Williams</strong>
              <span>Desert modernism with civic dignity, proportion, and welcome.</span>
            </li>
            <li>
              <strong>Spanish Colonial Style</strong>
              <span>Courtyards, clay tile, plaster, and rooms that open to garden air.</span>
            </li>
            <li>
              <strong>Hempcrete Build-Out</strong>
              <span>Breathable walls, fire resistance, and thermal mass for desert living.</span>
            </li>
          </ul>
        </div>
        <aside className="quote-card">
          <p>
            The Valley Village Model creates neighborhood belonging at a human scale. Residents share
            a gate, a trail, a classroom, and a garden. They are not warehoused in an institution.
          </p>
        </aside>
      </div>

      <CampusPlan className="campus-plan" />

      <div className="amenity-grid">
        {[
          ["RV Parking", "A gated arrival court for residents who travel with their homes."],
          ["Office", "The welcome desk for intake, visitors, and daily village operations."],
          ["Mailroom", "A dignified place for post, notices, and personal correspondence."],
          ["Classrooms", "Rooms for life skills, learning, and community reintegration."],
          ["Walking Trail", "A shaded circuit that ties homes, orchard, and the village gate."],
          ["Tool Shed", "Shared tools for garden, repair, and campus stewardship."],
          ["Personal Sheds", "A small store of one's own beside each household plot."],
        ].map(([title, text]) => (
          <article key={title} className="amenity">
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Corridor() {
  const [region, setRegion] = useState<"california" | "nevada">("california");
  const towns = region === "california" ? californiaTowns : nevadaTowns;
  const [selectedName, setSelectedName] = useState(californiaTowns[0].name);
  const selected = towns.find((town) => town.name === selectedName) ?? towns[0];

  const chooseRegion = (next: "california" | "nevada") => {
    setRegion(next);
    setSelectedName(next === "california" ? californiaTowns[0].name : nevadaTowns[0].name);
  };

  return (
    <section id="corridor" className="section">
      <SectionIntro kicker="04  ·  Corridor" title="Twenty towns along the Mojave–Sierra corridor">
        The masterplan looks across California and Nevada, where rural and desert-corridor
        communities offer land affordability, highway connectivity, and underserved housing,
        hospitality, and care needs. These are target hubs for the vision, not a claim of current
        sites.
      </SectionIntro>

      <div className="corridor-explorer">
        <div className="tab-row" role="tablist" aria-label="Corridor regions">
          <button
            type="button"
            role="tab"
            aria-selected={region === "california"}
            className={region === "california" ? "is-active" : undefined}
            onClick={() => chooseRegion("california")}
          >
            California Corridor · 15
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={region === "nevada"}
            className={region === "nevada" ? "is-active" : undefined}
            onClick={() => chooseRegion("nevada")}
          >
            Nevada Corridor · 5
          </button>
        </div>

        <div className="corridor-layout">
          <ol className="town-list">
            {towns.map((town, index) => (
              <li key={town.name}>
                <button
                  type="button"
                  className={selected.name === town.name ? "is-active" : undefined}
                  onClick={() => setSelectedName(town.name)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {town.name}
                </button>
              </li>
            ))}
          </ol>
          <TownDetail town={selected} />
        </div>
      </div>
    </section>
  );
}

function TownDetail({ town }: { town: Town }) {
  return (
    <article className="town-detail" aria-live="polite">
      <p className="card-kicker">{town.state}</p>
      <h3>{town.name}</h3>
      <p className="town-corridor">{town.corridor}</p>
      <p>{town.note}</p>
      <p className="town-foot">
        Across this corridor, the village model answers the same need: land that can still be
        planned with care, roads that already carry travelers, and towns where housing, hospitality,
        and clinical support are too often far away.
      </p>
    </article>
  );
}

function Orchard() {
  const [filter, setFilter] = useState<"all" | PlantCategory>("all");
  const visible = useMemo(
    () => (filter === "all" ? plants : plants.filter((plant) => plant.category === filter)),
    [filter],
  );

  return (
    <section id="orchard" className="section section-sand">
      <SectionIntro kicker="05  ·  Orchard" title="Community garden, desert orchard, and permaculture grounds">
        The campus is a working landscape: a Community Garden and Orchard, a Greenhouse, Personal
        Raised Beds, Rainwater Collection, and desert-adapted Landscape Architecture. Shade, food,
        and water stewardship are part of care.
      </SectionIntro>

      <div className="grounds-grid">
        {[
          ["Community Garden / Orchard", "Shared rows and fruit trees tended as a neighborhood commons."],
          ["Greenhouse", "A protected house for starts, tender crops, and teaching seasons."],
          ["Personal Raised Beds", "A plot of one's own, sized for daily tending and pride."],
          ["Rainwater Collection", "Roofs and cisterns that keep scarce desert water in the village."],
          ["Landscape Architecture", "Paths, windbreaks, and plantings composed for heat, dust, and rest."],
        ].map(([title, text]) => (
          <article key={title} className="ground-card">
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <div className="filter-block">
        <div className="filter-head">
          <h3>Plant and orchard palette</h3>
          <p>Every species named in the masterplan, ready to filter by role on the grounds.</p>
        </div>
        <div className="filter-row" role="group" aria-label="Filter plant palette">
          {plantCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={filter === category.id ? "is-active" : undefined}
              aria-pressed={filter === category.id}
              onClick={() => setFilter(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
        <p className="filter-count" aria-live="polite">
          Showing {visible.length} of {plants.length} plantings
        </p>
        <div className="plant-grid">
          {visible.map((plant) => (
            <article key={plant.name} className="plant-card">
              <PlantGlyph category={plant.category} className="plant-glyph" />
              <p className="card-kicker">{plant.role}</p>
              <h3>{plant.name}</h3>
              <p className="latin">{plant.latin}</p>
              <p>{plant.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Business() {
  return (
    <section id="business" className="section">
      <SectionIntro kicker="06  ·  Business Square" title="Civic life, neighborhood tables, and the travel road">
        A village lasts when daily needs sit close to home: papers and counsel, work, fitness,
        fellowship, supper, and a bed for the traveler. The names below are corridor and
        neighborhood concepts for the masterplan. They are not claims of current corporate
        affiliation or franchise agreements.
      </SectionIntro>

      <div className="card-grid two">
        <article className="card">
          <p className="card-kicker">Civic anchors</p>
          <h3>Business Square</h3>
          <p>
            Estate Planning, CPA, and Notary services give residents a dignified civic desk.
            Community College access and partnerships open a path to study. Local economic engines
            include Farm, Ranch, and Factory work rooted in the corridor.
          </p>
          <ul className="chip-row">
            <li>Estate Planning</li>
            <li>CPA</li>
            <li>Notary</li>
            <li>Community College</li>
            <li>Farm</li>
            <li>Ranch</li>
            <li>Factory</li>
          </ul>
        </article>
        <article className="card">
          <p className="card-kicker">Wellness &amp; faith</p>
          <h3>Body, spirit, and fellowship</h3>
          <p>
            Fitness anchors named in the vision are 24 Hour Fitness, Gold&apos;s Gym, and Nazarite.
            Multi-denominational Church fellowship welcomes Catholic, Baptist, and C.O.G.I.C.
            congregations, so worship can sit inside ordinary village life.
          </p>
          <ul className="chip-row">
            <li>24 Hour Fitness</li>
            <li>Gold&apos;s Gym</li>
            <li>Nazarite</li>
            <li>Catholic</li>
            <li>Baptist</li>
            <li>C.O.G.I.C.</li>
          </ul>
        </article>
      </div>

      <article className="wide-card">
        <p className="card-kicker">Global culinary vision</p>
        <h3>A neighborhood of tables</h3>
        <p>
          Dining concepts span Afro-Fusion (East &amp; West), Soul Food, Sushi, Korean, Pho, Indian,
          Italian, and French, with a Coffee Shop and Juice Bar for the everyday pause. Classic
          highway and family staples complete the square: Waffle House, IHOP, Denny&apos;s, Bob&apos;s
          Big Boy, A&amp;W Root Beer, and Baskin-Robbins.
        </p>
        <ul className="chip-row wrap">
          {[
            "Afro-Fusion (East & West)",
            "Soul Food",
            "Sushi",
            "Korean",
            "Pho",
            "Indian",
            "Italian",
            "French",
            "Coffee Shop",
            "Juice Bar",
            "Waffle House",
            "IHOP",
            "Denny's",
            "Bob's Big Boy",
            "A&W Root Beer",
            "Baskin-Robbins",
          ].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>

      <article className="wide-card lodging">
        <p className="card-kicker">Travel corridor compatibility</p>
        <h3>Lodging and fuel along the road</h3>
        <p>
          The villages are imagined beside major desert travel routes, near the kinds of hospitality
          and fuel stops travelers already know: Wyndham, Super 8, Motel 6, Circle K, Mobil, 76, and
          Sinclair. These names describe corridor context and neighborhood vision. They do not
          assert partnership, ownership, or endorsement.
        </p>
        <ul className="chip-row wrap">
          {["Wyndham", "Super 8", "Motel 6", "Circle K", "Mobil", "76", "Sinclair"].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}

function Syclone() {
  return (
    <section id="syclone" className="section syclone">
      <div className="syclone-inner">
        <MusicMark className="music-mark" />
        <div>
          <p className="kicker light">07  ·  Creative &amp; cultural hub</p>
          <h2>Syclone Muzik Group</h2>
          <p className="lede light">
            Music, storytelling, publishing, and creative entrepreneurship belong at the heart of
            the village, not at its edge. Syclone Muzik Group gathers artists and neighbors around
            recorded work, written work, and the business of culture.
          </p>
          <div className="syclone-grid">
            <article>
              <h3>Syclone Muzik Group</h3>
              <p>The creative house for music, performance, and community storytelling.</p>
            </article>
            <article>
              <h3>Syclone Records</h3>
              <p>A label home for recording, release, and the sound of the corridor.</p>
            </article>
            <article>
              <h3>Syclone Publishing</h3>
              <p>Publishing for songs, stories, and the written life of the village.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section">
      <SectionIntro kicker="08  ·  Contact" title="Write to Ikeda LLC and Ikeda's Garden">
        Housing and care partners, LAHSA and funding collaborators, architects, growers, and
        community sponsors are welcome. Choose a desk below; each address opens your mail
        application.
      </SectionIntro>
      <div className="contact-grid">
        {contacts.map((contact) => (
          <a key={contact.email} className="contact-card" href={`mailto:${contact.email}`}>
            <p className="card-kicker">{contact.label}</p>
            <h3>{contact.email}</h3>
            <p>{contact.detail}</p>
            <span>Write a letter</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-brand">Ikeda&apos;s Garden &amp; Desert Village Vision</p>
        <p>
          Ikeda LLC · Ikeda&apos;s Garden. A masterplan for restorative housing, wrap-around care,
          hempcrete villages, desert orchard grounds, and corridor commerce.
        </p>
      </div>
      <nav aria-label="Footer">
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Housing />
        <Village />
        <Corridor />
        <Orchard />
        <Business />
        <Syclone />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
