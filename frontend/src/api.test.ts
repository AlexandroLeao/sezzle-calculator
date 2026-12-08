import { describe, expect, it, vi } from 'vitest';
import { calculate } from './api';
import type { Calculation } from './api';

const signal = () => new AbortController().signal;

describe('calculator transport', () => {
  const payloads: Calculation[] = [
    { operation: 'add', a: 0.1, b: 0.2 },
    { operation: 'subtract', a: 2, b: 5 },
    { operation: 'multiply', a: 0, b: 3 },
    { operation: 'divide', a: 8, b: 2 },
    { operation: 'power', a: 2, b: 3 },
    { operation: 'sqrt', a: 16 },
    { operation: 'percentage', a: 25 },
  ];

  it.each(payloads)(
    'serializes $operation and accepts zero',
    async (payload) => {
      const fetch = vi.fn().mockResolvedValue(Response.json({ result: 0 }));
      vi.stubGlobal('fetch', fetch);
      await expect(calculate(payload, signal())).resolves.toBe(0);
      expect(fetch).toHaveBeenCalledWith('/api/v1/calculate', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: expect.any(AbortSignal),
      });
    },
  );

  it('rejects nonfinite operands before fetch', async () => {
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    await expect(
      calculate({ operation: 'sqrt', a: Infinity }, signal()),
    ).rejects.toThrow('valid numbers');
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each(['<html>', '{"result":"0"}', '{"result":1e999}', 'null'])(
    'rejects malformed successful response %s',
    async (body) => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(body)));
      await expect(calculate(payloads[0], signal())).rejects.toThrow(
        'invalid result',
      );
    },
  );

  it('uses safe language for unrecognized or non-JSON HTTP errors', async () => {
    const fetch = vi
      .fn()
      .mockResolvedValueOnce(
        Response.json(
          { error: { code: 'INTERNAL', message: 'private details' } },
          { status: 500 },
        ),
      )
      .mockResolvedValueOnce(
        new Response('<html>private details</html>', { status: 502 }),
      );
    vi.stubGlobal('fetch', fetch);
    await expect(calculate(payloads[0], signal())).rejects.toThrow(
      'could not complete',
    );
    await expect(calculate(payloads[0], signal())).rejects.toThrow(
      'could not complete',
    );
  });

  it('reports network faults without exposing the underlying error', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new Error('private details')),
    );
    await expect(calculate(payloads[0], signal())).rejects.toThrow(
      'Could not reach',
    );
  });

  function mockAbortableFetch() {
    vi.stubGlobal(
      'fetch',
      vi.fn(
        (_url, options: RequestInit) =>
          new Promise((_resolve, reject) => {
            options.signal?.addEventListener(
              'abort',
              () => reject(options.signal?.reason),
              { once: true },
            );
          }),
      ),
    );
  }

  it('keeps an explicit cancellation distinguishable from a failure', async () => {
    mockAbortableFetch();
    const controller = new AbortController();
    const pending = calculate(payloads[0], controller.signal);
    controller.abort();
    await expect(pending).rejects.toMatchObject({ name: 'AbortError' });
  });

  it('uses a ten-second timeout and reports it to the user', async () => {
    mockAbortableFetch();
    const controller = new AbortController();
    const timeout = vi
      .spyOn(AbortSignal, 'timeout')
      .mockReturnValue(controller.signal);
    try {
      const pending = calculate(payloads[0], signal());
      expect(timeout).toHaveBeenCalledWith(10_000);
      controller.abort();
      await expect(pending).rejects.toThrow('timed out');
    } finally {
      timeout.mockRestore();
    }
  });
});
