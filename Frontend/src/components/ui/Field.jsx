export default function Field({ label, error, id, ...props }) {
  const fid = id || props.name;
  return (
    <div>
      {label && <label htmlFor={fid} className="mb-1.5 block text-sm2 text-gray-700">{label}</label>}
      <input id={fid} className={`field ${error ? 'field-error' : ''}`} aria-invalid={!!error} aria-describedby={error ? `${fid}-err` : undefined} {...props} />
      {error && <p id={`${fid}-err`} className="mt-1 text-tiny text-error">{error}</p>}
    </div>
  );
}
