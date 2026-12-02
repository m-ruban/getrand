declare module '*.png' {
    const value: never;
    export = value;
}
declare module '*.less' {
    const resource: { [key: string]: string };
    export = resource;
}

interface Window {
    umami?: {
        track: (event: string, data: Record<string, string>) => Promise<void>;
    };
}
