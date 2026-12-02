type Result<Data> = [data: Data, error: null] | [data: null, error: Error];

export async function tryCatch<Data>(
  fn: () => Data | PromiseLike<Data>,
): Promise<Result<Data>> {
  try {
    const data = await fn();
    return [data, null];
  } catch (error) {
    return [null, error as Error];
  }
}
