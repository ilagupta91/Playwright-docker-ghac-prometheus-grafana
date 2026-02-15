export type FailureType =
  | 'INFRA'
  | 'TIMING'
  | 'NETWORK'
  | 'PRODUCT'
  | 'UNKNOWN';

export function classifyFailure(errorMessage: string): FailureType {

  if (errorMessage.includes('Timeout')) {
    return 'TIMING';
  }

  if (errorMessage.includes('net::ERR') ||
      errorMessage.includes('ECONNREFUSED')) {
    return 'NETWORK';
  }

  if (errorMessage.includes('Target closed') ||
      errorMessage.includes('browser has been closed')) {
    return 'INFRA';
  }

  if (errorMessage.includes('locator')) {
    return 'PRODUCT';
  }

  return 'UNKNOWN';
}
