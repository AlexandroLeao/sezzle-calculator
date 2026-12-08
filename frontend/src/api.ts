export type Binary = 'add' | 'subtract' | 'multiply' | 'divide' | 'power';
export type Unary = 'sqrt' | 'percentage';
export type Calculation =
  | { operation: Binary; a: number; b: number }
  | { operation: Unary; a: number; b?: never };

export const timeoutMs = 10_000;

const errorMessages: Record<string, string> = {
  DIVISION_BY_ZERO: 'Cannot divide by zero.',
  INVALID_OPERANDS: 'Enter valid numbers for this operation.',
  UNKNOWN_OPERATION: 'This operation is unavailable.',
  DOMAIN_ERROR: 'The result is outside the supported range.',
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function calculate(
  payload: Calculation,
  signal: AbortSignal,
): Promise<number> {
  if (
    !Number.isFinite(payload.a) ||
    ('b' in payload && !Number.isFinite(payload.b))
  ) {
    throw new Error(errorMessages.INVALID_OPERANDS);
  }

  const timeout = AbortSignal.timeout(timeoutMs);
  const requestSignal = AbortSignal.any([signal, timeout]);
  let response: Response;
  let body: unknown;

  try {
    response = await fetch('/api/v1/calculate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: requestSignal,
    });
    body = await response.json().catch(() => undefined);
    requestSignal.throwIfAborted();
  } catch {
    signal.throwIfAborted();
    if (timeout.aborted)
      throw new Error('The calculator service timed out. Try again.');
    throw new Error('Could not reach the calculator service. Try again.');
  }

  if (!response.ok) {
    if (
      isRecord(body) &&
      isRecord(body.error) &&
      typeof body.error.code === 'string' &&
      typeof body.error.message === 'string'
    ) {
      const { code } = body.error;
      if (
        code === 'DOMAIN_ERROR' &&
        payload.operation === 'sqrt' &&
        payload.a < 0
      ) {
        throw new Error('Cannot take the square root of a negative number.');
      }
      if (Object.hasOwn(errorMessages, code))
        throw new Error(errorMessages[code]);
    }
    throw new Error('The calculator service could not complete the request.');
  }
  if (
    !isRecord(body) ||
    typeof body.result !== 'number' ||
    !Number.isFinite(body.result)
  ) {
    throw new Error('The calculator service returned an invalid result.');
  }
  return body.result;
}
