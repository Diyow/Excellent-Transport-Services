'use client';

import { useState, useEffect } from 'react';
import { useCurrency, CURRENCIES } from '../context/CurrencyContext';

export default function PriceDisplay({
  basePrice,
  originalPrice,
  currencyFrom = CURRENCIES.IDR,
  discountAmount = 0,
}) {
  const { currency, convertAmount, formatCurrency } = useCurrency();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Compute server-render/fallback price using IDR (default) to avoid hydration mismatch
  if (originalPrice !== undefined) {
    const serverOrig = formatCurrency(originalPrice, CURRENCIES.IDR);
    const serverDiscounted = formatCurrency(Math.max(0, originalPrice - discountAmount), CURRENCIES.IDR);

    if (!mounted) {
      return (
        <div className="flex flex-col">
          <span className="text-sm text-gray-400 line-through">{serverOrig}</span>
          <span className="text-lg font-bold text-green-600 inline-block px-2 py-1 rounded">
            {serverDiscounted}
          </span>
        </div>
      );
    }

    const clientOrig = formatCurrency(convertAmount(originalPrice, currencyFrom, currency), currency);
    const clientDiscounted = formatCurrency(
      convertAmount(Math.max(0, originalPrice - discountAmount), currencyFrom, currency),
      currency
    );

    return (
      <div className="flex flex-col">
        <span className="text-sm text-gray-400 line-through">{clientOrig}</span>
        <span className="text-lg font-bold text-green-600 inline-block px-2 py-1 rounded">
          {clientDiscounted}
        </span>
      </div>
    );
  }

  const serverPrice = formatCurrency(basePrice, CURRENCIES.IDR);
  if (!mounted) {
    return <span>From {serverPrice}</span>;
  }

  const converted = convertAmount(basePrice, currencyFrom, currency);
  return <span>From {formatCurrency(converted, currency)}</span>;
}
