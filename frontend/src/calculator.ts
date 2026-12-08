import type { Binary, Calculation, Unary } from './api';

type Entry =
  { kind: 'input'; text: string } | { kind: 'result'; value: number };
type PendingOperator = { a: number; operation: Binary };
export type State = {
  entry: Entry | null;
  pending: PendingOperator | null;
  expression: string;
  phase: 'ready' | 'loading' | 'error';
};
export type Action =
  | { type: 'digit'; digit: string }
  | { type: 'binary'; operation: Binary }
  | { type: 'unary'; operation: Unary }
  | { type: 'clear' | 'decimal' | 'sign' | 'backspace' | 'equals' };
type Request = {
  payload: Calculation;
  expression: string;
  nextOperator: Binary | null;
  keepPending: boolean;
};
type Transition = { state: State; request?: Request };

export const symbols: Record<Binary, string> = {
  add: '+',
  subtract: '−',
  multiply: '×',
  divide: '÷',
  power: '^',
};
export const initialState: State = {
  entry: { kind: 'input', text: '0' },
  pending: null,
  expression: '',
  phase: 'ready',
};

export function format(value: number) {
  // Keep exponential notation for magnitudes that would fill the display.
  const rounded = Number(value.toPrecision(12));
  return Number.isFinite(rounded) ? String(rounded) : value.toExponential(11);
}

export function display(entry: Entry | null) {
  if (!entry) return '0';
  return entry.kind === 'input' ? entry.text : format(entry.value);
}

function waiting(a: number, operation: Binary): State {
  return {
    entry: null,
    pending: { a, operation },
    expression: `${format(a)} ${symbols[operation]}`,
    phase: 'ready',
  };
}

function request(state: State, calculation: Request): Transition {
  return {
    state: { ...state, expression: calculation.expression, phase: 'loading' },
    request: calculation,
  };
}

export function resolve(
  state: State,
  calculation: Request,
  value: number,
): State {
  if (calculation.nextOperator) return waiting(value, calculation.nextOperator);
  return {
    entry: { kind: 'result', value },
    pending: calculation.keepPending ? state.pending : null,
    expression: calculation.expression,
    phase: 'ready',
  };
}

export function transition(state: State, action: Action): Transition {
  if (action.type === 'clear') return { state: initialState };
  if (state.phase === 'loading') return { state };
  if (state.phase === 'error') {
    if (action.type !== 'digit' && action.type !== 'decimal') return { state };
    state = initialState;
  }

  const { entry, pending } = state;
  const current =
    entry?.kind === 'result' ? entry.value : Number(entry?.text ?? '0');
  const text = entry?.kind === 'input' ? entry.text : '0';
  function edit(value: string): Transition {
    return {
      state: {
        ...state,
        entry: { kind: 'input', text: value },
        expression: pending
          ? `${format(pending.a)} ${symbols[pending.operation]}`
          : '',
      },
    };
  }

  switch (action.type) {
    case 'digit':
      if (text === '0') return edit(action.digit);
      if (text === '-0') return edit(`-${action.digit}`);
      if (text.replace(/[.-]/g, '').length >= 15) return { state };
      return edit(text + action.digit);
    case 'decimal':
      return text.includes('.') ? { state } : edit(text + '.');
    case 'sign': {
      if (entry?.kind === 'result') {
        return {
          state: { ...state, entry: { kind: 'result', value: -entry.value } },
        };
      }
      return edit(text.startsWith('-') ? text.slice(1) : '-' + text);
    }
    case 'backspace': {
      if (entry?.kind !== 'input') return { state };
      const trimmed = text.slice(0, -1);
      return edit(trimmed === '-' || trimmed === '' ? '0' : trimmed);
    }
    case 'unary':
      if (!entry) return { state };
      return request(state, {
        payload: { operation: action.operation, a: current },
        expression:
          action.operation === 'sqrt'
            ? `√(${display(entry)})`
            : `${display(entry)}%`,
        nextOperator: null,
        keepPending: Boolean(pending),
      });
    case 'binary':
      if (!pending || !entry)
        return { state: waiting(pending?.a ?? current, action.operation) };
      break;
    case 'equals':
      if (!pending || !entry) return { state };
      break;
  }

  return request(state, {
    payload: { ...pending, b: current },
    expression: `${format(pending.a)} ${symbols[pending.operation]} ${display(entry)}`,
    nextOperator: action.type === 'binary' ? action.operation : null,
    keepPending: false,
  });
}
