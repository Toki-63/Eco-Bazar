import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
export default function PageHeader({ trail = [] }) {
  return (
    <div className="bg-gray-50 py-8"><nav aria-label="Breadcrumb" className="container flex items-center gap-2 text-sm2 text-gray-500">
      <Link to="/" aria-label="Home"><Home size={16} /></Link>
      {trail.map(([t, to], i) => <span key={t} className="flex items-center gap-2">› {to && i < trail.length - 1 ? <Link to={to} className="hover:text-primary">{t}</Link> : <span className="text-primary">{t}</span>}</span>)}
    </nav></div>
  );
}
