import { Link, useLocation } from 'react-router-dom';
// Placeholder for Figma frames not yet built (see PENDING_TASKS.md). Honest, not a fake page.
export default function ComingSoon() { const { pathname } = useLocation(); return (<div className="container py-24 text-center"><h1 className="text-h5 font-semibold">Not implemented yet</h1><p className="mt-2 text-gray-500"><code>{pathname}</code> is routed but its Figma frame has not been built yet.</p><Link to="/" className="btn btn-primary mt-6">Back to Home</Link></div>); }
