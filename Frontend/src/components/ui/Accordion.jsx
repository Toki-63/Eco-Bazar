import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-gray-100 rounded-lg border border-gray-100">
      {items.map(([q, a], i) => (
        <div key={q}>
          <h3><button className="flex w-full items-center justify-between px-5 py-4 text-left font-medium" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {q}<ChevronDown className={`transition ${open === i ? 'rotate-180 text-primary' : ''}`} size={18} />
          </button></h3>
          {open === i && <p className="px-5 pb-5 text-sm2 text-gray-500">{a}</p>}
        </div>
      ))}
    </div>
  );
}
