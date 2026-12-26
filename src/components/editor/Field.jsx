export default function Field({ label, value = '', onChange, placeholder, area, type = 'text' }) {
  const Tag = area ? 'textarea' : 'input'
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold">{label}</span>
      <Tag className="input" type={area ? undefined : type} rows={area ? 4 : undefined} value={value}
        placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}
