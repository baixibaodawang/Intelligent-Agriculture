export function shouldUseMockFallback(error) {
  return !error?.isBusinessError
}

