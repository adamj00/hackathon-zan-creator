import React from 'react';

const SectionHeader = ({ title, description }) => (
  <div className="mb-6 pb-2 border-b border-slate-200">
    <h3 className="text-lg font-semibold leading-6 text-slate-900">{title}</h3>
    {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
  </div>
);

export default SectionHeader;
