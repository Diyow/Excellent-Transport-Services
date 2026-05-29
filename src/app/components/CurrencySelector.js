'use client';

import { useCurrency, CURRENCIES } from '../context/CurrencyContext';

export default function CurrencySelector({ id }) {
  const { currency, setCurrency } = useCurrency();

  return (
    <select
      id={id}
      value={currency}
      onChange={(e) => setCurrency(e.target.value)}
      className="border border-slate-300 rounded-sm px-3 py-3 text-sm text-slate-600 bg-white"
    >
      <option value={CURRENCIES.IDR}>IDR</option>
      <option value={CURRENCIES.USD}>USD</option>
      <option value={CURRENCIES.AUD}>AUD</option>
    </select>
  );
}
