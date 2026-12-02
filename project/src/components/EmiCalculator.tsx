import { useMemo, useState } from 'react';
import { Calculator, IndianRupee, Percent, CalendarClock, RotateCcw } from 'lucide-react';

type Field = 'amount' | 'rate' | 'tenure';

const LIMITS: Record<Field, { min: number; max: number }> = {
  amount: { min: 1000, max: 100000000 },
  rate: { min: 0.1, max: 100 },
  tenure: { min: 1, max: 360 },
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

const formatNumber = (value: number) =>
  new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(value);

function EmiCalculator() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('60');
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});

  const validate = (field: Field, value: string): string | undefined => {
    if (value.trim() === '') return 'This field is required.';
    const n = Number(value);
    if (Number.isNaN(n) || !Number.isFinite(n)) return 'Enter a valid number.';
    const { min, max } = LIMITS[field];
    if (n < min) return `Must be at least ${formatNumber(min)}.`;
    if (n > max) return `Must be at most ${formatNumber(max)}.`;
    if (field === 'tenure' && !Number.isInteger(n))
      return 'Enter a whole number of months.';
    return undefined;
  };

  const parsed = {
    amount: Number(amount),
    rate: Number(rate),
    tenure: Number(tenure),
  };

  const result = useMemo(() => {
    const valid =
      !validate('amount', amount) && !validate('rate', rate) && !validate('tenure', tenure);
    if (!valid) return null;
    const { amount: P, rate: R, tenure: N } = parsed;
    const r = R / 12 / 100;
    if (r === 0) {
      const emi = P / N;
      return { emi, totalInterest: emi * N - P, totalPayment: P };
    }
    const pow = Math.pow(1 + r, N);
    const emi = (P * r * pow) / (pow - 1);
    const totalPayment = emi * N;
    return { emi, totalInterest: totalPayment - P, totalPayment };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amount, rate, tenure]);

  const handleBlur = (field: Field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validate(field, valueOf(field)) }));
  };

  const valueOf = (field: Field) => {
    if (field === 'amount') return amount;
    if (field === 'rate') return rate;
    return tenure;
  };

  const handleChange = (field: Field, value: string) => {
    if (field === 'amount') setAmount(value);
    else if (field === 'rate') setRate(value);
    else setTenure(value);
    if (touched[field]) setErrors((e) => ({ ...e, [field]: validate(field, value) }));
  };

  const handleReset = () => {
    setAmount('500000');
    setRate('8.5');
    setTenure('60');
    setErrors({});
    setTouched({});
  };

  const showError = (field: Field) => (touched[field] ? errors[field] : undefined);

  const principalShare =
    result !== null && result.totalPayment > 0
      ? ((result.totalPayment - result.totalInterest) / result.totalPayment) * 100
      : 0;

  const tenureYears = parsed.tenure >= 12 && !errors.tenure;

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-4xl">
        <header className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-600 text-white mb-4 shadow-lg shadow-blue-600/20">
            <Calculator className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Loan EMI Calculator</h1>
          <p className="mt-2 text-slate-500">
            Enter your loan details to see your monthly payment instantly.
          </p>
        </header>

        <div className="bg-white rounded-3xl shadow-xl shadow-slate-900/5 border border-slate-100 overflow-hidden md:grid md:grid-cols-5">
          {/* Inputs */}
          <section className="p-6 sm:p-8 md:col-span-3 space-y-6">
            <div>
              <label htmlFor="amount" className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5">
                <IndianRupee className="w-4 h-4 text-blue-600" />
                Loan Amount
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                  ₹
                </span>
                <input
                  id="amount"
                  type="number"
                  inputMode="decimal"
                  min={LIMITS.amount.min}
                  max={LIMITS.amount.max}
                  value={amount}
                  onChange={(e) => handleChange('amount', e.target.value)}
                  onBlur={() => handleBlur('amount')}
                  aria-invalid={!!showError('amount')}
                  aria-describedby={showError('amount') ? 'amount-error' : undefined}
                  placeholder="e.g. 500000"
                  className={`w-full rounded-xl border pl-8 pr-4 py-2.5 text-slate-900 placeholder-slate-400 outline-none transition-colors focus:ring-2 ${
                    showError('amount')
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-200 focus:ring-blue-200 focus:border-blue-500'
                  }`}
                />
              </div>
              {showError('amount') && (
                <p id="amount-error" className="mt-1.5 text-xs text-red-600">{showError('amount')}</p>
              )}
            </div>

            <div>
              <label htmlFor="rate" className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5">
                <Percent className="w-4 h-4 text-blue-600" />
                Annual Interest Rate (%)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 pointer-events-none">
                  %
                </span>
                <input
                  id="rate"
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  min={LIMITS.rate.min}
                  max={LIMITS.rate.max}
                  value={rate}
                  onChange={(e) => handleChange('rate', e.target.value)}
                  onBlur={() => handleBlur('rate')}
                  aria-invalid={!!showError('rate')}
                  aria-describedby={showError('rate') ? 'rate-error' : undefined}
                  placeholder="e.g. 8.5"
                  className={`w-full rounded-xl border pl-4 pr-8 py-2.5 text-slate-900 placeholder-slate-400 outline-none transition-colors focus:ring-2 ${
                    showError('rate')
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-200 focus:ring-blue-200 focus:border-blue-500'
                  }`}
                />
              </div>
              {showError('rate') && (
                <p id="rate-error" className="mt-1.5 text-xs text-red-600">{showError('rate')}</p>
              )}
            </div>

            <div>
              <label htmlFor="tenure" className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5">
                <CalendarClock className="w-4 h-4 text-blue-600" />
                Tenure (months)
              </label>
              <input
                id="tenure"
                type="number"
                inputMode="numeric"
                min={LIMITS.tenure.min}
                max={LIMITS.tenure.max}
                value={tenure}
                onChange={(e) => handleChange('tenure', e.target.value)}
                onBlur={() => handleBlur('tenure')}
                aria-invalid={!!showError('tenure')}
                aria-describedby={showError('tenure') ? 'tenure-error' : undefined}
                placeholder="e.g. 60"
                className={`w-full rounded-xl border px-4 py-2.5 text-slate-900 placeholder-slate-400 outline-none transition-colors focus:ring-2 ${
                  showError('tenure')
                    ? 'border-red-400 focus:ring-red-200'
                    : 'border-slate-200 focus:ring-blue-200 focus:border-blue-500'
                }`}
              />
              {showError('tenure') ? (
                <p id="tenure-error" className="mt-1.5 text-xs text-red-600">{showError('tenure')}</p>
              ) : (
                tenureYears && (
                  <p className="mt-1.5 text-xs text-slate-400">
                    That's about {Math.floor(parsed.tenure / 12)} year
                    {Math.floor(parsed.tenure / 12) !== 1 ? 's' : ''}
                    {parsed.tenure % 12 !== 0 ? ` ${parsed.tenure % 12} month${parsed.tenure % 12 !== 1 ? 's' : ''}` : ''}.
                  </p>
                )
              )}
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-blue-600 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset to example values
            </button>
          </section>

          {/* Results */}
          <section className="md:col-span-2 bg-slate-900 p-6 sm:p-8 flex flex-col justify-center">
            {result === null ? (
              <div className="text-center text-slate-400 space-y-2">
                <Calculator className="w-8 h-8 mx-auto opacity-40" />
                <p className="text-sm">
                  Fix the highlighted fields to see your monthly payment.
                </p>
              </div>
            ) : (
              <div className="space-y-6 text-center md:text-left">
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-400 font-medium">
                    Monthly EMI
                  </p>
                  <p className="mt-1 text-3xl sm:text-4xl font-bold text-white tabular-nums">
                    {formatCurrency(result.emi)}
                  </p>
                </div>
                <dl className="space-y-4 pt-4 border-t border-slate-700/60">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-sm text-slate-400">Total interest</dt>
                    <dd className="text-sm font-semibold text-amber-300 tabular-nums">
                      {formatCurrency(result.totalInterest)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-sm text-slate-400">Total payment</dt>
                    <dd className="text-sm font-semibold text-white tabular-nums">
                      {formatCurrency(result.totalPayment)}
                    </dd>
                  </div>
                </dl>
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                    <span>Principal</span>
                    <span>Interest</span>
                  </div>
                  <div className="h-2.5 rounded-full overflow-hidden flex bg-slate-700">
                    <div
                      className="bg-blue-500 transition-all duration-500"
                      style={{ width: `${principalShare}%` }}
                    />
                    <div className="flex-1 bg-amber-400/90 transition-all duration-500" />
                  </div>
                  <p className="mt-2 text-xs text-slate-400">
                    Principal makes up {formatNumber(principalShare)}% of your total payment.
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400 max-w-md mx-auto">
          Calculated as: EMI = P × r × (1+r)<sup>n</sup> / ((1+r)<sup>n</sup> − 1), where r is the
          monthly interest rate and n the number of months.
        </p>
      </div>
    </div>
  );
}

export default EmiCalculator;
