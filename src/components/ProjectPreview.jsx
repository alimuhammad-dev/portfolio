import { useState } from "react";
import {
  ChevronDown,
  Code2,
  Layers3,
  ListChecks,
  Plus,
  ShoppingBag,
  Terminal,
} from "lucide-react";

const responses = {
  "GET /products": { items: ["Olive oil", "Basmati rice"], total: 2 },
  "GET /categories": { items: ["Pantry", "Grains"], total: 2 },
  "GET /products?page=2": { page: 2, items: ["Green tea"] },
  "PATCH /products/{id}": { id: 18, stock: 24, updated: true },
  "GET /orders": { orders: [104, 105], total: 2 },
  "POST /orders": { id: 106, status: "pending" },
};

const products = [
  { id: "notebook", title: "Notebook", price: 12, mark: "N" },
  { id: "desk-cup", title: "Desk cup", price: 16, mark: "C" },
];

const portfolioSections = {
  About: ["Ali M. Saeed", "Software engineer"],
  Work: ["Project showcase", "Responsive interfaces and reusable UI"],
};

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function DemoFrame({ icon: Mark, title, children }) {
  return (
    <>
      <div className="demo-header">
        <span><Mark size={15} aria-hidden="true" /> {title}</span>
        <small>Local demo</small>
      </div>
      <div className="demo-content">{children}</div>
    </>
  );
}

function DemoSelect({ label, value, onChange, children }) {
  return (
    <div className="demo-select">
      <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
      <ChevronDown size={16} aria-hidden="true" />
    </div>
  );
}

function EndpointPreview({ project }) {
  const [selected, setSelected] = useState("0");
  const [method, path, status] = project.previewRoutes[selected];
  const endpoint = `${method} ${path}`;

  return (
    <DemoFrame icon={Terminal} title="API console">
      <DemoSelect label="Sample API endpoint" value={selected} onChange={setSelected}>
        {project.previewRoutes.map(([verb, route], index) => (
          <option key={`${verb} ${route}`} value={index}>{verb} {route}</option>
        ))}
      </DemoSelect>
      <div className="demo-response" aria-live="polite" aria-atomic="true">
        <div><span>Sample JSON</span><strong>{status}</strong></div>
        <code>{JSON.stringify(responses[endpoint], null, 2)}</code>
      </div>
    </DemoFrame>
  );
}

function StorePreview() {
  const [cart, setCart] = useState({});
  const count = products.reduce((sum, product) => sum + (cart[product.id] ?? 0), 0);
  const total = products.reduce((sum, product) => sum + product.price * (cart[product.id] ?? 0), 0);

  function addProduct(id) {
    setCart((previous) => ({ ...previous, [id]: (previous[id] ?? 0) + 1 }));
  }

  return (
    <DemoFrame icon={ShoppingBag} title="Cart">
      <div className="demo-products">
        {products.map((product) => (
          <button
            className="demo-product"
            key={product.id}
            type="button"
            aria-label={`Add ${product.title} to demo cart`}
            onClick={() => addProduct(product.id)}
          >
            <span className="demo-product-mark" aria-hidden="true">{product.mark}</span>
            <span><strong>{product.title}</strong><small>{money.format(product.price)}</small></span>
            <Plus size={15} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="demo-cart">
        <p aria-live="polite" aria-atomic="true"><strong>{count} {count === 1 ? "item" : "items"}</strong> · {money.format(total)}</p>
        <button type="button" onClick={() => setCart({})} aria-label="Reset demo cart">Reset cart</button>
      </div>
    </DemoFrame>
  );
}

function CafePreview() {
  const stages = ["Queued", "Preparing", "Ready to serve"];
  const [stage, setStage] = useState(0);
  return (
    <DemoFrame icon={ListChecks} title="Kitchen ticket">
      <div className="demo-portfolio" aria-live="polite">
        <strong>Table 04 / Cappuccino</strong>
        <p key={stage} className="demo-update">{stages[stage]}</p>
      </div>
      <button type="button" onClick={() => setStage((stage + 1) % stages.length)}>
        {["Start preparing", "Mark ready", "New sample ticket"][stage]}
      </button>
    </DemoFrame>
  );
}

export function InventoryPreview() {
  const [vendor, setVendor] = useState("North");
  const [ledger, setLedger] = useState({ North: 12, South: 7 });
  const stock = ledger[vendor];
  function adjust(amount) {
    setLedger(previous => ({ ...previous, [vendor]: Math.max(0, previous[vendor] + amount) }));
  }
  return (
    <DemoFrame icon={Layers3} title="Sample stock ledger">
      <DemoSelect label="Sample vendor" value={vendor} onChange={setVendor}>
        {Object.keys(ledger).map(name => <option key={name} value={name}>{name} warehouse vendor</option>)}
      </DemoSelect>
      <div className="demo-portfolio" aria-live="polite">
        <strong>House blend / 250 g</strong>
        <p key={stock} className="demo-update">{stock} bags in stock</p>
      </div>
      <div className="demo-portfolio-nav">
        <button type="button" onClick={() => adjust(1)}>Receive one</button>
        <button type="button" disabled={stock === 0} onClick={() => adjust(-1)}>Issue one</button>
      </div>
    </DemoFrame>
  );
}

function PortfolioPreview() {
  const [section, setSection] = useState("About");
  const [heading, description] = portfolioSections[section];

  return (
    <DemoFrame icon={Code2} title="Portfolio">
      <div className="demo-portfolio-nav" role="group" aria-label="Sample portfolio sections">
        {Object.keys(portfolioSections).map((item) => (
          <button type="button" key={item} aria-pressed={item === section} onClick={() => setSection(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="demo-portfolio" aria-live="polite" aria-atomic="true">
        <strong>{heading}</strong>
        <p>{description}</p>
      </div>
    </DemoFrame>
  );
}

export function AnalyticsPreview() {
  const [metric, setMetric] = useState("Orders");
  const samples = metric === "Orders" ? [24, 36, 30] : [120, 108, 150];
  return (
    <DemoFrame icon={Layers3} title="Sample order analytics">
      <DemoSelect label="Chart metric" value={metric} onChange={setMetric}>
        <option>Orders</option><option>Revenue (USD)</option>
      </DemoSelect>
      <ul className="sample-chart" aria-label={metric}>
        {samples.map((value, index) => (
          <li key={index}>
            <span>{["Mon", "Tue", "Wed"][index]}</span>
            <i style={{ width: (value / Math.max(...samples)) * 100 + "%" }} />
            <b>{value}</b>
          </li>
        ))}
      </ul>
    </DemoFrame>
  );
}

const previews = {
  analytics: AnalyticsPreview,
  api: EndpointPreview,
  shop: StorePreview,
  inventory: InventoryPreview,
  cafe: CafePreview,
  portfolio: PortfolioPreview,
};

export default function ProjectPreview({ project }) {
  const { screenshot } = project;
  if (screenshot) {
    return (
      <img
        className="project-screenshot"
        src={screenshot.url}
        alt={screenshot.alt}
        width={1440}
        height={900}
        loading="lazy"
        decoding="async"
      />
    );
  }

  const Preview = previews[project.type];
  if (!Preview) return null;

  return (
    <div className="project-demo" data-demo={project.type} role="group" aria-label={`Interactive preview for ${project.title}`}>
      <Preview project={project} />
    </div>
  );
}
