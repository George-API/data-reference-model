import { ZodError } from 'zod';

/** An error whose message is safe and useful to show the user. */
export class AppError extends Error {
  constructor(
    public status: 400 | 404 | 405 | 409,
    message: string,
    public fields?: Record<string, string>,
  ) {
    super(message);
  }
}

export const notFound = (what: string) => new AppError(404, `${what} not found`);

function fromZod(err: ZodError): AppError {
  const fields: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = issue.path.join('.') || '_';
    fields[key] ??= issue.message;
  }
  const first = err.issues[0]?.message ?? 'Invalid input';
  return new AppError(400, first, fields);
}

/** Parse with a zod schema, converting failures to a 400 AppError. */
export function parse<T>(schema: { safeParse(v: unknown): { success: true; data: T } | { success: false; error: ZodError } }, value: unknown): T {
  const r = schema.safeParse(value);
  if (!r.success) throw fromZod(r.error);
  return r.data;
}
