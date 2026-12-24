import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {it} from 'node:test';
import {runInNewContext} from 'node:vm';

// Run the real SketchWidgetWrapper.resyncLayer from sketchWidget.ts against doubles. ArcGIS raises redo while a create
// drag is still running, before the new graphic is in the layer. C# registered that graphic at the draw's start state,
// so pruning C# down to the layer's contents dropped it, and the page's create handler could then read Graphics
// without the shape it had just drawn.
const source: string = readFileSync(new URL('../sketchWidget.ts', import.meta.url), 'utf8');

function extractMethod(name: string): string {
    const start: number = source.indexOf(`private ${name}(`);
    assert.notEqual(start, -1, `${name} is still declared in sketchWidget.ts`);

    // Walk braces from the body, past the parameter list, so the slice ends at the method's own closing brace.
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

    return source.slice(start, index);
}

function harness(widget: any) {
    const pruned: string[][] = [];
    const context: any = {
        hasValue: (value: any): boolean => value !== undefined && value !== null,
        toArray: (value: any): any[] => value === undefined || value === null ? [] : Array.from(value),
        buildDotNetGraphic: (graphic: any): any => ({id: graphic.gbId}),
        lookupGraphicId: (graphic: any): string | null => graphic.gbId ?? null,
        notifyGraphicsFromJs: (): boolean => true,
        recordReportedGeometry: (): void => {},
        pruneGraphicsFromJs: (ids: string[]): void => {
            pruned.push(Array.from(ids));
        }
    };

    const classSource = stripTypeScriptTypes(`class Wrapper {
        widget: any; viewId: string; targetLayerId: string;
        ${extractMethod('resyncLayer')}
    }`);
    runInNewContext(`${classSource}\nthis.Wrapper = Wrapper;`, context);

    const wrapper = new context.Wrapper();
    wrapper.widget = widget;
    wrapper.viewId = 'view-1';
    wrapper.targetLayerId = 'layer-1';

    return {resync: (): void => wrapper.resyncLayer(), pruned};
}

it('keeps the graphic a create in progress is drawing when a redo resyncs the layer', () => {
    const drawn = {gbId: 'drawn'};
    const creating = {gbId: 'creating'};
    const {resync, pruned} = harness({layer: {graphics: [drawn]}, createGraphic: creating});

    resync();

    assert.equal(pruned.length, 1);
    assert.deepEqual([...pruned[0]].sort(), ['creating', 'drawn']);
});

it('prunes to the layer contents when no create is in progress', () => {
    const drawn = {gbId: 'drawn'};
    const {resync, pruned} = harness({layer: {graphics: [drawn]}, createGraphic: null});

    resync();

    assert.deepEqual(pruned, [['drawn']]);
});

it('names a created graphic once when it is already in the layer', () => {
    const drawn = {gbId: 'drawn'};
    const {resync, pruned} = harness({layer: {graphics: [drawn]}, createGraphic: drawn});

    resync();

    assert.deepEqual(pruned, [['drawn']]);
});

it('keeps nothing extra for a create graphic C# was never told about', () => {
    const drawn = {gbId: 'drawn'};
    const {resync, pruned} = harness({layer: {graphics: [drawn]}, createGraphic: {}});

    resync();

    assert.deepEqual(pruned, [['drawn']]);
});
