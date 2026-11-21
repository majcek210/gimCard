type RateLimitItem = {
    count: number,
    resetAt: number
}

const requests = new Map<string, RateLimitItem>();

export const WINDOW_MS = 60_000;
export const MAX_REQUEST = 30;


export default function rateLimit(ip: string) {
    const now = Date.now();

    let item = requests.get(ip)
    if (!item || now>=item.resetAt) {
        item = {
            count: 0,
            resetAt: now + WINDOW_MS
        }

        requests.set(ip, item)

    }

    item.count++

    return {
        allowed: item.count <= MAX_REQUEST,
        remaining: Math.max(0, MAX_REQUEST - item.count),
        resetAt: item.resetAt
    }
}
