import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { calculate } from './api';
import { display, initialState, resolve, transition } from './calculator';
import type { Action, State } from './calculator';
import styles from './App.module.css';

type Key = {
  label: string;
  action: Action;
  name?: string;
  tone?: 'utility' | 'operator' | 'equals' | 'clear';
  shortcut?: string;
};

const digit = (value: string): Key => ({
  label: value,
  action: { type: 'digit', digit: value },
  shortcut: value,
});

const keys: Key[] = [
  {
    label: 'AC',
    name: 'AC (Clear)',
    action: { type: 'clear' },
    tone: 'clear',
    shortcut: 'Escape',
  },
  {
    label: '⌫',
    name: 'Backspace',
    action: { type: 'backspace' },
    tone: 'utility',
    shortcut: 'Backspace',
  },
  {
    label: '√',
    name: 'Square root',
    action: { type: 'unary', operation: 'sqrt' },
    tone: 'utility',
  },
  {
    label: '%',
    name: 'Percentage',
    action: { type: 'unary', operation: 'percentage' },
    tone: 'utility',
    shortcut: '%',
  },
  digit('7'),
  digit('8'),
  digit('9'),
  {
    label: '÷',
    name: 'Divide',
    action: { type: 'binary', operation: 'divide' },
    tone: 'operator',
    shortcut: '/',
  },
  digit('4'),
  digit('5'),
  digit('6'),
  {
    label: '×',
    name: 'Multiply',
    action: { type: 'binary', operation: 'multiply' },
    tone: 'operator',
    shortcut: '*',
  },
  digit('1'),
  digit('2'),
  digit('3'),
  {
    label: '−',
    name: 'Subtract',
    action: { type: 'binary', operation: 'subtract' },
    tone: 'operator',
    shortcut: '-',
  },
  {
    label: '±',
    name: 'Toggle sign',
    action: { type: 'sign' },
    tone: 'utility',
  },
  digit('0'),
  {
    label: '.',
    name: 'Decimal point',
    action: { type: 'decimal' },
    shortcut: '.',
  },
  {
    label: '+',
    name: 'Add',
    action: { type: 'binary', operation: 'add' },
    tone: 'operator',
    shortcut: '+',
  },
  {
    label: 'xʸ',
    name: 'xʸ (Power)',
    action: { type: 'binary', operation: 'power' },
    tone: 'operator',
    shortcut: '^',
  },
  {
    label: '=',
    name: 'Equals',
    action: { type: 'equals' },
    tone: 'equals',
    shortcut: '=',
  },
];

const shortcuts = new Map(
  keys.flatMap((key) =>
    key.shortcut ? [[key.shortcut, key.action] as const] : [],
  ),
);

export default function App() {
  const [state, setState] = useState(initialState);
  const [error, setError] = useState('');
  const current = useRef(state);
  const activeRequest = useRef<AbortController | null>(null);

  const stage = useRef<HTMLElement>(null);

  function update(next: State) {
    current.current = next;
    setState(next);
  }

  function act(action: Action) {
    if (action.type === 'clear') {
      activeRequest.current?.abort();
      activeRequest.current = null;
    }
    const { state: next, request } = transition(current.current, action);
    update(next);
    if (next.phase !== 'error') setError('');
    if (!request) return;

    const controller = new AbortController();
    activeRequest.current = controller;
    // The controller identity also guards against a late response from a reset.
    void calculate(request.payload, controller.signal).then(
      (value) => {
        if (activeRequest.current !== controller) return;
        activeRequest.current = null;
        update(resolve(next, request, value));
      },
      (failure: unknown) => {
        if (activeRequest.current !== controller) return;
        activeRequest.current = null;
        setError(
          failure instanceof Error
            ? failure.message
            : 'Could not calculate. Try again.',
        );
        update({ ...next, phase: 'error' });
      },
    );
  }

  const handleKey = useEffectEvent((event: KeyboardEvent) => {
    const target = event.target;
    if (
      event.defaultPrevented ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.isComposing ||
      !(target instanceof HTMLElement) ||
      (target !== document.body && !stage.current?.contains(target)) ||
      target.closest('a,input,select,textarea,[contenteditable]')
    )
      return;
    if (event.key === 'Enter' && target.closest('button')) return;
    const action = shortcuts.get(event.key === 'Enter' ? '=' : event.key);
    if (!action) return;
    event.preventDefault();
    act(action);
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => handleKey(event);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      activeRequest.current?.abort();
      activeRequest.current = null;
    };
  }, []);

  const loading = state.phase === 'loading';
  const value = display(state.entry);
  const status = loading ? 'Calculating…' : error ? '' : value;

  return (
    <main ref={stage} className={styles.stage}>
      <section className={styles.device} aria-labelledby="calculator-title">
        <header className={styles.header}>
          <h1 id="calculator-title">Calculator</h1>
          <div className={styles.grille} aria-hidden="true" />
        </header>
        <div className={styles.bezel}>
          <div className={styles.lcd} data-error={Boolean(error)}>
            <div className={styles.expression} title={state.expression}>
              {state.expression}
            </div>
            {error ? (
              <div className={styles.error}>Error</div>
            ) : (
              <div
                className={styles.value}
                data-long={value.length > 10}
                role="group"
                aria-label="Display"
              >
                {value}
              </div>
            )}
            <div className={styles.message}>
              {loading ? 'Calculating…' : error}
            </div>
          </div>
        </div>
        <div role="status" className={styles.srOnly}>
          {status}
        </div>
        <div role="alert" className={styles.srOnly}>
          {error}
        </div>
        <div className={styles.keypad} role="group" aria-label="Keypad">
          {keys.map((key) => (
            <button
              key={key.label}
              type="button"
              className={styles.key}
              data-tone={key.tone}
              aria-label={key.name}
              aria-keyshortcuts={key.shortcut === '+' ? 'Plus' : key.shortcut}
              aria-disabled={
                loading && key.action.type !== 'clear' ? true : undefined
              }
              onClick={() => act(key.action)}
            >
              {key.label}
            </button>
          ))}
        </div>
      </section>
      <p className={styles.hint}>
        Keyboard <kbd>0–9</kbd> <kbd>Enter</kbd> <kbd>Esc</kbd>
      </p>
    </main>
  );
}
