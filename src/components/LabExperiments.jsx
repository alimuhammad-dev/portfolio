import { useState } from "react";
import { InventoryPreview, AnalyticsPreview } from "./ProjectPreview.jsx";

function Checkout() {
  const [quantity, setQuantity] = useState(2);
  const [checked, setChecked] = useState(false);
  const total = 2 + quantity;
  const available = 3;
  const verdict = total > available ? "Rejected" : "Accepted";
  return (
    <div className="experiment">
      <div className="experiment-heading"><strong>Order validation</strong><small>Sample cart</small></div>
      <h3>Basmati rice</h3>
      <p>Available stock <b>{available} bags</b></p>
      <p>Cart entry 1 <b>2 bags</b></p>
      <label>Cart entry 2
        <select value={quantity} onChange={event => { setQuantity(Number(event.target.value)); setChecked(false); }}>
          <option value={1}>1 bag</option><option value={2}>2 bags</option>
        </select>
      </label>
      <button type="button" onClick={() => setChecked(true)}>Validate checkout</button>
      <output aria-live="polite">
        {checked ? `${verdict} · ${total} requested, ${available} available.` : "Both entries request the same product."}
      </output>
    </div>
  );
}

const stages = [
  ["Chunk", "Split a sample returns policy into passages. One passage says unopened goods can be returned within 14 days."],
  ["Embed", "Represent each passage as a vector and store it with its source in a vector database."],
  ["Retrieve", "For the sample question ‘When can I return my order?’, semantic search selects the returns passage."],
  ["Answer", "Example answer grounded in the retrieved passage: unopened goods can be returned within 14 days."],
];

function Retrieval() {
  const [step, setStep] = useState(0);
  return (
    <div className="experiment">
      <div className="experiment-heading"><strong>RAG pipeline</strong><small>Educational simulation</small></div>
      <label>Pipeline stage
        <select value={step} onChange={event => setStep(Number(event.target.value))}>
          {stages.map(([title], index) => <option key={title} value={index}>{index + 1}. {title}</option>)}
        </select>
      </label>
      <output aria-live="polite">{stages[step][1]}</output>
    </div>
  );
}

const demos = {
  "Stock checkout": Checkout,
  "Order analytics": AnalyticsPreview,
  "Vendor isolation": InventoryPreview,
  "RAG pipeline": Retrieval,
};

export default function LabExperiments() {
  const [selected, setSelected] = useState("Stock checkout");
  const Demo = demos[selected];
  return (
    <>
      <label className="lab-toolbar lab-request">Experiment
        <select value={selected} onChange={event => setSelected(event.target.value)}>
          {Object.keys(demos).map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
      <div className="lab-stage"><div className="experiment-sheet"><Demo /></div></div>
    </>
  );
}
