import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from './App';

function setup() {
  const fetch = vi.fn<typeof globalThis.fetch>();
  vi.stubGlobal('fetch', fetch);
  const user = userEvent.setup();
  const view = render(<App />);
  const press = async (...names: string[]) => {
    for (const name of names)
      await user.click(screen.getByRole('button', { name }));
  };
  const payload = (index = 0) =>
    JSON.parse(String(fetch.mock.calls[index][1]?.body)) as unknown;
  const result = (text: string) =>
    waitFor(() =>
      expect(screen.getByLabelText('Display').textContent).toBe(text),
    );
  return { ...view, fetch, user, press, payload, result };
}

describe('calculator keypad', () => {
  it('starts at zero and edits decimal, sign and backspace safely', async () => {
    const { press, fetch, result } = setup();
    await result('0');
    await press('Decimal point', 'Decimal point', '5', 'Toggle sign');
    await result('-0.5');
    await press('Backspace', 'Backspace', 'Backspace', 'Backspace');
    await result('0');
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each([
    ['Add', 'add', 8],
    ['Subtract', 'subtract', -2],
    ['Multiply', 'multiply', 15],
    ['Divide', 'divide', 0.6],
    ['xʸ (Power)', 'power', 243],
  ])(
    'calls the backend for %s and starts fresh on a new digit',
    async (name, operation, value) => {
      const { press, fetch, payload, result } = setup();
      fetch.mockResolvedValueOnce(Response.json({ result: value }));
      await press('3', name, '5', 'Equals', 'Equals', 'Backspace');
      expect(payload()).toEqual({ operation, a: 3, b: 5 });
      expect(fetch).toHaveBeenCalledTimes(1);
      await result(String(value));
      await press('7');
      await result('7');
    },
  );

  it('replaces an operator and ignores equals or unary until the second entry', async () => {
    const { press, fetch, payload, result } = setup();
    await press('Equals', '2', 'Add', 'Multiply', 'Equals', 'Square root');
    expect(fetch).not.toHaveBeenCalled();
    fetch.mockResolvedValueOnce(Response.json({ result: 6 }));
    await press('3', 'Equals');
    expect(payload()).toEqual({ operation: 'multiply', a: 2, b: 3 });
    await result('6');
  });

  it('chains with the full result even when the display rounds it', async () => {
    const { press, fetch, result, payload } = setup();
    fetch
      .mockResolvedValueOnce(Response.json({ result: 0.30000000000000004 }))
      .mockResolvedValueOnce(Response.json({ result: 0.6000000000000001 }));
    await press('Decimal point', '1', 'Add', 'Decimal point', '2', 'Multiply');
    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
    expect(payload()).toEqual({ operation: 'add', a: 0.1, b: 0.2 });
    await press('2', 'Equals');
    expect(payload(1)).toEqual({
      operation: 'multiply',
      a: 0.30000000000000004,
      b: 2,
    });
    await result('0.6');
  });

  it('sends unary requests without b and preserves a pending binary operator', async () => {
    const { press, fetch, payload, result } = setup();
    fetch
      .mockResolvedValueOnce(Response.json({ result: 4 }))
      .mockResolvedValueOnce(Response.json({ result: 0.25 }))
      .mockResolvedValueOnce(Response.json({ result: 4.25 }));
    await press('1', '6', 'Square root');
    expect(payload()).toEqual({ operation: 'sqrt', a: 16 });
    await result('4');
    await press('Add', '2', '5', 'Percentage');
    expect(payload(1)).toEqual({ operation: 'percentage', a: 25 });
    await result('0.25');
    await press('Equals');
    expect(payload(2)).toEqual({ operation: 'add', a: 4, b: 0.25 });
    await result('4.25');
  });

  it('uses keyboard shortcuts and lets Enter activate a focused button once', async () => {
    const { user, press, fetch, payload, result } = setup();
    fetch.mockResolvedValueOnce(Response.json({ result: 5 }));
    await user.keyboard('2+3{Enter}');
    await result('5');
    expect(payload()).toEqual({ operation: 'add', a: 2, b: 3 });
    await user.keyboard('{Escape}');
    await press('2');
    await user.keyboard('{Enter}');
    await result('22');
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it.each([
    [
      'DIVISION_BY_ZERO',
      'Cannot divide by zero.',
      ['8', 'Divide', '0', 'Equals'],
    ],
    [
      'DOMAIN_ERROR',
      'Cannot take the square root of a negative number.',
      ['1', 'Toggle sign', 'Square root'],
    ],
  ])('announces %s and recovers on new input', async (code, message, keys) => {
    const { press, fetch, result } = setup();
    fetch.mockResolvedValueOnce(
      Response.json({ error: { code, message } }, { status: 400 }),
    );
    await press(...keys);
    await waitFor(() =>
      expect(screen.getByRole('alert')).toHaveTextContent(message),
    );
    await press('3');
    expect(screen.getByRole('alert')).toBeEmptyDOMElement();
    await result('3');
  });

  it('announces pending, blocks duplicates and ignores a response after clear', async () => {
    const { press, fetch, result } = setup();
    let reply!: (value: Response) => void;
    fetch
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            reply = resolve;
          }),
      )
      .mockResolvedValueOnce(Response.json({ result: 8 }));
    await press('2', 'Add', '3', 'Equals');
    expect(screen.getByRole('status')).toHaveTextContent('Calculating');
    expect(screen.getByRole('button', { name: 'Equals' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    await press('Equals', '4');
    expect(fetch).toHaveBeenCalledTimes(1);
    await press('AC (Clear)');
    expect(fetch.mock.calls[0][1]?.signal?.aborted).toBe(true);
    await press('4', 'Multiply', '2', 'Equals');
    await result('8');
    await act(async () => reply(Response.json({ result: 5 })));
    await result('8');
  });

  it('cancels an outstanding calculation when unmounted', async () => {
    const { press, fetch, unmount } = setup();
    fetch.mockImplementationOnce(() => new Promise(() => {}));
    await press('4', 'Square root');
    unmount();
    expect(fetch.mock.calls[0][1]?.signal?.aborted).toBe(true);
  });
});
