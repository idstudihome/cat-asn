import React, { useLayoutEffect, useRef } from 'react';
import { formatRupiahDot, parseRupiahInput } from '../../engine/localCatStorage';

export interface AdminCurrencyInputProps {
  value: number;
  onChange: (nextValue: number) => void;
  ariaLabel: string;
  testId?: string;
  disabled?: boolean;
  required?: boolean;
  placeholder?: string;
  hint?: string;
  error?: string;
}

function formatDigitsWithDots(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return '';
  return Math.round(amount).toLocaleString('id-ID');
}

export const AdminCurrencyInput: React.FC<AdminCurrencyInputProps> = ({
  value,
  onChange,
  ariaLabel,
  testId,
  disabled = false,
  required = false,
  placeholder = '49.000',
  hint,
  error
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const pendingDigitIndexRef = useRef<number | null>(null);

  const formatted = formatDigitsWithDots(value);

  useLayoutEffect(() => {
    const el = inputRef.current;
    const targetDigits = pendingDigitIndexRef.current;
    if (!el || targetDigits === null) return;
    pendingDigitIndexRef.current = null;
    if (document.activeElement !== el) return;

    let digitsSeen = 0;
    let caretPos = 0;
    const text = el.value;
    while (caretPos < text.length && digitsSeen < targetDigits) {
      if (/[0-9]/.test(text[caretPos])) {
        digitsSeen += 1;
      }
      caretPos += 1;
    }
    try {
      el.setSelectionRange(caretPos, caretPos);
    } catch {
      // Ignore selection range errors on unsupported input environments
    }
  }, [formatted]);

  const applyRawChange = (raw: string, selectionStart: number | null) => {
    if (selectionStart !== null) {
      const digitsBeforeCaret = raw.slice(0, selectionStart).replace(/[^0-9]/g, '').length;
      pendingDigitIndexRef.current = digitsBeforeCaret;
    }
    const nextNum = parseRupiahInput(raw);
    onChange(nextNum);
  };

  return (
    <div className={`adm-currency-wrap${disabled ? ' is-disabled' : ''}${error ? ' has-error' : ''}`}>
      <div className="adm-currency-field">
        <span className="adm-currency-prefix" aria-hidden="true">
          Rp.
        </span>
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          required={required && !disabled}
          disabled={disabled}
          aria-label={ariaLabel}
          data-testid={testId}
          placeholder={placeholder}
          value={formatted}
          className="adm-currency-input tabular-nums"
          onChange={e => applyRawChange(e.target.value, e.target.selectionStart)}
          onPaste={e => {
            e.preventDefault();
            const pasted = e.clipboardData?.getData('text') || '';
            const num = parseRupiahInput(pasted);
            pendingDigitIndexRef.current = num > 0 ? String(num).length : 0;
            onChange(num);
          }}
        />
      </div>
      {error ? (
        <small className="adm2-field-error" role="alert">
          {error}
        </small>
      ) : (
        <small className="adm2-field-hint tabular-nums">
          {hint || (value > 0 ? `Terbaca: ${formatRupiahDot(value)}` : 'Ketik angka tanpa titik, otomatis terformat.')}
        </small>
      )}
    </div>
  );
};

export default AdminCurrencyInput;
