/**
 * Safely parse JSON response with proper error handling
 */
export async function safeJsonParse<T = any>(response: Response): Promise<T> {
  // Check if response is OK
  if (!response.ok) {
    const text = await response.text().catch(() => 'Unknown error');
    throw new Error(`HTTP ${response.status}: ${text.substring(0, 100)}`);
  }

  // Check content type
  const contentType = response.headers.get('content-type');
  if (!contentType || !contentType.includes('application/json')) {
    const text = await response.text().catch(() => '');
    throw new Error(`Expected JSON but got ${contentType || 'unknown type'}. Response: ${text.substring(0, 100)}`);
  }

  // Try to parse JSON
  try {
    const text = await response.text();
    if (!text || text.trim().length === 0) {
      throw new Error('Empty response body');
    }
    return JSON.parse(text) as T;
  } catch (error) {
    if (error instanceof SyntaxError) {
      const text = await response.text().catch(() => '');
      throw new Error(`Invalid JSON response: ${error.message}. Response preview: ${text.substring(0, 200)}`);
    }
    throw error;
  }
}

/**
 * Safe fetch with JSON parsing
 */
export async function safeFetch<T = any>(
  url: string,
  options?: RequestInit
): Promise<{ data: T; ok: boolean; status: number }> {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    const data = await safeJsonParse<T>(response);
    
    return {
      data,
      ok: response.ok,
      status: response.status,
    };
  } catch (error) {
    console.error(`Fetch error for ${url}:`, error);
    throw error;
  }
}

