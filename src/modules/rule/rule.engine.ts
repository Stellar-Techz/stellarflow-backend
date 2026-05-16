export function evaluateRule(condition: any, event: any): boolean {
  if (!condition || !event) return false;

  const priceChange = event.priceChange || 0;
  const volume = event.volume || 0;
  const amount = event.amount || 0;
  const value = condition.value || 0;
  const operator = condition.operator || '>=';

  // 🐋 Whale Buy
  if (condition.type === 'whale_buy') {
    return event.isWhale && event.side === 'buy';
  }

  // 🔻 Big Sell
  if (condition.type === 'big_sell') {
    return event.side === 'sell' && compare(amount, operator, value);
  }

  // 🟢 Any Buy
  if (condition.type === 'buy') {
    return event.side === 'buy';
  }

  // 📈 Price Increase
  if (condition.type === 'price_increase') {
    return compare(priceChange, operator, value);
  }

  // 📉 Price Decrease
  if (condition.type === 'price_decrease') {
    return compare(priceChange, operator, -value);
  }

  // 🚀 Volume Spike
  if (condition.type === 'high_volume') {
    return compare(volume, operator, value);
  }

  return false;
}

function compare(a: number, operator: string, b: number): boolean {
  switch (operator) {
    case '>': return a > b;
    case '>=': return a >= b;
    case '<': return a < b;
    case '<=': return a <= b;
    case '==': return a === b;
    default: return false;
  }
}