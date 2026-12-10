/**
 * Normalise a Laravel collection response. Endpoints in this API are
 * inconsistent: some return a bare array, others wrap it in `{ data: [...] }`.
 */
export function asList<T>(payload: unknown): T[] {
    if (Array.isArray(payload)) return payload as T[];
    if (payload && typeof payload === "object") {
        const nested = (payload as { data?: unknown }).data;
        if (Array.isArray(nested)) return nested as T[];
    }
    return [];
}
