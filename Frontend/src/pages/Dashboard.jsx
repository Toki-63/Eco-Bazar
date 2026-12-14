import { useState } from 'react';
import { ArrowRight, LayoutDashboard, LogOut, MapPin, Pencil, Settings, ShoppingBag, UserRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const initialProfile = { name: 'Dennis Nzioki', email: 'dennisnzioki@gmail.com', phone: '254 555-0110' };
const initialAddress = { name: 'Dennis Nzioki', address: '4140 Parker Rd. Allentown, New Runda 31134', email: 'dennisnzioki@gmail.com', phone: '254 555-0110' };
const orders = [
  ['#738', '8 Sep, 2020', '$135.00', 'On the way'],
  ['#703', '24 May, 2020', '$25.00', 'Delivered'],
  ['#130', '22 Oct, 2020', '$250.00', 'Delivered'],
  ['#561', '1 Feb, 2020', '$35.00', 'Delivered'],
  ['#536', '21 Sep, 2020', '$578.00', 'Delivered'],
  ['#492', '22 Oct, 2020', '$345.00', 'Delivered'],
];

function EditableCard({ title, icon: Icon, editing, onEdit, children, className = '' }) {
  return <section className={`rounded-lg border border-gray-100 p-5 sm:p-6 ${className}`}>
    <div className="mb-5 flex items-center justify-between gap-3">
      <h2 className="text-sm2 font-medium uppercase tracking-wide text-gray-600">{Icon && <Icon size={17} className="mr-2 inline text-primary" />}{title}</h2>
      <button type="button" onClick={onEdit} aria-pressed={editing} className="inline-flex items-center gap-1.5 text-sm2 font-medium text-primary hover:text-primary-dark"><Pencil size={15} />{editing ? 'Cancel' : `Edit ${title === 'Billing Address' ? 'Address' : 'Profile'}`}</button>
    </div>
    {children}
  </section>;
}

function OrderTable({ rows = orders.slice(0, 3) }) {
  return <div className="overflow-x-auto">
    <table className="w-full min-w-[560px] text-left text-sm2">
      <thead><tr className="border-b border-gray-100 text-tiny uppercase text-gray-500"><th className="pb-3 pr-4 font-normal">Order ID</th><th className="pb-3 pr-4 font-normal">Date</th><th className="pb-3 pr-4 font-normal">Total</th><th className="pb-3 font-normal">Status</th></tr></thead>
      <tbody>{rows.map(([id, date, total, status]) => <tr key={id} className="border-b border-gray-50 last:border-0"><td className="py-3 pr-4 font-medium">{id}</td><td className="py-3 pr-4 text-gray-600">{date}</td><td className="py-3 pr-4 text-gray-600">{total}</td><td className={status === 'Delivered' ? 'py-3 text-gray-600' : 'py-3 font-medium text-warning'}>{status}</td></tr>)}</tbody>
    </table>
  </div>;
}

export default function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [section, setSection] = useState('Dashboard');
  const [profile, setProfile] = useState(initialProfile);
  const [address, setAddress] = useState(initialAddress);
  const [editing, setEditing] = useState('');
  const [saved, setSaved] = useState('');
  const nav = [
    ['Dashboard', LayoutDashboard],
    ['Order History', ShoppingBag],
    ['Settings', Settings],
  ];
  const toggleEdit = (key) => { setEditing(editing === key ? '' : key); setSaved(''); };
  const update = (kind, key, value) => (kind === 'profile' ? setProfile : setAddress)((current) => ({ ...current, [key]: value }));
  const save = (key) => { setEditing(''); setSaved(key); };

  return <>
    <PageHeader trail={[[ 'Account' ], [ 'Dashboard' ]]} />
    <div className="container grid gap-6 py-10 lg:grid-cols-[312px_minmax(0,1fr)] lg:gap-6">
      <aside className="h-fit overflow-hidden rounded-lg border border-gray-100">
        <h2 className="border-b border-gray-100 px-5 py-4 text-lg2 font-semibold">Navigation</h2>
        <nav aria-label="Account navigation" className="grid p-2">
          {nav.map(([label, Icon]) => <button key={label} type="button" onClick={() => { setSection(label); setEditing(''); setSaved(''); }} aria-current={section === label ? 'page' : undefined} className={`flex items-center gap-3 rounded px-4 py-3 text-left text-sm2 ${section === label ? 'bg-gray-50 font-medium text-primary' : 'text-gray-600 hover:bg-gray-50'}`}><Icon size={18} />{label}</button>)}
          <button type="button" onClick={() => { logout(); navigate('/sign-in'); }} className="flex items-center gap-3 rounded px-4 py-3 text-left text-sm2 text-gray-600 hover:bg-gray-50"><LogOut size={18} />Log-out</button>
        </nav>
      </aside>

      <div className="min-w-0">
        <h1 className="sr-only">{section}</h1>
        {section === 'Dashboard' && <>
          <div className="grid gap-5 xl:grid-cols-2">
            <EditableCard title="Profile" icon={UserRound} editing={editing === 'profile'} onEdit={() => toggleEdit('profile')}>
              <div className="flex items-center gap-4">
                <img src="/assets/people/dashboard-avatar.png" alt="" className="h-16 w-16 rounded-full object-cover" />
                <div><h2 className="text-lg2 font-medium">{profile.name}</h2><p className="text-sm2 text-gray-500">Customer</p></div>
              </div>
              {editing === 'profile' ? <div className="mt-5 grid gap-3">
                {Object.entries(profile).map(([key, value]) => <label key={key} className="grid gap-1 text-sm2 capitalize text-gray-600">{key}<input className="field" value={value} onChange={(event) => update('profile', key, event.target.value)} /></label>)}
                <button type="button" onClick={() => save('profile')} className="btn btn-primary mt-1 w-fit">Save Changes</button>
              </div> : <div className="mt-4 grid gap-1 text-sm2 text-gray-600"><a className="hover:text-primary" href={`mailto:${profile.email}`}>{profile.email}</a><a className="hover:text-primary" href={`tel:${profile.phone}`}>{profile.phone}</a></div>}
              {saved === 'profile' && editing === '' && <p role="status" className="mt-3 text-sm2 text-success">Profile updated on this device.</p>}
            </EditableCard>
            <EditableCard title="Billing Address" icon={MapPin} editing={editing === 'address'} onEdit={() => toggleEdit('address')}>
              {editing === 'address' ? <div className="grid gap-3">
                {Object.entries(address).map(([key, value]) => <label key={key} className="grid gap-1 text-sm2 capitalize text-gray-600">{key}<input className="field" value={value} onChange={(event) => update('address', key, event.target.value)} /></label>)}
                <button type="button" onClick={() => save('address')} className="btn btn-primary mt-1 w-fit">Save Changes</button>
              </div> : <><h2 className="font-medium">{address.name}</h2><p className="mt-2 text-sm2 leading-6 text-gray-600">{address.address}</p><a href={`mailto:${address.email}`} className="mt-2 block text-sm2 text-gray-600 hover:text-primary">{address.email}</a><a href={`tel:${address.phone}`} className="mt-1 block text-sm2 text-gray-600 hover:text-primary">{address.phone}</a></>}
              {saved === 'address' && editing === '' && <p role="status" className="mt-3 text-sm2 text-success">Address updated on this device.</p>}
            </EditableCard>
          </div>
          <section className="mt-5 rounded-lg border border-gray-100 p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3"><h2 className="text-xl2 font-medium">Recent Order History</h2><button type="button" onClick={() => setSection('Order History')} className="inline-flex items-center gap-1 text-sm2 font-medium text-primary hover:text-primary-dark">View All <ArrowRight size={16} /></button></div>
            <OrderTable />
          </section>
        </>}

        {section === 'Order History' && <section className="rounded-lg border border-gray-100 p-5 sm:p-6"><h2 className="mb-5 text-xl2 font-semibold">Order History</h2><OrderTable rows={orders} /></section>}

        {section === 'Settings' && <section className="rounded-lg border border-gray-100 p-5 sm:p-6"><h2 className="text-xl2 font-semibold">Account Settings</h2><p className="mt-2 text-sm2 text-gray-500">Manage your profile and billing details from your dashboard.</p><div className="mt-6 flex flex-wrap gap-3"><button type="button" onClick={() => { setSection('Dashboard'); toggleEdit('profile'); }} className="btn btn-soft"><UserRound size={17} />Edit Profile</button><button type="button" onClick={() => { setSection('Dashboard'); toggleEdit('address'); }} className="btn btn-soft"><MapPin size={17} />Edit Address</button></div></section>}
      </div>
    </div>
  </>;
}
