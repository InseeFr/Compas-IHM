declare global {
    interface Window {
        runtimeConfig?: Record<string, string>;
    }
}

export const getConfig = (key: string): string => globalThis.window?.runtimeConfig?.[key] || "";
