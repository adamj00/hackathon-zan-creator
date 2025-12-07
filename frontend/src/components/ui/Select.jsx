import React from 'react';

const Select = ({ label, name, value, onChange, options, children, required, error }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-slate-700 mb-1">
      {label} {required && '*'}
    </label>
    <select
      name={name}
      value={value || ''}
      onChange={onChange}
      className={`block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 shadow-sm ring-1 ring-inset ${
        error ? 'ring-red-500 focus:ring-red-600' : 'ring-slate-300 focus:ring-blue-600'
      } focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6`}
    >
      {children || (
        <>
          <option value="">Wybierz...</option>
          {options?.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </>
      )}
    </select>
    {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
  </div>
);

export default Select;
