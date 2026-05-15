import Image from "next/image";
import Link from "next/link";

const journey = [
  {
    eyebrow: "The Genesis",
    title: "2019: Pune Truck",
    body: "The spark. India's first multi-roaster model on wheels. We proved that quality coffee belongs to everyone, organizing the first techno raves in the specialty scene.",
    image: "/assets/1dm/truck.jpg",
  },
  {
    eyebrow: "The Grit",
    title: "2021: Raipur Reset",
    body: "Post-pandemic survival. We worked the counters daily, educating a city and pioneering sustainability with India's first reusable coffee cup initiative.",
    image: "/assets/1dm/raipur-reset.jpeg",
  },
  {
    eyebrow: "The Pivot",
    title: "2024: The Culinary Integration",
    body: "We realized the brew was only half the story. In 2024, 1DM made a serious pivot into high-end culinary craft, perfecting food that does not just complement coffee, but stands on its own as a destination experience.",
    image: "/assets/1dm/culinary.jpg",
  },
  {
    eyebrow: "Hyper-Growth",
    title: "2025: The Surge",
    body: "Velocity. We opened 6 outlets back-to-back across Raipur and Bhilai, turning a vision into a regional powerhouse empire.",
    image: "/assets/1dm/growth.jpg",
  },
  {
    eyebrow: "Total Control",
    title: "2026: The Roastery & Bakery",
    body: "To control the soul, we had to control the source. In 2026, 1DM launched Kruptos Coffee Roastery. We now roast our own signature beans and bake artisanal breads daily, ensuring quality control from green bean to final brew.",
    image: "/assets/1dm/roastery-bakery.jpg",
    cta: "Visit Kruptos Roastery",
  },
];

const roasters = [
  "Kruptos Coffee",
  "Blue Tokai",
  "Bloom Coffee",
  "Coffee Genetic",
  "Savourworks",
  "Dak (NL)",
  "B&W (USA)",
  "Hydrangea (USA)",
  "Hatch (CAN)",
  "El Bueno",
  "Handcrafted",
  "Half Light",
  "South Indian Coffee Company",
  "Groundzero",
  "Kokoro",
  "Rossette Coffee",
  "KapiKottai",
  "Siolim Coffee",
];

const tools = [
  "Brewing Gadgets",
  "Benki Tools",
  "Floating Everyday",
  "Chakara Fitness",
  "The Local",
];

const locations = [
  ["Raipur", "7 Outlets including Tagore & Samta Nagar."],
  ["Bhilai", "Flagship regional expansion."],
  ["Pune", "Where the original truck first rolled."],
  ["Bilaspur", "Bilaspur's 1st Specialty Coffee"],
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-nav" aria-label="Primary navigation">
        <a href="#top" className="logo-link" aria-label="1DM home">
          <Image src="/assets/1dm/logo.png" alt="1DM" width={192} height={64} priority />
        </a>
        <nav>
          <Link href="/tools">Tools</Link>
          <a href="#journey">Journey</a>
          <a href="#club">Club</a>
          <a href="#network">Roasters</a>
          <a href="#locations">Locations</a>
        </nav>
      </header>

      <section id="top" className="hero">
        <Image
          src="/assets/1dm/hero.jpeg"
          alt="1DM cafe and specialty coffee"
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow red">EST. 2019 * 4 CITIES * 10 OUTLETS</p>
          <h1>
            Specialty <span>Coffee</span> for Everyone.
          </h1>
          <p className="hero-copy">
            India&apos;s original trendsetters. From the first multi-roaster truck to
            our own roastery and bakery empire.
          </p>
          <div className="button-row">
            <a className="button primary" href="#locations">
              Our Locations
            </a>
            <a className="button secondary" href="#journey">
              The Journey
            </a>
            <a className="button secondary" href="#club">
              1DM Club
            </a>
          </div>
        </div>
      </section>

      <section className="firsts" aria-label="1DM firsts">
        <span>1st Multi-Roaster Cafe (2019)</span>
        <span>1st Reusable Cup Initiative</span>
        <span>1st Coffee Techno-Rave Organizers</span>
      </section>

      <section id="journey" className="journey">
        {journey.map((item) => (
          <article className="chapter" key={item.title}>
            <div className="chapter-copy">
              <p className="eyebrow red">{item.eyebrow}</p>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
              {item.cta ? (
                <a className="button secondary small" href="https://kruptoscoffee.com/">
                  {item.cta}
                </a>
              ) : null}
            </div>
            <div className="chapter-image">
              <Image src={item.image} alt={item.title} fill sizes="(min-width: 900px) 48vw, 100vw" />
            </div>
          </article>
        ))}

        <article className="chapter milestone">
          <div className="chapter-copy">
            <p className="eyebrow red">The 10th Milestone</p>
            <h2>2026: Bilaspur Launch</h2>
            <p>
              7 years of trendsetting. On March 19th, our 10th outlet opens. A
              new city, the same relentless pursuit of excellence.
            </p>
          </div>
          <div className="ten-mark">10</div>
        </article>
      </section>

      <section id="club" className="club">
        <div className="section-heading left">
          <h2>
            The <span>1DM Club</span>
          </h2>
        </div>
        <div className="club-grid">
          <article>
            <h3>Member-First Priority</h3>
            <p>
              Reserved seating and priority access to international bean drops,
              roastery tours, and private cuppings.
            </p>
          </article>
          <article>
            <h3>Elite Network</h3>
            <p>
              Connect with a pan-India circle of creators and entrepreneurs who
              call 1DM home.
            </p>
          </article>
        </div>
        <div className="button-row">
          <a className="button primary" href="https://1dm.coffee/home/1dmclub/">
            Inquire for Membership
          </a>
          <a className="button secondary" href="https://1dm.coffee/elite-club/">
            Explore the Club Details
          </a>
        </div>
      </section>

      <section id="network" className="network">
        <div className="section-heading">
          <p className="eyebrow red">The 1DM Ecosystem</p>
          <h2>
            The <span>Multi-Roaster</span> Network
          </h2>
          <p>
            We do not just serve coffee; we curate the world&apos;s finest roasts and
            tools through a relentless global network.
          </p>
        </div>

        <div className="kruptos">
          <div>
            <p className="eyebrow gold">The Source of Soul</p>
            <h2>
              Powered by <span>Kruptos Roastery</span>
            </h2>
            <p>
              Every bean served at 1DM is precision-roasted at our dedicated
              facility, Kruptos Coffee. From thermal-shock experimental lots to
              our signature blends, we control the profile from green bean to the
              final cup.
            </p>
            <div className="button-row">
              <a className="button primary" href="https://kruptoscoffee.com/">
                Explore the Roastery
              </a>
              <a className="button secondary" href="https://kruptoscoffee.com/">
                Buy Fresh Bags
              </a>
            </div>
          </div>
          <div className="kruptos-image">
            <Image
              src="/assets/1dm/kruptos-roastery.jpg"
              alt="Kruptos Coffee Roastery"
              fill
              sizes="(min-width: 900px) 45vw, 100vw"
            />
          </div>
        </div>

        <PartnerGrid label="01." title="Specialty Roasters" items={roasters} />
        <PartnerGrid label="02." title="Tools & Community" items={tools} />
      </section>

      <section className="spotlight">
        <div className="spotlight-copy">
          <p className="eyebrow red">Bilaspur Launch Exclusive</p>
          <h2>
            Roaster <span>of the Week</span>
          </h2>
          <article className="roaster-card">
            <h3>Kruptos Coffee Roasters</h3>
            <p className="origin">Mudigere, India</p>
            <dl>
              <div>
                <dt>Coffee:</dt>
                <dd>Prakasha Coffee Estate</dd>
              </div>
              <div>
                <dt>Notes:</dt>
                <dd>Mixed Berries, Nutty, Chocolate, Structured aftertaste</dd>
              </div>
              <div>
                <dt>Process:</dt>
                <dd>Semi-washed</dd>
              </div>
              <div>
                <dt>Roast level:</dt>
                <dd>Medium Dark & Light Roast (Blend)</dd>
              </div>
            </dl>
            <p className="story">
              Sourced from the high-altitude Prakasha Coffee Estate in Mudigere,
              this Semi-Washed process blend is a celebration of terroir.
            </p>
          </article>
          <div className="spotlight-actions">
            <a className="button primary" href="#locations">
              Experience at Raipur Only
            </a>
            <span>Currently Brewing</span>
          </div>
        </div>
        <div className="spotlight-image">
          <Image
            src="/assets/1dm/roaster-week.jpg"
            alt="Kruptos Coffee Roasters Prakasha Coffee Estate"
            fill
            sizes="(min-width: 900px) 45vw, 100vw"
          />
        </div>
      </section>

      <section id="locations" className="locations">
        <h2>Our Presence</h2>
        <div className="location-grid">
          {locations.map(([city, detail]) => (
            <a href="https://www.instagram.com/1dollarmoffee/" key={city}>
              <h3>{city}</h3>
              <p>{detail}</p>
              <span>Find Us On Instagram</span>
            </a>
          ))}
        </div>
      </section>

      <footer>
        Copyright &copy; 2026 1DM | Specialty Coffee for Everyone | Powered by
        [1DollarMoffe Pvt Ltd]
      </footer>
    </main>
  );
}

function PartnerGrid({
  label,
  title,
  items,
}: {
  label: string;
  title: string;
  items: string[];
}) {
  return (
    <div className="partner-category">
      <h3>
        <span>{label}</span> {title}
      </h3>
      <div className="partner-grid">
        {items.map((item) => (
          <a className="partner-card" href="#network" key={item}>
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}
