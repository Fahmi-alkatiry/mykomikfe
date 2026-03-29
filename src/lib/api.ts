const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export async function fetchFromAPI(endpoint: string, options: RequestInit = {}) {
  const defaultOptions: RequestInit = {
    // Dengan Next.js App Router, SSR secara default caching didukung via konfigurasi cache/revalidate
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, defaultOptions);
    if (!res.ok) {
      console.warn(`[API WARN] Failed to fetch ${endpoint} - Status: ${res.status}`);
      return null;
    }
    const data = await res.json();
    return data; // Struktur JSON dari backend biasanya memiliki properti 'data'
  } catch (error) {
    console.error(`[API ERROR] ${endpoint} fetching failed:`, error);
    return null;
  }
}
