import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { it } from 'node:test';
import { runInNewContext } from 'node:vm';

// symbol.ts imports the ArcGIS SDK, which a Node test cannot load, so the two functions under test are lifted out
// of the source and run against stubs, the way customBuilderInputs.test.ts loads a builder.
const source: string = readFileSync(new URL('../symbol.ts', import.meta.url), 'utf8');

function extractFunction(name: string): string {
    const start: number = source.indexOf(`function ${name}(`);
    assert.notEqual(start, -1, `symbol.ts no longer declares ${name}.`);

    let depth: number = 0;
    let i: number = source.indexOf('{', start);

    for (; i < source.length; i++) {
        if (source[i] === '{') {
            depth++;
        } else if (source[i] === '}') {
            depth--;

            if (depth === 0) {
                return source.slice(start, i + 1);
            }
        }
    }

    throw new Error(`Unbalanced braces in ${name}.`);
}

function loadDispatch() {
    const jsObjectRefs: any = {};
    const arcGisObjectRefs: any = {};
    const constructed: any[] = [];
    const sanitized: any[] = [];
    const built: string[] = [];

    // Stands in for the hand-written wrapper in cIMSymbol.ts: the dispatcher registers it in jsObjectRefs so the
    // component-level property path can reach the live symbol.
    class CIMSymbolWrapperStub {
        public component: any;
        public geoBlazorId: string | null = null;

        constructor(component: any) {
            this.component = component;
        }
    }

    class CIMSymbolStub {
        public properties: any;

        constructor(properties: any) {
            this.properties = properties;
            constructed.push(properties);
        }
    }

    const builder = (name: string) => (): string => {
        built.push(name);
        return name;
    };

    const context: any = {
        CIMSymbol: CIMSymbolStub,
        CIMSymbolWrapper: CIMSymbolWrapperStub,
        jsObjectRefs,
        arcGisObjectRefs,
        hasValue: (value: unknown): boolean => value !== undefined && value !== null,
        removeCircularReferences: (value: unknown): unknown => value,
        sanitize: (value: any): any => {
            sanitized.push(value);
            // Mirrors GeoBlazor's sanitize: GeoBlazor bookkeeping leaves at every level, the payload stays.
            const strip = (node: any): any => {
                if (Array.isArray(node)) {
                    return node.map(strip);
                }
                if (node !== null && typeof node === 'object') {
                    const {id, viewId, dotNetComponentReference, jsComponentReference, ...rest} = node;
                    return Object.fromEntries(Object.entries(rest).map(([key, child]) => [key, strip(child)]));
                }
                return node;
            };
            return strip(value);
        },
        buildJsSimpleMarkerSymbol: builder('simple-marker'),
        buildJsSimpleLineSymbol: builder('simple-line'),
        buildJsPictureMarkerSymbol: builder('picture-marker'),
        buildJsPictureFillSymbol: builder('picture-fill'),
        buildJsSimpleFillSymbol: builder('simple-fill'),
        buildJsTextSymbol: builder('text'),
        buildJsWebStyleSymbol: builder('web-style')
    };

    runInNewContext(stripTypeScriptTypes(
        [extractFunction('buildJsSymbol'), extractFunction('buildJsCIMSymbolFromData')].join('\n')), context);

    return {buildJsSymbol: context.buildJsSymbol, jsObjectRefs, arcGisObjectRefs, constructed, sanitized, built};
}

const cimPayload: any = {
    type: 'CIMSymbolReference',
    symbol: {
        type: 'CIMLineSymbol',
        symbolLayers: [{type: 'CIMSolidStroke', enable: true, width: 3, color: [0, 112, 255, 255]}]
    }
};

it('builds a CIM symbol from its data and registers it under the component id', () => {
    const {buildJsSymbol, jsObjectRefs, arcGisObjectRefs, constructed} = loadDispatch();

    const result: any = buildJsSymbol({id: 'symbol-1', type: 'cim', data: cimPayload}, null, null);

    assert.equal(constructed.length, 1, 'exactly one CIMSymbol should be constructed.');
    assert.deepEqual(constructed[0].data, cimPayload,
        'the CIMSymbolReference the C# records serialized must reach ArcGIS as the symbol data.');
    assert.equal(jsObjectRefs['symbol-1'].component, result,
        'the wrapper around the live symbol must be registered in jsObjectRefs, or SetData has no setProperty to call.');
    assert.equal(jsObjectRefs['symbol-1'].geoBlazorId, 'symbol-1',
        'the wrapper must carry the component id the property path looks it up by.');
    assert.equal(arcGisObjectRefs['symbol-1'], result,
        'the live symbol itself must be registered in arcGisObjectRefs for lookups by id.');
});

it('sanitizes the CIM payload before handing it to ArcGIS', () => {
    const {buildJsSymbol, constructed} = loadDispatch();

    // Every nested C# record is a MapComponent and writes its own id, which is not part of a CIM document.
    const component: any = {id: 'symbol-2', type: 'cim', data: {...cimPayload, id: 'nested-bookkeeping'}};
    buildJsSymbol(component, null, null);

    assert.equal(constructed.length, 1);
    assert.equal(constructed[0].data.id, undefined,
        'the built symbol must take the sanitized payload, not the raw component data.');
    assert.equal(constructed[0].data.type, 'CIMSymbolReference');
});

it('builds a CIM symbol with null data when the component carries none', () => {
    const {buildJsSymbol, constructed, arcGisObjectRefs} = loadDispatch();

    const result: any = buildJsSymbol({id: 'symbol-3', type: 'cim'}, null, null);

    assert.equal(constructed.length, 1);
    assert.equal(constructed[0].data, null);
    assert.equal(arcGisObjectRefs['symbol-3'], result);
});

it('leaves every other symbol type on its own builder', () => {
    const {buildJsSymbol, built, constructed, arcGisObjectRefs} = loadDispatch();

    assert.equal(buildJsSymbol({type: 'simple-marker'}, null, null), 'simple-marker');
    assert.equal(buildJsSymbol({type: 'web-style'}, null, null), 'web-style');
    assert.deepEqual(built, ['simple-marker', 'web-style']);
    assert.equal(constructed.length, 0, 'no CIMSymbol should be built for another symbol type.');
    assert.deepEqual(arcGisObjectRefs, {}, 'only the CIM arm registers a symbol itself.');
});

it('falls through to sanitize for a symbol type it does not know', () => {
    const {buildJsSymbol, sanitized} = loadDispatch();

    const result: any = buildJsSymbol({id: 'unknown-1', type: 'something-new', value: 1}, null, null);

    assert.deepEqual(result, {type: 'something-new', value: 1});
    assert.equal(sanitized.length, 1);
});
