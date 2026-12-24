// The interop benchmark's measurement loop, driven by Pages/InteropBenchmark.razor and reached through
// CORE_InteropBenchmarkDriver. It answers one question: what does an event argument cost in the transport the
// generated OnJs* handlers use today (a JavaScript data stream) against the same payload crossing as text in
// the method call itself?
//
// Serialization is deliberately outside the timed region. Both transports carry the same JSON text, so any
// difference between the columns is the transport, not the serializer. The payloads are synthetic objects with
// no elements, sets, or circular references, so JSON.stringify produces the exact text the library's
// generateSerializableJson would produce for them.

const encoder = new TextEncoder();

// One entry per payload. A megabyte costs about a second per call in WebAssembly, so the large case asks for
// few iterations; `iterations` from the page caps every case.
const cases = [
    {
        name: 'small',
        iterations: 200,
        build: () => ({x: -117.195, y: 34.056})
    },
    {
        name: '20 fields',
        iterations: 100,
        build: () => ({
            fields: Array.from({length: 20}, (_, index) => ({
                name: `field${index}`,
                alias: `Field ${index}`,
                type: 'string',
                length: 255,
                editable: true,
                nullable: true
            }))
        })
    },
    {
        name: '5000 features',
        iterations: 5,
        build: () => ({
            features: Array.from({length: 5000}, (_, index) => ({
                attributes: {
                    objectid: index,
                    name: `feature ${index}`,
                    value: index * 1.5,
                    category: 'category-a',
                    visible: true
                }
            }))
        })
    }
];

function median(values) {
    const sorted = [...values].sort((first, second) => first - second);
    const middle = Math.floor(sorted.length / 2);

    return sorted.length % 2 === 0 ? (sorted[middle - 1] + sorted[middle]) / 2 : sorted[middle];
}

async function invokeOnce(dotNetRef, path, json) {
    if (path === 'stream') {
        await dotNetRef.invokeMethodAsync('OnJsStreamEvent',
            DotNet.createJSStreamReference(encoder.encode(json)));
    } else {
        await dotNetRef.invokeMethodAsync('OnJsTextEvent', json);
    }
}

// One round of samples for one transport. Each sample is the round trip from the call to the handler returning,
// so it covers building the argument, crossing, and the handler's own deserialization.
async function sampleRound(dotNetRef, path, json, iterations) {
    const samples = new Array(iterations);

    for (let index = 0; index < iterations; index++) {
        const started = performance.now();
        await invokeOnce(dotNetRef, path, json);
        samples[index] = performance.now() - started;
    }

    return samples;
}

// Reports the step about to run, so a cancelled call names what it was doing.
function report(dotNetRef, step) {
    dotNetRef.invokeMethodAsync('OnJsBenchmarkProgress', step).catch(() => {
        // the page went away; the run is already over
    });
}

async function measureCase(dotNetRef, testCase, shape) {
    const json = JSON.stringify(testCase.build());
    const bytes = encoder.encode(json).length;
    const iterations = Math.min(testCase.iterations, shape.iterations);

    // A payload above the host's text limit never crosses as text here: Server refuses a message above its
    // SignalR receive limit, which cancels the call, and the library streams anything above its text threshold by
    // design. Measuring it would report the failure of a path the product does not take.
    const measureText = bytes <= shape.textLimitBytes;

    for (let index = 0; index < shape.warmups; index++) {
        await invokeOnce(dotNetRef, 'stream', json);

        if (measureText) {
            await invokeOnce(dotNetRef, 'text', json);
        }
    }

    const streamRounds = [];
    const textRounds = [];
    let textFailure = null;

    for (let round = 0; round < shape.rounds; round++) {
        // Alternate which transport runs first, so a load that drifts during the run does not land on one
        // column, which is what the findings' protocol did.
        const order = measureText && textFailure === null
            ? round % 2 === 0 ? ['stream', 'text'] : ['text', 'stream']
            : ['stream'];

        for (const path of order) {
            report(dotNetRef, `${testCase.name}: round ${round + 1} of ${shape.rounds} on the ${path} path`);

            try {
                const roundMedian = median(await sampleRound(dotNetRef, path, json, iterations));

                if (path === 'stream') {
                    streamRounds.push(roundMedian);
                } else {
                    textRounds.push(roundMedian);
                }
            } catch (error) {
                // A refused message cancels the call. That is the transport telling us a payload this size does not
                // cross as text here, which is the same answer as the size check above; report it instead of
                // aborting the whole benchmark on one row.
                if (path === 'stream') {
                    throw error;
                }

                textFailure = String(error?.message ?? error);
            }
        }
    }

    const measuredText = measureText && textFailure === null && textRounds.length > 0;

    const row = {
        name: testCase.name,
        bytes,
        streamMedianMs: median(streamRounds),
        textMedianMs: measuredText ? median(textRounds) : null,
        streamMinMs: Math.min(...streamRounds),
        streamMaxMs: Math.max(...streamRounds),
        textMinMs: measuredText ? Math.min(...textRounds) : null,
        textMaxMs: measuredText ? Math.max(...textRounds) : null,
        textSkipped: measuredText
            ? null
            : textFailure === null ? TextSkippedReason : `${TextSkippedReason} (refused: ${textFailure})`
    };

    // Printed as well as returned: the browser console is what the automation harness copies into its trace log,
    // so the numbers survive a run whose result page nobody opens.
    console.log(`[interop-bench] ${row.name} (${bytes} bytes, ${iterations} iterations): `
        + `stream ${row.streamMedianMs.toFixed(3)} ms, `
        + (measuredText ? `text ${row.textMedianMs.toFixed(3)} ms` : `text ${row.textSkipped}`));

    return row;
}

const TextSkippedReason = 'n/a: exceeds the SignalR limit, streams by design';

// Runs every case and returns one row per payload. `dotNetRef` is the benchmark page's own object reference.
export async function runAll(dotNetRef, options) {
    const shape = {
        rounds: Number(options?.rounds ?? 11),
        iterations: Number(options?.iterations ?? 200),
        warmups: Number(options?.warmups ?? 3),
        // Long.MAX_VALUE in WebAssembly, where there is no transport and every payload crosses as text.
        textLimitBytes: Number(options?.textLimitBytes ?? Number.MAX_SAFE_INTEGER)
    };

    console.log(`[interop-bench] starting: ${shape.rounds} rounds, up to ${shape.iterations} iterations, `
        + `${shape.warmups} warm-up calls per path`);

    const results = [];

    for (const testCase of cases) {
        results.push(await measureCase(dotNetRef, testCase, shape));
    }

    return results;
}
