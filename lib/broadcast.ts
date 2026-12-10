import Echo from "laravel-echo";
import Pusher from "pusher-js";

declare global {
    interface Window {
        Pusher: typeof Pusher;
    }
}

let echoInstance: Echo<"pusher"> | null = null;

/**
 * Lazily create the browser-only Echo client.
 *
 * Returns `null` during server rendering — callers must guard before using it.
 */
export function getEcho(): Echo<"pusher"> | null {
    if (typeof window === "undefined") return null;
    if (echoInstance) return echoInstance;

    window.Pusher = Pusher;

    echoInstance = new Echo<"pusher">({
        broadcaster: "pusher",
        key: process.env.NEXT_PUBLIC_PUSHER_APP_KEY,
        cluster: process.env.NEXT_PUBLIC_PUSHER_APP_CLUSTER,
        forceTLS: true,
    });

    return echoInstance;
}
