// Shapes a JavaScript method return for .NET. Kept free of ArcGIS imports so the size decision can be unit tested.

// The answer .NET reads in a single interop call: the serialized text when it fits under the threshold, or a stream
// reference over the encoded bytes when it does not. Exactly one of the two is set.
export interface SerializedReturn {
    json?: string;
    stream?: unknown;
}

// The text a return crosses as. The sentinels let .NET tell a null or an empty string apart from text that happens
// to be empty once the stream or string arrives.
export function toReturnText(json: string | null | undefined, replaceEmptyStrings: boolean): string {
    if (json === null || json === undefined) {
        return 'null';
    }

    if (replaceEmptyStrings && json === '') {
        return 'empty-string';
    }

    return json;
}

// The most UTF-8 bytes one UTF-16 code unit can take once Blazor writes the text as a JSON string value: a control
// character escapes to the six ASCII bytes of `\u001f`. Anything else takes at most three.
const maxWireBytesPerCodeUnit = 6;

// The two quotes around the JSON string value.
const quoteBytes = 2;

// The UTF-8 size of the text as Blazor sends it, inside a JSON string value with its escapes. In Blazor Server that
// is what counts against SignalR's MaximumReceiveMessageSize, so the size check has to measure it, not the raw text.
// It equals `new TextEncoder().encode(JSON.stringify(text)).length`, counted in one pass with no allocation, and it
// stops as soon as the count passes `limit`: the scan then costs at most `limit` code units whatever the text size,
// and the value returned is only known to be over `limit`.
export function measureWireBytes(text: string, limit: number = Number.POSITIVE_INFINITY): number {
    let bytes = quoteBytes;
    for (let i = 0; i < text.length && bytes <= limit; i++) {
        const code = text.charCodeAt(i);
        if (code === 0x22 || code === 0x5c) {
            // `\"` and `\\`
            bytes += 2;
        } else if (code < 0x20) {
            // \b \t \n \f \r take a short escape; every other control character is `\u00XX`
            bytes += (code === 0x08 || code === 0x09 || code === 0x0a || code === 0x0c || code === 0x0d) ? 2 : 6;
        } else if (code < 0x80) {
            bytes += 1;
        } else if (code < 0x800) {
            bytes += 2;
        } else if (code >= 0xd800 && code <= 0xdbff) {
            const next = i + 1 < text.length ? text.charCodeAt(i + 1) : 0;
            if (next >= 0xdc00 && next <= 0xdfff) {
                // a surrogate pair is one four-byte code point
                bytes += 4;
                i++;
            } else {
                // JSON.stringify escapes a lone surrogate as `\uXXXX`
                bytes += 6;
            }
        } else if (code >= 0xdc00 && code <= 0xdfff) {
            bytes += 6;
        } else {
            bytes += 3;
        }
    }

    return bytes;
}

// The answer .NET reads for a protobuf method return: the payload as base64 text when it fits under the
// threshold, or a stream reference over the bytes when it does not. Exactly one of the two is set. Base64 is what
// carries the bytes: a Uint8Array nested inside an object does not survive Blazor's argument serialization, while
// base64 text does, and .NET decodes it back to the exact bytes.
export interface SerializedBinaryReturn {
    bytes?: string;
    stream?: unknown;
}

// The most base64 characters the given number of bytes encodes to: four characters per three bytes, rounded up.
export function base64Length(byteLength: number): number {
    return 4 * Math.ceil(byteLength / 3);
}

// Base64-encodes bytes without spreading them into a call: String.fromCharCode(...bytes) overflows the argument
// limit somewhere around a hundred thousand bytes, which is inside the WebAssembly threshold.
export function bytesToBase64(bytes: Uint8Array): string {
    const chunkSize = 0x8000;
    let binary = '';
    for (let offset = 0; offset < bytes.length; offset += chunkSize) {
        binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
    }
    return btoa(binary);
}

// Decides between base64 text and a stream for one protobuf return. The comparison is on the encoded length, not
// the raw length, because the text is what crosses: base64 inflates a payload by a third, and in Blazor Server the
// encoded form is what has to stay under SignalR's message size limit. .NET passes the smaller of its mode's text
// threshold and the call's maximum payload size.
export function buildSerializedBinaryReturn(bytes: Uint8Array, textThreshold: number,
    createStreamReference: (bytes: Uint8Array) => unknown): SerializedBinaryReturn {
    const fits = textThreshold > 0 && base64Length(bytes.length) <= textThreshold;

    return fits ? {bytes: bytesToBase64(bytes)} : {stream: createStreamReference(bytes)};
}

// Decides between the string and the stream for one return. `textThreshold` is a byte count of the escaped text
// (see measureWireBytes). .NET passes the smaller of its mode's text threshold and the call's maximum payload size,
// so a payload over the size limit always takes the stream, whose reader enforces that limit before it allocates.
export function buildSerializedReturn(result: unknown, json: string | null | undefined, textThreshold: number,
    createStreamReference: (bytes: Uint8Array) => unknown): SerializedReturn {
    if (result instanceof ArrayBuffer) {
        return {stream: createStreamReference(new Uint8Array(result))};
    }

    if (result instanceof Uint8Array) {
        return {stream: createStreamReference(result)};
    }

    return shapeEventArgument(json, textThreshold, createStreamReference);
}

// Whether one serialized text fits, in the bytes Blazor puts on the wire, under the threshold. Every code unit takes
// at least one byte, so text over the threshold by length alone fails without a scan, and text that fits even if every
// code unit took the most bytes passes without one. Only text between those two bounds is scanned, and the scan stops
// once it passes the threshold.
function fitsUnderThreshold(text: string, textThreshold: number): boolean {
    return textThreshold > 0
        && text.length + quoteBytes <= textThreshold
        && (text.length * maxWireBytesPerCodeUnit + quoteBytes <= textThreshold
            || measureWireBytes(text, textThreshold) <= textThreshold);
}

// The threshold an event argument compares against. .NET pushes it once per map build: the hosting mode's value in
// Blazor Server, and zero everywhere else, where zero streams every event and so keeps the transport a WebAssembly
// or Hybrid app already had.
let eventTextThreshold = 0;

// Sets the event-argument threshold, in bytes as sent. Called once per map build by the .NET side.
export function setEventTextThreshold(textThreshold: number): void {
    eventTextThreshold = Math.max(0, Math.trunc(textThreshold));
}

// Shapes one event payload for the handler call: the serialized text when it fits under the threshold, or a stream
// reference over it. The trailing parameters exist for the tests and for a caller that knows its own threshold; the
// generated event wiring calls this with the text alone.
export function buildSerializedEventArgument(json: string | null | undefined,
    textThreshold: number = eventTextThreshold,
    createStreamReference: (bytes: Uint8Array) => unknown
        = (bytes: Uint8Array): unknown => DotNet.createJSStreamReference(bytes)): SerializedReturn {
    return shapeEventArgument(json, textThreshold, createStreamReference);
}

// The shared body of the return and event shapes, after any binary result has been ruled out.
function shapeEventArgument(json: string | null | undefined, textThreshold: number,
    createStreamReference: (bytes: Uint8Array) => unknown): SerializedReturn {
    const text = toReturnText(json, true);

    // the stream branch encodes the text exactly once
    return fitsUnderThreshold(text, textThreshold)
        ? {json: text}
        : {stream: createStreamReference(new TextEncoder().encode(text))};
}

// The text a generated function-property callback sends: the arguments of one invocation as JSON that .NET reads
// with `JsonSerializer`. It follows generateSerializableJson in dropping `jsComponentReference` (a JavaScript handle
// the text path cannot read: .NET fails with "Deserialization of interface or abstract types is not supported"),
// in writing a Set as an array, and in skipping a circular reference. It differs in two ways the callbacks depend
// on: a key that starts with an underscore is kept (an attribute named `_hidden` is data), and a top-level string
// keeps its quotes.
export function serializeCallbackJson(value: unknown): string {
    const ancestors: unknown[] = [];
    const json = JSON.stringify(value ?? null, function (this: unknown, key: string, member: unknown): unknown {
        if (key === 'jsComponentReference') {
            return undefined;
        }

        if (member instanceof Set) {
            return Array.from(member);
        }

        if (typeof member === 'object' && member !== null) {
            // `this` is the object that holds `member`, so anything after it on the stack is a finished sibling
            while (ancestors.length > 0 && ancestors.at(-1) !== this) {
                ancestors.pop();
            }

            if (ancestors.includes(member)) {
                return undefined;
            }

            ancestors.push(member);
        }

        return member;
    });

    return json ?? 'null';
}

// Shapes the arguments of one generated function-property callback (JS to .NET) for the handler call. A single
// argument crosses as itself and several cross as one composite object, so the size that is measured is the whole
// invocation: a polygon-sized argument or several small ones can each exceed what Blazor Server accepts in one
// inline message. serializeCallbackJson writes the text, and the .NET reader is JsEventArgument.ReadValueAsync.
export function buildSerializedCallbackArgument(value: unknown,
    textThreshold: number = eventTextThreshold,
    createStreamReference: (bytes: Uint8Array) => unknown
        = (bytes: Uint8Array): unknown => DotNet.createJSStreamReference(bytes)): SerializedReturn {
    return buildSerializedEventArgument(serializeCallbackJson(value), textThreshold, createStreamReference);
}
