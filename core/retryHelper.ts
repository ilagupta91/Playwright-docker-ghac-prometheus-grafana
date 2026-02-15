export async function retryAction<T>(
  action: () => Promise<T>,
  retries: number = 3
): Promise<T> {
  let lastError: any;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const result = await action();
      return result;
    } catch (err) {
      lastError = err;
      console.log(`Retry attempt ${attempt} failed`);
    }
  }

  throw lastError;
}
