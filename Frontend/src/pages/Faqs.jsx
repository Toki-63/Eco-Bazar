import PageHeader from '../components/common/PageHeader.jsx';
import Accordion from '../components/ui/Accordion.jsx';
import { faqs } from '../services/mockData.js';
export default function Faqs() { return (<><PageHeader trail={[['Pages'], ['FAQs']]} /><div className="container max-w-3xl py-12"><h1 className="mb-8 text-center text-h5 font-semibold">Frequently Asked Questions</h1><Accordion items={faqs} /></div></>); }
