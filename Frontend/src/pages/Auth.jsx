import { Link, useNavigate } from 'react-router-dom';
import Field from '../components/ui/Field.jsx';
import useForm from '../hooks/useForm.js';
import { isEmail, required } from '../utils/validators.js';
import { useAuth } from '../context/AuthContext.jsx';
import { authService } from '../services/authService.js';

function Card({ title, children, footer }) {
  return <div className="grid place-items-center bg-gray-50 px-4 py-16"><div className="w-full max-w-[520px] rounded-lg bg-white p-8 shadow-lg"><h1 className="mb-6 text-center text-h5 font-semibold">{title}</h1>{children}<p className="mt-6 text-center text-sm2 text-gray-500">{footer}</p></div></div>;
}
const Status = ({ f }) => (<>{f.status === 'error' && <p role="alert" className="text-sm2 text-error">{f.message}</p>}{f.status === 'success' && f.message && <p role="status" className="text-sm2 text-success">{f.message}</p>}</>);

export function SignIn() {
  const { login } = useAuth(); const nav = useNavigate();
  const f = useForm({ email: '', password: '' }, (v) => ({ ...(!isEmail(v.email) && { email: 'Enter a valid email' }), ...(required(v.password) && { password: 'Password is required' }) }), async (v) => { await login(v); nav('/'); });
  return (<Card title="Sign In" footer={<>Don’t have account? <Link to="/create-account" className="font-medium text-gray-900 hover:text-primary">Register</Link></>}>
    <form onSubmit={f.handleSubmit} noValidate className="grid gap-4"><Field label="Email" name="email" type="email" autoComplete="email" placeholder="Email" value={f.values.email} onChange={f.onChange} error={f.errors.email} />
      <Field label="Password" name="password" type="password" autoComplete="current-password" placeholder="Password" value={f.values.password} onChange={f.onChange} error={f.errors.password} />
      <div className="flex justify-between text-sm2"><label className="flex items-center gap-2"><input type="checkbox" name="remember" onChange={f.onChange} className="accent-primary" />Remember me</label><Link to="/forgot-password" className="text-gray-500 hover:text-primary">Forget Password</Link></div>
      <Status f={f} /><button disabled={f.status === 'loading'} className="btn btn-primary">{f.status === 'loading' ? 'Signing in…' : 'Login'}</button></form></Card>);
}
export function CreateAccount() {
  const { register } = useAuth(); const nav = useNavigate();
  const f = useForm({ name: '', email: '', password: '', confirm: '', terms: false }, (v) => ({
    ...(required(v.name) && { name: 'Name is required' }), ...(!isEmail(v.email) && { email: 'Enter a valid email' }), ...(v.password.length < 8 && { password: 'Use at least 8 characters' }),
    ...(v.confirm !== v.password && { confirm: 'Passwords do not match' }), ...(!v.terms && { terms: 'Please accept the terms' }),
  }), async (v) => { await register({ name: v.name, email: v.email, password: v.password }); nav('/'); });
  return (<Card title="Create Account" footer={<>Already have account? <Link to="/sign-in" className="font-medium text-gray-900 hover:text-primary">Login</Link></>}>
    <form onSubmit={f.handleSubmit} noValidate className="grid gap-4"><Field label="Full name" name="name" value={f.values.name} onChange={f.onChange} error={f.errors.name} /><Field label="Email" name="email" type="email" value={f.values.email} onChange={f.onChange} error={f.errors.email} />
      <Field label="Password" name="password" type="password" autoComplete="new-password" value={f.values.password} onChange={f.onChange} error={f.errors.password} /><Field label="Confirm password" name="confirm" type="password" autoComplete="new-password" value={f.values.confirm} onChange={f.onChange} error={f.errors.confirm} />
      <label className="flex items-center gap-2 text-sm2"><input type="checkbox" name="terms" checked={f.values.terms} onChange={f.onChange} className="accent-primary" />Accept all terms & conditions</label>{f.errors.terms && <p className="text-tiny text-error">{f.errors.terms}</p>}
      <Status f={f} /><button disabled={f.status === 'loading'} className="btn btn-primary">{f.status === 'loading' ? 'Creating…' : 'Create Account'}</button></form></Card>);
}
export function ForgotPassword() {
  const f = useForm({ email: '' }, (v) => (isEmail(v.email) ? {} : { email: 'Enter a valid email' }), (v) => authService.forgotPassword(v));
  return (<Card title="Forgot Password" footer={<Link to="/sign-in" className="text-primary">Back to Sign In</Link>}>
    <form onSubmit={f.handleSubmit} noValidate className="grid gap-4"><Field label="Email" name="email" type="email" value={f.values.email} onChange={f.onChange} error={f.errors.email} /><Status f={f} />
      <button disabled={f.status === 'loading'} className="btn btn-primary">Send reset link</button></form></Card>);
}
