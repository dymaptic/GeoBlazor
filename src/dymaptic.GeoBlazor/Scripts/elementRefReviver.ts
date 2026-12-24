/**
 * Revives ElementRef arguments that arrive over interop as a capture-id stub.
 *
 * The reviver has to be registered by the module every application loads, which is the Core module.
 * While this lived in the Pro module it worked only in Pro builds, so a Core-only application received
 * a raw {__internalId} object where its method expected an Element.
 *
 * Keep the key in sync with ElementReferenceConverter.cs.
 */
const elementRefKey = '__internalId';

export interface ReviverHost {
    attachReviver(reviver: (key: string, value: any) => any): void;
}

/**
 * Returns the capture id carried by an unrevived ElementRef stub, or null when the value is not one.
 */
export function elementRefCaptureId(value: any): string | null {
    if (value && typeof value === 'object'
        && Object.prototype.hasOwnProperty.call(value, elementRefKey)
        && typeof value[elementRefKey] === 'string') {
        return value[elementRefKey];
    }

    return null;
}

export function registerElementRefReviver(host: ReviverHost,
    lookupElement: (captureId: string) => any): void {
    host.attachReviver((_key: string, value: any) => {
        const captureId = elementRefCaptureId(value);

        return captureId === null ? value : lookupElement(captureId);
    });
}
