import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {it} from 'node:test';
import {runInNewContext} from 'node:vm';

// Run the real completed-shape decision from createEvent.ts against doubles for its three imports. The function serves
// both the Sketch widget and the SketchViewModel, and a browser test cannot pin it: a standalone SketchViewModel cannot
// be rendered, and a nested one is built with its parent widget's layer id, so its completing readback is already C#'s
// first look at the graphic. Removing the re-send has to fail here.
const source: string = readFileSync(new URL('../createEvent.ts', import.meta.url), 'utf8');

function extractCreateEventBuilder(): string {
    const start: number = source.indexOf('export function buildDotNetCreateEvent(');
    assert.notEqual(start, -1, 'buildDotNetCreateEvent is still declared in createEvent.ts');

    // Walk braces so the slice ends at the function's own closing brace, not the next one in the file.
    let depth = 0;
    let index = source.indexOf('{', start);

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

function harness() {
    const calls: any = {refreshed: [] as any[], generated: [] as any[]};
    let staleAnswers: boolean[] = [];

    const context: any = {
        hasValue: (value: any): boolean => value !== undefined && value !== null,
        graphicGeometryIsStale: (): boolean => staleAnswers.length === 0 || staleAnswers.shift()!,
        refreshReportedGraphic: (dotNetGraphic: any, jsGraphic: any, layerId: any, viewId: any): boolean => {
            calls.refreshed.push({dotNetGraphic, jsGraphic, layerId, viewId});

            return true;
        },
        buildDotNetCreateEventGenerated: (jsObject: any, layerId: any, viewId: any): any => {
            // The graphic carries the layer id it resolved; `graphicLayerId` lets a case give it its own, so the
            // `dotNetCreateEvent.graphic.layerId ?? layerId` fallback is exercised rather than always shadowed.
            const built = {
                graphic: jsObject?.graphic === undefined
                    ? undefined
                    : {id: 'minted', layerId: jsObject.graphic.graphicLayerId ?? layerId},
                state: jsObject?.state
            };
            calls.generated.push({jsObject, layerId, viewId, built});

            return built;
        }
    };

    runInNewContext(`${extractCreateEventBuilder()}\nthis.buildDotNetCreateEvent = buildDotNetCreateEvent;`, context);

    return {
        buildDotNetCreateEvent: context.buildDotNetCreateEvent as (jsObject: any, layerId: any, viewId: any) => any,
        calls,
        setStale: (answers: boolean[]): void => {
            staleAnswers = answers.slice();
        }
    };
}

it('re-sends the finished shape when the completing state finds a graphic C# already holds without one', () => {
    const {buildDotNetCreateEvent, calls} = harness();
    const graphic = {uid: 'draw-1'};

    buildDotNetCreateEvent({graphic, state: 'complete', type: 'create'}, 'layer-1', 'view-1');

    assert.equal(calls.refreshed.length, 1, 'the completing state refreshes the graphic C# holds');
    assert.equal(calls.refreshed[0].jsGraphic, graphic, 'the refresh names the JavaScript graphic being tracked');
    assert.equal(calls.refreshed[0].layerId, 'layer-1', 'the refresh targets the layer the event was built for');
    assert.equal(calls.refreshed[0].viewId, 'view-1');
});

it('leaves a completing state alone when C# already holds the current geometry', () => {
    const {buildDotNetCreateEvent, calls, setStale} = harness();
    setStale([false]);

    buildDotNetCreateEvent({graphic: {uid: 'draw-1'}, state: 'complete', type: 'create'}, 'layer-1', 'view-1');

    assert.deepEqual(calls.refreshed, [],
        'a draw whose completion is the first readback C# sees was already sent the finished shape');
});

it('never re-sends at the start or active states, which carry no finished shape', () => {
    const {buildDotNetCreateEvent, calls} = harness();

    buildDotNetCreateEvent({graphic: {uid: 'draw-1'}, state: 'start', type: 'create'}, 'layer-1', 'view-1');
    buildDotNetCreateEvent({graphic: {uid: 'draw-1'}, state: 'active', type: 'create'}, 'layer-1', 'view-1');

    assert.deepEqual(calls.refreshed, [], 'only the completing state carries the finished shape');
});

it('sends nothing when the event carries no graphic to send', () => {
    const {buildDotNetCreateEvent, calls} = harness();

    buildDotNetCreateEvent({state: 'complete', type: 'create'}, 'layer-1', 'view-1');

    assert.deepEqual(calls.refreshed, []);
});

it('returns the generated event untouched, so the handler still receives every field', () => {
    const {buildDotNetCreateEvent, calls} = harness();
    const detail = {graphic: {uid: 'draw-1'}, state: 'complete', tool: 'rectangle', type: 'create'};

    const result = buildDotNetCreateEvent(detail, 'layer-1', 'view-1');

    assert.deepEqual(result, {graphic: {id: 'minted', layerId: 'layer-1'}, state: 'complete'});
    assert.equal(calls.generated.length, 1);
    assert.equal(calls.generated[0].jsObject, detail);
});

it('refreshes the graphic the generated event built, against the layer it resolved for itself', () => {
    const {buildDotNetCreateEvent, calls} = harness();
    const graphic = {uid: 'draw-1', graphicLayerId: 'own-layer'};

    const result = buildDotNetCreateEvent({graphic, state: 'complete', type: 'create'}, 'event-layer', 'view-1');

    assert.equal(calls.refreshed.length, 1);
    assert.equal(calls.refreshed[0].dotNetGraphic, result.graphic,
        'the refresh sends the generated DTO, not a second readback of the graphic');
    assert.equal(calls.refreshed[0].layerId, 'own-layer',
        'the layer the graphic resolved for itself wins over the one the event was built with');
});

it('falls back to the event layer when the built graphic resolved none of its own', () => {
    const {buildDotNetCreateEvent, calls} = harness();

    buildDotNetCreateEvent({graphic: {uid: 'draw-1'}, state: 'complete', type: 'create'}, 'event-layer', 'view-1');

    assert.equal(calls.refreshed[0].layerId, 'event-layer');
});
