import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {
    base64Length,
    buildSerializedBinaryReturn,
    buildSerializedEventArgument,
    buildSerializedReturn,
    bytesToBase64,
    measureWireBytes,
    setEventTextThreshold,
    toReturnText
} from '../serializedReturn.ts';

// Stands in for DotNet.createJSStreamReference and records what it was handed.
function streamRecorder(): {create: (bytes: Uint8Array) => unknown; calls: Uint8Array[]} {
    const calls: Uint8Array[] = [];
    return {
        calls,
        create: (bytes: Uint8Array): unknown => {
            calls.push(bytes);
            return {streamFor: bytes.length};
        }
    };
}

describe('serialized return text', () => {
    it('writes the null and empty-string sentinels .NET reads back', () => {
        assert.equal(toReturnText(null, true), 'null');
        assert.equal(toReturnText(undefined, true), 'null');
        assert.equal(toReturnText('', true), 'empty-string');
        assert.equal(toReturnText('', false), '');
        assert.equal(toReturnText('{"a":1}', true), '{"a":1}');
    });
});

// The measurement the single pass replaces: two full copies, then a length.
function referenceWireBytes(text: string): number {
    return new TextEncoder().encode(JSON.stringify(text)).length;
}

// A seeded generator, so a failure reproduces.
function seededRandom(seed: number): () => number {
    let state = seed;
    return (): number => {
        state = (state * 1664525 + 1013904223) % 4294967296;
        return state / 4294967296;
    };
}

// Code units chosen to hit every branch of the count: ASCII, quote, backslash, short and long control escapes, DEL,
// two- and three-byte characters, CJK, a lone high and low surrogate, and an emoji surrogate pair.
const trickyPieces: string[] = ['a', 'Z', '"', '\\', '\b', '\t', '\n', '\f', '\r', '\u0000', '\u001f', '\u007f',
    'é', '߿', 'ࠀ', '中', ' ', '￿', '\ud800', '\udfff', '😀', '􏿿'];

function randomText(next: () => number, length: number): string {
    let text = '';
    while (text.length < length) {
        text += trickyPieces[Math.floor(next() * trickyPieces.length)];
    }
    return text;
}

describe('wire size measurement', () => {
    it('matches JSON.stringify plus TextEncoder on tricky strings', () => {
        const samples: string[] = ['', 'plain', '😀😀', '中文字',
            '"\\"\\', '\u0000\u0001\u001f', '\ud800', '\udc00', 'a\ud800b', '\udc00\ud800', '\ud800𐀀',
            ...trickyPieces];
        for (const sample of samples) {
            assert.equal(measureWireBytes(sample), referenceWireBytes(sample), JSON.stringify(sample));
        }
    });

    it('matches JSON.stringify plus TextEncoder on random strings', () => {
        const next = seededRandom(20261123);
        for (let run = 0; run < 2000; run++) {
            const text = randomText(next, Math.floor(next() * 200));
            assert.equal(measureWireBytes(text), referenceWireBytes(text), JSON.stringify(text));
        }
    });

    it('agrees exactly at or below the limit and reports over it once past', () => {
        const next = seededRandom(7);
        for (let run = 0; run < 2000; run++) {
            const text = randomText(next, Math.floor(next() * 120));
            const exact = referenceWireBytes(text);
            // limits around the exact size, the boundary cases that decide string against stream
            for (const limit of [exact - 6, exact - 1, exact, exact + 1, exact + 6]) {
                const measured = measureWireBytes(text, limit);
                if (exact <= limit) {
                    assert.equal(measured, exact, `${JSON.stringify(text)} at ${limit}`);
                } else {
                    assert.ok(measured > limit, `${JSON.stringify(text)} at ${limit}`);
                }
            }
        }
    });

    it('stops scanning once past the limit', () => {
        // A long text whose first code units already pass the limit returns well before the end.
        const text = '\u0000'.repeat(10) + 'x'.repeat(1_000_000);
        assert.ok(measureWireBytes(text, 30) < 40);
    });

    it('decides string against stream exactly as the reference does around the threshold', () => {
        const next = seededRandom(99);
        for (let run = 0; run < 1000; run++) {
            const text = randomText(next, 1 + Math.floor(next() * 60));
            const exact = referenceWireBytes(text);
            for (const threshold of [exact - 1, exact, exact + 1]) {
                const result = buildSerializedReturn(text, text, threshold, (bytes: Uint8Array): unknown => bytes);
                assert.equal('json' in result, exact <= threshold, `${JSON.stringify(text)} at ${threshold}`);
            }
        }
    });
});

describe('serialized return transport', () => {
    it('answers with the text when it fits under the threshold', () => {
        const recorder = streamRecorder();
        const result = buildSerializedReturn({a: 1}, '{"a":1}', 1024, recorder.create);

        assert.deepEqual(result, {json: '{"a":1}'});
        assert.equal(recorder.calls.length, 0);
    });

    it('answers with the text when its wire size is exactly the threshold', () => {
        const recorder = streamRecorder();
        // 100 characters plus the two quotes of the JSON string value
        const text = 'x'.repeat(100);

        assert.equal(measureWireBytes(text), 102);
        assert.deepEqual(buildSerializedReturn(text, text, 102, recorder.create), {json: text});
        assert.equal(recorder.calls.length, 0);
    });

    it('streams the encoded text when its wire size is over the threshold', () => {
        const recorder = streamRecorder();
        const text = 'x'.repeat(101);
        const result = buildSerializedReturn(text, text, 102, recorder.create);

        assert.deepEqual(result, {stream: {streamFor: 101}});
        assert.equal(new TextDecoder().decode(recorder.calls[0]), text);
    });

    it('measures the threshold in UTF-8 bytes, not UTF-16 code units', () => {
        const recorder = streamRecorder();
        // 40 code units, 120 UTF-8 bytes
        const text = '€'.repeat(40);

        assert.ok('stream' in buildSerializedReturn(text, text, 100, recorder.create));
        assert.equal(recorder.calls[0].length, 120);
    });

    it('counts the escapes Blazor adds, which SignalR counts against its limit', () => {
        const recorder = streamRecorder();
        // 20 raw bytes, 42 on the wire: each newline escapes to two bytes, plus the quotes
        const text = '\n'.repeat(20);

        assert.equal(measureWireBytes(text), 42);
        assert.ok('stream' in buildSerializedReturn(text, text, 30, recorder.create));
        assert.deepEqual(buildSerializedReturn(text, text, 42, recorder.create), {json: text});
    });

    it('streams binary results as they are, whatever their size', () => {
        const recorder = streamRecorder();
        const bytes = new Uint8Array([1, 2, 3]);

        assert.deepEqual(buildSerializedReturn(bytes, null, 1024, recorder.create), {stream: {streamFor: 3}});
        assert.equal(recorder.calls[0], bytes);

        const buffer = new Uint8Array([4, 5]).buffer;
        assert.deepEqual(buildSerializedReturn(buffer, null, 1024, recorder.create), {stream: {streamFor: 2}});
    });

    it('sends the sentinels for a null or empty return', () => {
        const recorder = streamRecorder();

        assert.deepEqual(buildSerializedReturn(null, null, 1024, recorder.create), {json: 'null'});
        assert.deepEqual(buildSerializedReturn('', '', 1024, recorder.create), {json: 'empty-string'});
    });

    it('streams everything when the payload limit is below the text size', () => {
        const recorder = streamRecorder();

        assert.ok('stream' in buildSerializedReturn({a: 1}, '{"a":1}', 0, recorder.create));
    });
});

describe('serialized protobuf return transport', () => {
    it('counts the base64 characters a payload encodes to', () => {
        assert.equal(base64Length(0), 0);
        assert.equal(base64Length(1), 4);
        assert.equal(base64Length(2), 4);
        assert.equal(base64Length(3), 4);
        assert.equal(base64Length(4), 8);
        assert.equal(base64Length(100), 136);
    });

    it('round-trips the bytes through base64, including a payload larger than one chunk', () => {
        const next = seededRandom(20261124);

        for (const length of [0, 1, 2, 3, 4, 100, 0x8000 - 1, 0x8000, 0x8000 + 1, 200_000]) {
            const bytes = new Uint8Array(length);
            for (let index = 0; index < length; index++) {
                bytes[index] = Math.floor(next() * 256);
            }

            const decoded = new Uint8Array(Buffer.from(bytesToBase64(bytes), 'base64'));
            assert.deepEqual(decoded, bytes, `length ${length}`);
        }
    });

    it('answers with base64 text when the encoded payload fits under the threshold', () => {
        const recorder = streamRecorder();
        const bytes = new Uint8Array([1, 2, 3]);

        const result = buildSerializedBinaryReturn(bytes, 1024, recorder.create);

        assert.deepEqual(result, {bytes: bytesToBase64(bytes)});
        assert.equal(recorder.calls.length, 0);
    });

    it('answers with base64 text when the encoded payload is exactly the threshold', () => {
        const recorder = streamRecorder();
        const bytes = new Uint8Array(3);

        assert.equal(base64Length(bytes.length), 4);
        assert.deepEqual(buildSerializedBinaryReturn(bytes, 4, recorder.create), {bytes: bytesToBase64(bytes)});
        assert.equal(recorder.calls.length, 0);
    });

    it('streams the bytes when the encoded payload is one character over the threshold', () => {
        const recorder = streamRecorder();
        const bytes = new Uint8Array(3);

        assert.deepEqual(buildSerializedBinaryReturn(bytes, 3, recorder.create), {stream: {streamFor: 3}});
        assert.equal(recorder.calls[0], bytes);
    });

    it('compares the base64 length, not the raw length, against the threshold', () => {
        const recorder = streamRecorder();
        // 60 raw bytes measure under 80 but encode to 80 characters; a threshold of 79 must stream.
        const bytes = new Uint8Array(60);

        assert.equal(base64Length(bytes.length), 80);
        assert.ok('stream' in buildSerializedBinaryReturn(bytes, 79, recorder.create));
        assert.deepEqual(buildSerializedBinaryReturn(bytes, 80, recorder.create), {bytes: bytesToBase64(bytes)});
    });

    it('streams everything when the threshold is zero', () => {
        const recorder = streamRecorder();
        const bytes = new Uint8Array(1);

        assert.ok('stream' in buildSerializedBinaryReturn(bytes, 0, recorder.create));
        assert.equal(recorder.calls.length, 1);
    });
});

describe('serialized event argument transport', () => {
    it('answers with the text when the payload fits under the threshold', () => {
        const recorder = streamRecorder();
        const result = buildSerializedEventArgument('{"a":1}', 1024, recorder.create);

        assert.deepEqual(result, {json: '{"a":1}'});
        assert.equal(recorder.calls.length, 0);
    });

    it('answers with the text when its wire size is exactly the threshold', () => {
        const recorder = streamRecorder();
        const text = 'x'.repeat(100);

        // 100 code units plus the two quotes of the JSON string value
        assert.equal(measureWireBytes(text), 102);
        assert.deepEqual(buildSerializedEventArgument(text, 102, recorder.create), {json: text});
        assert.equal(recorder.calls.length, 0);
    });

    it('streams the encoded text one byte over the threshold', () => {
        const recorder = streamRecorder();
        const text = 'x'.repeat(101);

        assert.deepEqual(buildSerializedEventArgument(text, 102, recorder.create), {stream: {streamFor: 101}});
        assert.equal(new TextDecoder().decode(recorder.calls[0]), text);
    });

    it('streams everything when the threshold is zero, which is what WebAssembly asks for', () => {
        const recorder = streamRecorder();

        assert.ok('stream' in buildSerializedEventArgument('{"a":1}', 0, recorder.create));
        assert.equal(recorder.calls.length, 1);
    });

    it('sends the null and empty-string sentinels .NET reads back', () => {
        const recorder = streamRecorder();

        assert.deepEqual(buildSerializedEventArgument(null, 1024, recorder.create), {json: 'null'});
        assert.deepEqual(buildSerializedEventArgument(undefined, 1024, recorder.create), {json: 'null'});
        assert.deepEqual(buildSerializedEventArgument('', 1024, recorder.create), {json: 'empty-string'});
    });

    it('uses the threshold .NET pushed once per map build', () => {
        const recorder = streamRecorder();
        const text = 'x'.repeat(50);

        setEventTextThreshold(1024);
        assert.deepEqual(buildSerializedEventArgument(text, undefined, recorder.create), {json: text});

        setEventTextThreshold(20);
        assert.ok('stream' in buildSerializedEventArgument(text, undefined, recorder.create));

        // back to the WebAssembly shape, so one test cannot leak into the next
        setEventTextThreshold(0);
        assert.ok('stream' in buildSerializedEventArgument(text, undefined, recorder.create));
    });
});
