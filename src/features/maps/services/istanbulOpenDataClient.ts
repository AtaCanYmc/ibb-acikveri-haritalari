import {IstanbulAPI} from "istanbul-open-data-js";

export const DEFAULT_API_TIMEOUT_MS = 15_000;

export const istanbulOpenDataClient = new IstanbulAPI({
    timeoutMs: DEFAULT_API_TIMEOUT_MS,
    retry: {
        retries: 2,
        baseDelayMs: 400,
    },
    browserTransport: "jsonp",
});
