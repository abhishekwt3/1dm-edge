import Image from "next/image";
import Link from "next/link";

type Product = {
  name: string;
  buy: number;
  rent?: number;
  image: string;
  category: "Grinders & Machines" | "Drippers & Servers" | "Kettles & Scales" | "Filters & Accs";
};

const products: Product[] = [
  {
    name: "DF64 Gen 2 Grinder",
    buy: 43200,
    rent: 1903,
    image: "main_93635a9d-decd-4ea1-a541-a299db69ca13-300x300.webp",
    category: "Grinders & Machines",
  },
  {
    name: "Fellow Ode Brew Grinder Gen 2",
    buy: 52500,
    rent: 1600,
    image: "Ode-Coffee-Grinder-01-Matte-Black-05_900x_482249fb-b2ed-44f6-a9a4-286226f606a1-300x300.webp",
    category: "Grinders & Machines",
  },
  {
    name: "Comandante MK4 Nitro",
    buy: 29000,
    rent: 1200,
    image: "5_-_Racing_Green_L1-300x300.webp",
    category: "Grinders & Machines",
  },
  {
    name: "Timemore Chestnut C3S",
    buy: 6500,
    rent: 450,
    image: "TimemoreChestnutC3SBlack9-300x300.webp",
    category: "Grinders & Machines",
  },
  {
    name: "xBloom Studio Brewer",
    buy: 95000,
    rent: 6500,
    image: "Midnight_Black_4_1-300x300.webp",
    category: "Grinders & Machines",
  },
  {
    name: "Meraki Espresso Machine",
    buy: 242000,
    rent: 6998,
    image: "MERAKI_BLACK_9-300x300.webp",
    category: "Grinders & Machines",
  },
  {
    name: "Mahlkonig X54 Grinder",
    buy: 53000,
    rent: 2100,
    image: "X54-Black-300x300.webp",
    category: "Grinders & Machines",
  },
  {
    name: "Mahlkonig X64 SD",
    buy: 65000,
    rent: 3200,
    image: "Mahlkoning_X64_SD_Coffee_Grinder_White_4-300x300.webp",
    category: "Grinders & Machines",
  },
  {
    name: "Baratza Encore ESP",
    buy: 21000,
    rent: 1100,
    image: "ZCG495_Carousel3-300x300.webp",
    category: "Grinders & Machines",
  },
  {
    name: "Origami Dripper Air S",
    buy: 2400,
    rent: 178,
    image: "78021248_a_6_86bbc3c3-c86e-4a18-9833-a418ffe7c5c7-300x300.webp",
    category: "Drippers & Servers",
  },
  {
    name: "Omni Dripper 2",
    buy: 1700,
    rent: 250,
    image: "Omni_Dripper_2_Black_1-300x300.webp",
    category: "Drippers & Servers",
  },
  {
    name: "Precise Binocular Set",
    buy: 6500,
    rent: 400,
    image: "PR-BDS-B-300x300.webp",
    category: "Drippers & Servers",
  },
  {
    name: "UFO Ceramic Black Dripper",
    buy: 7500,
    rent: 350,
    image: "UFOCeramicBlackDripper4-300x300.webp",
    category: "Drippers & Servers",
  },
  {
    name: "UFO V2 Midnight",
    buy: 4800,
    rent: 299,
    image: "UFOV2MidnightDripper1-300x300.webp",
    category: "Drippers & Servers",
  },
  {
    name: "Hario V60 Server Set",
    buy: 2100,
    rent: 199,
    image: "VCSD-02-PGR_Web01-300x300.webp",
    category: "Drippers & Servers",
  },
  {
    name: "Hario Cold Water Tower",
    buy: 24500,
    rent: 1200,
    image: "New_Project-300x300.webp",
    category: "Drippers & Servers",
  },
  {
    name: "Hario Mizudashi Pot",
    buy: 2600,
    rent: 150,
    image: "Hario_Mizudashi_7-300x300.webp",
    category: "Drippers & Servers",
  },
  {
    name: "Hario Filter-in Bottle",
    buy: 2400,
    rent: 200,
    image: "Hario_Olive_Green_Bottle_9-300x300.webp",
    category: "Drippers & Servers",
  },
  {
    name: "Timemore Small U Press",
    buy: 2000,
    rent: 200,
    image: "U-French-Press-Black-1-300x300.webp",
    category: "Drippers & Servers",
  },
  {
    name: "BG Glass French Press",
    buy: 1300,
    rent: 148,
    image: "BG_Glass_French_Press_350ml_4-300x300.webp",
    category: "Drippers & Servers",
  },
  {
    name: "Flair Cafe Kettle 800ml",
    buy: 9200,
    rent: 497,
    image: "Flair-Cafe-Kettle-800ml-8-300x300.webp",
    category: "Kettles & Scales",
  },
  {
    name: "Brewista Artisan 1L",
    buy: 22000,
    rent: 1200,
    image: "ArtisanKettlesolidblackonblacksideview_1080x_14b97e20-a08a-4a35-831d-a586d45df4e4-300x300.webp",
    category: "Kettles & Scales",
  },
  {
    name: "Timemore Fish Smart",
    buy: 14300,
    rent: 698,
    image: "Timemore-Fish-Smart-pro-900ml-RH-1_40979075-8a00-447d-8a58-b0d30d2d0f5b-300x300.webp",
    category: "Kettles & Scales",
  },
  {
    name: "Timemore Basic 2.0 Scale",
    buy: 5100,
    rent: 349,
    image: "Timenore-Scale-2-White-1-300x300.webp",
    category: "Kettles & Scales",
  },
  {
    name: "Timemore Basic 3.0 Scale",
    buy: 5200,
    rent: 398,
    image: "H15f1ae4cf3b549da961673ad45fba2137-300x300.webp",
    category: "Kettles & Scales",
  },
  {
    name: "Subminimal Dosing Cup",
    buy: 5500,
    rent: 119,
    image: "SubminimalSubscaleDigitalCoffeeDosingCup13-300x300.webp",
    category: "Kettles & Scales",
  },
  {
    name: "Timemore Fish Pro X",
    buy: 14500,
    rent: 850,
    image: "PscRjqQVBC3atxFpLOKb_84-300x294.webp",
    category: "Kettles & Scales",
  },
  {
    name: "Sibarist FAST Specialty Filter (100 Pack)",
    buy: 5000,
    image: "SIBARIST-FAST-FILTERS-2-240x300.webp",
    category: "Filters & Accs",
  },
  {
    name: "Chemex Circle Filters (100)",
    buy: 1200,
    image: "Chemex-Circle-Filters-100-300x300.webp",
    category: "Filters & Accs",
  },
  {
    name: "Hario V60 02 Natural",
    buy: 500,
    image: "Hario-V60-02-Natural-300x300.webp",
    category: "Filters & Accs",
  },
  {
    name: "Aeropress Replacement Filters",
    buy: 1000,
    image: "Aeropress-Replacement-Filters-300x300.webp",
    category: "Filters & Accs",
  },
  {
    name: "Kalita Wave 155 Filters",
    buy: 1200,
    image: "Kalita-Wave-155-Filters-300x300.webp",
    category: "Filters & Accs",
  },
  {
    name: "UFO Paper Filter Type A",
    buy: 1700,
    image: "UFO-Paper-Filter-Type-A-300x300.webp",
    category: "Filters & Accs",
  },
  {
    name: "Hario My Cafe Drip Filter",
    buy: 500,
    image: "Hario-My-Cafe-Drip-Filter-300x300.webp",
    category: "Filters & Accs",
  },
  {
    name: "Premium Flat Bottom Filters",
    buy: 800,
    image: "Premium-Flat-Bottom-Filters-300x300.webp",
    category: "Filters & Accs",
  },
];

const categories = [
  "Grinders & Machines",
  "Drippers & Servers",
  "Kettles & Scales",
  "Filters & Accs",
] as const;

const formatInr = (value: number) => `\u20B9${value.toLocaleString("en-IN")}`;

const toolsCss = `
.tools-shell{min-height:100vh;background:#0f0f0f;color:#fff}
.tools-nav{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:26px 8%;border-bottom:1px solid #202020;background:rgba(10,10,10,.94)}
.tools-nav img{height:52px;width:auto}.tools-nav nav{display:flex;gap:20px;color:rgba(255,255,255,.72);font-size:.76rem;font-weight:900;letter-spacing:.16em;text-transform:uppercase}.tools-nav nav a:hover{color:var(--gold)}
.tools-hero{max-width:980px;margin:0 auto;padding:112px 8% 54px;text-align:center}.tools-hero h1{margin:0;font-size:clamp(3rem,8vw,6.1rem);font-weight:950;letter-spacing:0;line-height:.95}
.tools-hero h1 span,.equity-rule h2 span{color:var(--tan);font-family:Georgia,"Times New Roman",serif;font-style:italic}.tools-hero p:not(.eyebrow){max-width:790px;margin:24px auto 0;color:rgba(255,255,255,.5);font-size:1.12rem;line-height:1.7}
.comparison-grid,.equity-rule{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:30px;width:min(1100px,88%);margin:40px auto}.comparison-grid article,.equity-rule article{border:1px solid #242424;border-radius:12px;background:#141414;padding:38px}
.comparison-grid .elite-box{border-color:transparent;background:var(--tan);color:#050505;box-shadow:0 20px 40px rgba(192,130,97,.2)}.comparison-grid h2,.equity-rule h2{margin:0 0 20px;font-size:clamp(1.55rem,3vw,2.6rem);font-weight:950;line-height:1.08;text-transform:uppercase}
.comparison-grid ul{display:grid;gap:12px;margin:0;padding:0;list-style:none}.comparison-grid li{font-weight:850}.comparison-grid article:not(.elite-box) li{color:rgba(255,255,255,.62)}
.equity-rule{align-items:center;margin-top:72px;border-bottom:1px solid #222;padding-bottom:72px}.equity-rule>div p,.equity-rule article p:not(.eyebrow){color:rgba(255,255,255,.54);font-size:1rem;line-height:1.75}.equity-rule article{border-color:var(--tan);background:#0a0a0a}
.bundle-callout{padding:62px 8%;background:#0a0a0a}.bundle-callout article{position:relative;max-width:850px;margin:0 auto;border:2px solid var(--tan);border-radius:12px;background:#141414;padding:40px}.bundle-callout span{display:inline-flex;margin-bottom:22px;border-radius:4px;background:var(--gold);color:#050505;padding:6px 12px;font-size:.64rem;font-weight:950;letter-spacing:.14em;text-transform:uppercase}.bundle-callout h2{margin:0 0 12px;font-size:clamp(1.9rem,4vw,3.1rem);font-weight:950}.bundle-callout p{color:rgba(255,255,255,.52)}.bundle-callout strong{display:block;margin:22px 0;color:var(--gold);font-size:clamp(2rem,4vw,3.2rem);line-height:1}.bundle-callout small{color:rgba(255,255,255,.38);font-size:1rem}
.bundle-callout a,.shop-actions a{display:inline-flex;min-height:48px;align-items:center;justify-content:center;border-radius:4px;background:var(--tan);color:white;padding:14px 18px;font-size:.72rem;font-weight:950;letter-spacing:.12em;text-align:center;text-transform:uppercase}
.category-nav{position:sticky;top:0;z-index:10;display:flex;justify-content:center;gap:8px;overflow-x:auto;border-top:1px solid #222;border-bottom:1px solid #222;background:#141414;padding:18px 8%}.category-nav a{flex:0 0 auto;border:1px solid #333;border-radius:4px;color:#8c8c8c;padding:12px 18px;font-size:.64rem;font-weight:950;letter-spacing:.1em;text-transform:uppercase}.category-nav a:hover{border-color:var(--tan);background:var(--tan);color:white}
.product-sections{padding:28px 8% 100px}.product-category{scroll-margin-top:90px;margin-top:54px}.product-category h2{max-width:1200px;margin:0 auto 24px;color:var(--gold);font-size:clamp(1.8rem,4vw,3rem);font-weight:950}.shop-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:24px;max-width:1200px;margin:0 auto}.shop-card{display:flex;min-height:472px;flex-direction:column;overflow:hidden;border:1px solid #242424;border-radius:12px;background:#1a1a1a}.shop-image{display:grid;height:260px;place-items:center;background:#fff;padding:20px}.shop-image img{max-height:100%;width:auto;object-fit:contain}.shop-info{display:flex;flex:1;flex-direction:column;padding:20px}.shop-info h3{margin:0;color:white;font-size:1.05rem;font-weight:850;line-height:1.35}.shop-actions{display:grid;gap:9px;margin-top:auto;padding-top:22px}.shop-actions .rent-link{justify-content:space-between;background:#070707;color:var(--gold)}
@media(max-width:980px){.comparison-grid,.equity-rule{grid-template-columns:1fr}}@media(max-width:620px){.tools-nav{align-items:flex-start;flex-direction:column}.tools-nav nav{flex-wrap:wrap}.shop-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.shop-card{min-height:382px}.shop-image{height:160px;padding:14px}.shop-info,.bundle-callout article,.comparison-grid article,.equity-rule article{padding:22px}.shop-actions a{min-height:44px;padding:10px;font-size:.58rem;letter-spacing:.08em}}
`;

export default function ToolsPage() {
  return (
    <main className="tools-shell">
      <style>{toolsCss}</style>
      <header className="tools-nav">
        <Link href="/" aria-label="1DM home">
          <Image src="/assets/1dm/logo.png" alt="1DM" width={192} height={64} priority />
        </Link>
        <nav>
          <Link href="/">Home</Link>
          <a href="#products">Products</a>
          <a href="#bundle">Bundle</a>
        </nav>
      </header>

      <section className="tools-hero">
        <p className="eyebrow gold">1DM Tools</p>
        <h1>
          Stop Buying.
          <br />
          <span>Start Accessing.</span>
        </h1>
        <p>
          Raipur&apos;s first high-end coffee equipment registry. Trial for 3 days,
          rent for months, or buy for life.
        </p>
      </section>

      <section className="comparison-grid" aria-label="Customer comparison">
        <article>
          <h2>Normal Customer</h2>
          <ul>
            <li>Full upfront price</li>
            <li>Instant depreciation</li>
            <li>No trial period</li>
          </ul>
        </article>
        <article className="elite-box">
          <h2>1DM Elite Member</h2>
          <ul>
            <li>3-day free trial</li>
            <li>Rent from {formatInr(120)}/mo</li>
            <li>10% purchase equity</li>
          </ul>
        </article>
      </section>

      <section className="equity-rule">
        <div>
          <h2>
            The <span>Equity</span> Rule.
          </h2>
          <p>
            We believe renting should not be a loss. 10% of every rental payment
            you make is stored as credit toward purchasing that specific machine.
          </p>
        </div>
        <article>
          <p className="eyebrow gold">3-Day Trial Policy</p>
          <p>
            Self-pickup and drop-off from any 1DM Cafe. Valid for Elite Members
            only. {formatInr(0)} rental fee for 72 hours.
          </p>
        </article>
      </section>

      <section id="bundle" className="bundle-callout">
        <article>
          <span>Most Popular</span>
          <h2>Master Home Lab Bundle</h2>
          <p>Manual Grinder/Electric Grinder + Kettle + Scale + V60.</p>
          <strong>
            {formatInr(1200)} <small>/mo</small>
          </strong>
          <a href="#products">Subscribe Bundle via Razorpay</a>
        </article>
      </section>

      <nav className="category-nav" aria-label="Product categories">
        {categories.map((category) => (
          <a href={`#${category.toLowerCase().replaceAll(" ", "-").replaceAll("&", "and")}`} key={category}>
            {category}
          </a>
        ))}
      </nav>

      <section id="products" className="product-sections">
        {categories.map((category) => (
          <div
            className="product-category"
            id={category.toLowerCase().replaceAll(" ", "-").replaceAll("&", "and")}
            key={category}
          >
            <h2>{category}</h2>
            <div className="shop-grid">
              {products
                .filter((product) => product.category === category)
                .map((product) => (
                  <ProductCard product={product} key={product.name} />
                ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="shop-card">
      <div className="shop-image">
        <Image
          src={`/assets/shop/${product.image}`}
          alt={product.name}
          width={300}
          height={300}
        />
      </div>
      <div className="shop-info">
        <h3>{product.name}</h3>
        <div className="shop-actions">
          <a href="https://1dm.coffee/shop-2/">{`BUY - ${formatInr(product.buy)}`}</a>
          {product.rent ? (
            <a className="rent-link" href="https://1dm.coffee/shop-2/">
              <span>Rent</span>
              <span>{formatInr(product.rent)}/mo</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
