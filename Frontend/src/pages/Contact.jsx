import PageHeader from '../components/common/PageHeader.jsx';
import Field from '../components/ui/Field.jsx';
import useForm from '../hooks/useForm.js';
import { isEmail, required } from '../utils/validators.js';
import { sendContactMessage } from '../services/productService.js';
export default function Contact() {
  const f = useForm({ name: '', email: '', subject: '', message: '' }, (v) => ({ ...(required(v.name) && { name: 'Required' }), ...(!isEmail(v.email) && { email: 'Enter a valid email' }), ...(required(v.message) && { message: 'Required' }) }), sendContactMessage);
  return (<><PageHeader trail={[['Contact Us']]} /><div className="container max-w-2xl py-12"><h1 className="mb-6 text-h5 font-semibold">Just Say Hello!</h1>
    <form onSubmit={f.handleSubmit} noValidate className="grid gap-4"><div className="grid gap-4 sm:grid-cols-2"><Field label="Your name" name="name" value={f.values.name} onChange={f.onChange} error={f.errors.name} /><Field label="Email" name="email" type="email" value={f.values.email} onChange={f.onChange} error={f.errors.email} /></div>
      <Field label="Subject" name="subject" value={f.values.subject} onChange={f.onChange} />
      <div><label htmlFor="message" className="mb-1.5 block text-sm2 text-gray-700">Message</label><textarea id="message" name="message" rows="5" value={f.values.message} onChange={f.onChange} aria-invalid={!!f.errors.message} className={`field ${f.errors.message ? 'field-error' : ''}`} />{f.errors.message && <p className="mt-1 text-tiny text-error">{f.errors.message}</p>}</div>
      {f.status === 'success' && <p role="status" className="text-sm2 text-success">{f.message}</p>}{f.status === 'error' && <p role="alert" className="text-sm2 text-error">{f.message}</p>}
      <button disabled={f.status === 'loading'} className="btn btn-primary w-fit">{f.status === 'loading' ? 'Sending…' : 'Send Message'}</button></form></div></>);
}
