import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {it} from 'node:test';
import {runInNewContext} from 'node:vm';

// Leaving a page while its map is still loading removes the map's elements before the calls that serve them arrive.
// These run the real functions from arcGisJsInterop.ts with a document double, since the rest of the file needs a
// browser.
const source: string = readFileSync(new URL('../arcGisJsInterop.ts', import.meta.url), 'utf8');

function extract(signature: string): string {
    const start: number = source.indexOf(signature);
    assert.notEqual(start, -1, `${signature} is still declared`);

    let depth = 0;

    for (let i = source.indexOf('{', start + signature.length - 1); i < source.length; i++) {
        if (source[i] === '{') depth++;
        else if (source[i] === '}' && --depth === 0) return source.slice(start, i + 1).replace(/^export /, '');
    }

    throw new Error(`${signature} has no closing brace`);
}

function load(elements: Record<string, any> = {}): any {
    const context: any = {
        document: {querySelector: (selector: string): any => elements[selector] ?? null},
        hasValue: (value: any): boolean => value !== null && value !== undefined
    };
    const code: string = stripTypeScriptTypes([
        extract('export function isMapElementConnected('),
        extract('export function relocateCustomOverlay(')
    ].join('\n'));
    runInNewContext(`${code}\nthis.isMapElementConnected = isMapElementConnected;`
        + '\nthis.relocateCustomOverlay = relocateCustomOverlay;', context);

    return context;
}

it('reports a removed map element as gone', () => {
    const {isMapElementConnected} = load({
        '#map-container-live': {isConnected: true},
        '#map-container-detached': {isConnected: false}
    });

    assert.equal(isMapElementConnected('live'), true);
    assert.equal(isMapElementConnected('detached'), false, 'an element Blazor removed but something still holds');
    assert.equal(isMapElementConnected('missing'), false, 'an element no longer in the document at all');
});

it('ignores an overlay whose element was removed before the call arrived', () => {
    const {relocateCustomOverlay} = load();

    // Blazor hands JavaScript null for an element reference whose element is gone. Reading `closest` on it threw, and
    // the exception escaped CustomOverlay.OnAfterRenderAsync and ended the Blazor Server circuit.
    assert.doesNotThrow(() => relocateCustomOverlay(null));
});

it('still moves a live overlay next to its map element', () => {
    const {relocateCustomOverlay} = load();
    const appended: any[] = [];
    const container: any = {appendChild: (child: any): void => { appended.push(child); }};
    const overlay: any = {
        parentElement: {},
        closest: (selector: string): any => selector.includes('arcgis-map') ? {parentElement: container} : null
    };

    relocateCustomOverlay(overlay);

    assert.deepEqual(appended, [overlay]);
});
