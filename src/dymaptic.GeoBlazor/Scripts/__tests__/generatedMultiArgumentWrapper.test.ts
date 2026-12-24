import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { it } from 'node:test';
import { runInNewContext } from 'node:vm';
import { createProjectionBatches } from '../projectionBatch.ts';
import { buildSerializedCallbackArgument } from '../serializedReturn.ts';

// portalBasemapsSource.gb.ts cannot be imported here (it pulls in @arcgis/core), so the generated filterFunction
// wrapper is sliced out of the real file and run against stubs. The wrapper takes three data arguments and returns
// the .NET result, which is the shape every multi-argument function property shares.
const THRESHOLD = 1000;

function loadFilterFunction(invoke: (method: string, argument: unknown) => Promise<unknown>,
    streams: Uint8Array[]): (...args: unknown[]) => Promise<unknown> {
    const source: string = readFileSync(new URL('../portalBasemapsSource.gb.ts', import.meta.url), 'utf8');
    // the batch registry is declared just before the closure, so the slice starts there
    const start: number = source.indexOf('const filterFunctionBatches = ');
    const end: number = source.indexOf('\n        };', start) + '\n        };'.length;
    const body: string = source.slice(start, end)
        .replace(/await import\('([^']+)'\)/g, (_match: string, path: string): string => `modules['${path}']`);
    const properties: any = {};
    const context: any = {
        properties,
        createProjectionBatches,
        layerId: 'layer-1',
        viewId: 'view-1',
        dotNetObject: { dotNetComponentReference: { invokeMethodAsync: invoke } },
        // the real helper, with a small threshold and a recording stream factory
        buildSerializedCallbackArgument: (value: unknown): unknown =>
            buildSerializedCallbackArgument(value, THRESHOLD, (bytes: Uint8Array) => {
                streams.push(bytes);
                return { stream: streams.length };
            }),
        modules: {
            './basemap': { buildDotNetBasemap: async (basemap: any): Promise<object> => ({ title: basemap.title }) }
        }
    };
    runInNewContext(stripTypeScriptTypes(body), context);

    return properties.filterFunction;
}

it('streams three small arguments that add up past the threshold, in order, and returns the result', async () => {
    const streams: Uint8Array[] = [];
    let method: string | undefined;
    let argument: any;
    const filter = loadFilterFunction(async (m: string, a: unknown): Promise<unknown> => {
        method = m;
        argument = a;
        return true;
    }, streams);
    const array: object[] = Array.from({ length: 8 }, (_v, i) => ({ title: `${i}`.repeat(300) }));

    const result: unknown = await filter(array[3], 3, array);

    assert.equal(result, true, 'the .NET result goes back to ArcGIS');
    assert.equal(method, 'OnJsFilterFunction');
    assert.ok('stream' in argument, 'the composite is over the threshold, so it crosses as a stream');
    const composite: any = JSON.parse(new TextDecoder().decode(streams[0]));
    assert.deepEqual(Object.keys(composite), ['item', 'index', 'array'], 'argument order is the member order');
    assert.equal(composite.index, 3);
    assert.equal(composite.item.title, array[3]['title' as keyof object]);
    assert.deepEqual(composite.array.map((b: any) => b.title), array.map((b: any) => b.title));
});

it('keeps a small invocation as inline text', async () => {
    const streams: Uint8Array[] = [];
    let argument: any;
    const filter = loadFilterFunction(async (_m: string, a: unknown): Promise<unknown> => {
        argument = a;
        return false;
    }, streams);

    const result: unknown = await filter({ title: 'a' }, 0, [{ title: 'a' }]);

    assert.equal(result, false);
    assert.equal(streams.length, 0);
    assert.deepEqual(JSON.parse(argument.json), { item: { title: 'a' }, index: 0, array: [{ title: 'a' }] });
});
