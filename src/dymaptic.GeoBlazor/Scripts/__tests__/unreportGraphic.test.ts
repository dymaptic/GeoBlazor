import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {it} from 'node:test';
import {runInNewContext} from 'node:vm';

// Run the real unreportGraphic and notifyGraphicsRemovedFromJs from graphic.ts against doubles. A canceled sketch
// create takes its graphic back out of C#, but the removal can be skipped when the view reference or layer id is not
// there yet. The graphic has to stay tracked in that case, or C# keeps it and nothing ever tries again.
const source: string = readFileSync(new URL('../graphic.ts', import.meta.url), 'utf8');

function extractFunction(name: string): string {
    const start: number = source.indexOf(`export function ${name}(`);
    assert.notEqual(start, -1, `${name} is still declared in graphic.ts`);

    // Walk braces from the body, past the parameter list, so the slice ends at the function's own closing brace.
    let depth = 0;
    let index = source.indexOf('{', source.indexOf(')', start));

    for (let i = index; i < source.length; i++) {
        if (source[i] === '{') depth++;
        else if (source[i] === '}') {
            depth--;

            if (depth === 0) {
                index = i + 1;
                break;
            }
        }
    }

    return stripTypeScriptTypes(source.slice(start, index)).replace('export function', 'function');
}

function harness(options: {graphicId?: string | null, viewReady?: boolean} = {}) {
    const calls: any[] = [];
    const notifiedGraphics = new WeakSet<any>();
    const reportedGeometry = new WeakMap<any, any>();

    const context: any = {
        notifiedGraphics,
        reportedGeometry,
        dotNetRefs: options.viewReady === false ? {} : {'view-1': {name: 'view-ref'}},
        graphicsSyncBatchSize: 200,
        pendingGraphicsSync: new Map<string, number>(),
        hasValue: (value: any): boolean => value !== undefined && value !== null,
        lookupGeoBlazorGraphicId: (): string | null => options.graphicId === undefined ? 'graphic-1' : options.graphicId,
        invokeGraphicsSync: (dotNetRef: any, layerId: string, methodName: string, ...args: any[]): void => {
            calls.push({dotNetRef, layerId, methodName, args});
        }
    };

    runInNewContext(`${extractFunction('notifyGraphicsRemovedFromJs')}\n${extractFunction('unreportGraphic')}
this.unreportGraphic = unreportGraphic;`, context);

    const track = (graphic: any): void => {
        notifiedGraphics.add(graphic);
        reportedGeometry.set(graphic, graphic.geometry);
    };

    return {
        unreportGraphic: context.unreportGraphic as (jsGraphic: any, layerId: any, viewId: any) => boolean,
        calls,
        notifiedGraphics,
        reportedGeometry,
        track
    };
}

it('sends the removal and stops tracking a graphic C# was told about', () => {
    const {unreportGraphic, calls, notifiedGraphics, reportedGeometry, track} = harness();
    const graphic = {geometry: null};
    track(graphic);

    assert.equal(unreportGraphic(graphic, 'layer-1', 'view-1'), true);

    assert.equal(calls.length, 1);
    assert.equal(calls[0].methodName, 'UnregisterGraphicsFromJs');
    // The args array is built inside the vm context, so compare its contents rather than its prototype.
    assert.equal(JSON.stringify(calls[0].args), JSON.stringify(['layer-1', ['graphic-1']]));
    assert.equal(notifiedGraphics.has(graphic), false, 'a later readback of the graphic reports it again');
    assert.equal(reportedGeometry.has(graphic), false);
});

it('sends nothing for a graphic C# was never told about', () => {
    const {unreportGraphic, calls} = harness();

    assert.equal(unreportGraphic({geometry: null}, 'layer-1', 'view-1'), false);
    assert.deepEqual(calls, []);
});

it('keeps tracking the graphic and reports no send when the view reference is not ready', () => {
    const {unreportGraphic, calls, notifiedGraphics, reportedGeometry, track} = harness({viewReady: false});
    const graphic = {geometry: null};
    track(graphic);

    assert.equal(unreportGraphic(graphic, 'layer-1', 'view-1'), false, 'no removal was sent');

    assert.deepEqual(calls, []);
    assert.equal(notifiedGraphics.has(graphic), true, 'C# still holds the graphic, so it stays tracked');
    assert.equal(reportedGeometry.has(graphic), true);
});

it('keeps tracking the graphic and reports no send when there is no layer id', () => {
    const {unreportGraphic, calls, notifiedGraphics, track} = harness();
    const graphic = {geometry: null};
    track(graphic);

    assert.equal(unreportGraphic(graphic, null, 'view-1'), false);

    assert.deepEqual(calls, []);
    assert.equal(notifiedGraphics.has(graphic), true);
});

it('keeps tracking the graphic when it has no GeoBlazor id to name in the removal', () => {
    const {unreportGraphic, calls, notifiedGraphics, track} = harness({graphicId: null});
    const graphic = {geometry: null};
    track(graphic);

    assert.equal(unreportGraphic(graphic, 'layer-1', 'view-1'), false);

    assert.deepEqual(calls, []);
    assert.equal(notifiedGraphics.has(graphic), true);
});
