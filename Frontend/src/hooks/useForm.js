import { useState } from 'react';
// Minimal client-side form helper. validate(values) -> { field: message }
export default function useForm(initial, validate, onSubmit) {
  const [values, setValues] = useState(initial); const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); const [message, setMessage] = useState('');
  const onChange = (e) => { setValues((v) => ({ ...v, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })); setErrors((x) => ({ ...x, [e.target.name]: undefined })); };
  const handleSubmit = async (e) => {
    e.preventDefault(); const errs = validate(values); setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus('loading'); setMessage('');
    try { const r = await onSubmit(values); setStatus('success'); setMessage(r?.message || ''); } catch (err) { setStatus('error'); setMessage(err.message || 'Something went wrong'); }
  };
  return { values, errors, status, message, onChange, handleSubmit };
}
