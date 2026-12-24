import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { it } from 'node:test';
import { runInNewContext } from 'node:vm';

// customContent.ts cannot be imported here: its generated half constructs an @arcgis/core CustomContent. The
// hand-written builder is sliced out of the root and run against stubs, the way customBuilderInputs.test.ts
// does. buildJsCustomContent is the last export in the file, so the slice carries readCreatorArms, getContentRef,
// and resolveWidget with it.
function loadCustomContentBuilder(): { build: any, context: any } {
    const source: string = readFileSync(new URL('../customContent.ts', import.meta.url), 'utf8');
    const start: number = source.indexOf('export async function buildJsCustomContent(');
    const body: string = source.slice(start)
        .replace('export ', '')
        .replace(/await import\('([^']+)'\)/g, (_match: string, path: string): string => `modules['${path}']`);
    const context: any = {
        hasValue: (value: unknown): boolean => value !== undefined && value !== null,
        resolveRelativeUrls: (text: string): string => `resolved:${text}`,
        arcGisObjectRefs: {},
        dotNetRefs: {},
        document: {
            querySelector: (selector: string): object => ({ found: selector }),
            getElementById: (id: string): object => ({ elementId: id })
        },
        modules: {
            './customContent.gb': { buildJsCustomContentGenerated: async (): Promise<object> => ({}) },
            './popupTemplateCreatorEvent': {
                // the transport envelope the real helper builds: the projected event as text or a stream
                buildSerializedPopupTemplateCreatorEvent: (event: any): object =>
                    ({ json: JSON.stringify({ graphic: event?.graphic ?? null }) })
            }
        }
    };
    runInNewContext(stripTypeScriptTypes(body), context);

    return { build: context.buildJsCustomContent, context };
}

it('routes a widget creator that arrived as a protobuf record', async () => {
    const { build, context } = loadCustomContentBuilder();
    const widget: object = { widget: true };
    context.arcGisObjectRefs['widget-1'] = widget;

    const built: any = await build({ id: 'content-1', creator: { widgetId: 'widget-1' } }, 'layer', 'view');

    assert.equal(built.creator, widget, 'a declared <Widget> child must reach ArcGIS as the widget itself');
});

it('routes a string creator that arrived as a protobuf record', async () => {
    const { build } = loadCustomContentBuilder();

    const built: any = await build({ id: 'content-1', creator: { contentString: '<b>hi</b>' } }, null, null);

    assert.equal(built.creator, 'resolved:<b>hi</b>');
});

it('routes an element reference creator that arrived as a protobuf record', async () => {
    const { build } = loadCustomContentBuilder();

    const built: any = await build({ id: 'content-1', creator: { elementReferenceId: 'element-1' } }, null, null);

    assert.deepEqual(built.creator, { found: '[_bl_element-1]' });
});

it('routes a function creator through the view when the record carries no .NET reference', async () => {
    const { build, context } = loadCustomContentBuilder();
    const calls: any[][] = [];
    const contentRef: any = {
        invokeMethodAsync: async (method: string, argument: any): Promise<string> => {
            calls.push([method, argument]);

            return 'A trail';
        }
    };
    context.dotNetRefs['view-1'] = {
        invokeMethodAsync: async (method: string, contentId: string): Promise<any> => {
            calls.push([method, contentId]);

            return contentRef;
        }
    };
    context.arcGisObjectRefs['view-1'] = { id: 'view-1' };

    const built: any = await build({ id: 'content-2', creator: { hasContentFunction: true } }, 'layer-1', 'view-1');
    const creator: any = await built.creator({ graphic: { id: 'graphic-1' } });

    assert.equal(typeof built.creator, 'function', 'ArcGIS calls the creator itself, so it must be a function');
    assert.deepEqual(calls, [
        ['GetDotNetPopupContentObjectReference', 'content-2'],
        ['OnJsCreatorFunction', { json: '{"graphic":{"id":"graphic-1"}}' }]
    ]);
    assert.equal(creator, 'resolved:A trail', 'a created string keeps relative URLs pointing at the right host');
});

it('still routes the JSON path function arm through the component reference it carries', async () => {
    const { build } = loadCustomContentBuilder();
    const calls: any[][] = [];
    const componentRef: any = {
        invokeMethodAsync: async (method: string): Promise<string> => {
            calls.push([method]);

            return 'A trail';
        }
    };

    const built: any = await build(
        { id: 'content-3', creator: true, dotNetComponentReference: componentRef }, null, 'view-1');

    await built.creator({ graphic: null });

    assert.deepEqual(calls, [['OnJsCreatorFunction']],
        'the JSON path must not ask the view for a reference it already carries');
});

// buildDotNetCustomContent is the first export, so the slice up to buildJsCustomContent carries it. The generated
// half is replaced by a stub that writes the empty creator object the real one writes for a function creator.
function loadDotNetBuilder(generated: (jsObject: any) => any): (jsObject: any) => any {
    const source: string = readFileSync(new URL('../customContent.ts', import.meta.url), 'utf8');
    const start: number = source.indexOf('export function buildDotNetCustomContent(');
    const end: number = source.indexOf('export async function buildJsCustomContent(');
    const body: string = source.slice(start, end).replace('export ', '');
    const context: any = {
        hasValue: (value: unknown): boolean => value !== undefined && value !== null,
        buildDotNetCustomContentGenerated: generated
    };
    runInNewContext(stripTypeScriptTypes(body), context);

    return context.buildDotNetCustomContent;
}

it('leaves an empty creator object off the wire so .NET never tries the function arm', () => {
    const build = loadDotNetBuilder((): any => ({ creator: {}, type: 'custom', id: 'content-1' }));

    assert.deepEqual(build({}), { type: 'custom', id: 'content-1' });
});

it('keeps a creator that carries a string arm', () => {
    const build = loadDotNetBuilder((): any =>
        ({ creator: { popupTemplateContentCreatorString: '<b>hi</b>' }, type: 'custom' }));

    assert.deepEqual(build({}), { creator: { popupTemplateContentCreatorString: '<b>hi</b>' }, type: 'custom' });
});
