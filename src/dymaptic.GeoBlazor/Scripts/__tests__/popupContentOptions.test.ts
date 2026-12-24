import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { describe, it } from 'node:test';
import { runInNewContext } from 'node:vm';

// The popup open option types whose C# `string Content` crosses to ArcGIS as Popup.content.
const optionFiles: string[] = ['viewPopupOpenOptions', 'popupOpenOptions', 'featuresOpenOptions'];

// These tests drive the *generated* builder for each popup open option type, with the real parseJsonOrText it calls.
// The hand-written wrappers that used to intercept `content` before the builder saw it are gone; the
// generated builder is now the thing that must get plain text right, so it is the thing under test here.
// PopupTests.TestOpenPopupShowsPlainStringContent stays the authoritative browser check.
function builderName(fileName: string): string {
    return fileName[0].toUpperCase() + fileName.slice(1);
}

function loadBuilder(fileName: string): any {
    const name: string = builderName(fileName);
    const source: string = readFileSync(new URL(`../${fileName}.gb.ts`, import.meta.url), 'utf8');
    const start: number = source.indexOf(`export function buildJs${name}Generated(`);
    assert.notEqual(start, -1, `${fileName}.gb.ts has no buildJs${name}Generated`);

    // Slice the builder out of the module by matching its braces, so the test runs it without pulling in the whole
    // runtime the generated file imports.
    const open: number = source.indexOf('{', start);
    let depth: number = 0;
    let close: number = open;
    for (; close < source.length; close++) {
        if (source[close] === '{') {
            depth++;
        } else if (source[close] === '}') {
            depth--;
            if (depth === 0) {
                break;
            }
        }
    }

    const body: string = source.slice(start, close + 1).replace('export ', '');
    const geoBlazorSource: string = readFileSync(new URL('../geoBlazor.ts', import.meta.url), 'utf8');
    const helperStart: number = geoBlazorSource.indexOf('export function parseJsonOrText(');
    assert.notEqual(helperStart, -1, 'geoBlazor.ts has no parseJsonOrText');
    const helperEnd: number = geoBlazorSource.indexOf('\n}', helperStart);
    assert.notEqual(helperEnd, -1, 'parseJsonOrText does not close at the start of a line');

    const context: any = {
        Collection: class {
            items: any[];

            constructor(items: any[]) {
                this.items = items;
            }
        },
        arcGisObjectRefs: {},
        jsObjectRefs: {},
        hasValue: (value: unknown): boolean => value !== undefined && value !== null,
        // Stubbed collaborators: this test is about `content`, not about the option types around it.
        buildJsActionBase: (action: any): any => action,
        buildJsGraphic: (graphic: any): any => graphic,
        buildJsPoint: (point: any): any => point
    };
    runInNewContext(
        stripTypeScriptTypes(geoBlazorSource.slice(helperStart, helperEnd + 2).replace('export ', '')), context);
    runInNewContext(stripTypeScriptTypes(body), context);

    return context[`buildJs${name}Generated`];
}

// The C# side calls the root file's builder, not the generated one, so a regression in the forwarder has to fail here
// rather than only in the browser run.
function loadRootForwarder(fileName: string): any {
    const name: string = builderName(fileName);
    const source: string = readFileSync(new URL(`../${fileName}.ts`, import.meta.url), 'utf8');
    const start: number = source.indexOf(`export function buildJs${name}(`);
    assert.notEqual(start, -1, `${fileName}.ts has no buildJs${name}`);
    const open: number = source.indexOf('{', start);
    const end: number = source.indexOf('\n}', open);
    assert.notEqual(end, -1, `${fileName}.ts does not close its builder at the start of a line`);
    const body: string = source.slice(start, end + 2).replace('export ', '');

    const seen: any[] = [];
    const context: any = {
        [`buildJs${name}Generated`]: (...args: any[]): any => {
            seen.push(args);

            return { fromGenerated: true };
        }
    };
    runInNewContext(stripTypeScriptTypes(body), context);

    return { build: context[`buildJs${name}`], seen };
}

for (const fileName of optionFiles) {
    describe(`${fileName}.gb.ts content`, () => {
        const build: any = loadBuilder(fileName);

        // A plain-string popup content is valid ArcGIS
        // input, and the generated builder threw on it at `JSON.parse`.
        it('passes plain-string popup content through as text', () => {
            const options: any = build({
                content: 'Calle Equinoccio N17-143, Quito',
                title: '-0.21489, -78.4922'
            }, null, 'view-id');

            assert.equal(options.content, 'Calle Equinoccio N17-143, Quito');
            assert.equal(options.title, '-0.21489, -78.4922');
        });

        it('still parses popup content sent as a JSON object string', () => {
            const options: any = build({ content: '{"type":"text","text":"Population 1,370,000"}' }, null, 'view-id');

            assert.equal(JSON.stringify(options.content), '{"type":"text","text":"Population 1,370,000"}');
        });

        it('still parses popup content sent as a JSON array string', () => {
            const options: any = build({
                content: '[{"type":"text","text":"one"},{"type":"text","text":"two"}]'
            }, null, 'view-id');

            assert.equal(JSON.stringify(options.content),
                '[{"type":"text","text":"one"},{"type":"text","text":"two"}]');
        });

        it('unwraps text that was JSON-quoted to get through the old parser', () => {
            const options: any = build({ content: '"Calle Equinoccio N17-143"' }, null, 'view-id');

            assert.equal(options.content, 'Calle Equinoccio N17-143');
        });

        it('keeps a numeric-looking string as text instead of parsing it as a number', () => {
            const options: any = build({ content: '1234' }, null, 'view-id');

            assert.equal(options.content, '1234');
        });

        it('reaches that builder through the root forwarder unchanged', () => {
            const { build, seen }: any = loadRootForwarder(fileName);
            const dotNetObject: any = { content: 'Calle Equinoccio N17-143, Quito' };

            const result: any = build(dotNetObject, 'layer-id', 'view-id');

            assert.equal(seen.length, 1, 'the root builder must call the generated builder once');
            assert.deepEqual(seen[0], [dotNetObject, 'layer-id', 'view-id']);
            // Compared as JSON for the same cross-realm reason as above; a forwarder that drops the return
            // statement would hand C# undefined and open the popup with no options at all.
            assert.equal(JSON.stringify(result), '{"fromGenerated":true}', 'the root builder must return the built options');
        });

        it('leaves options without content alone', () => {
            const options: any = build({ title: 'Title only' }, null, 'view-id');

            // Compared as JSON because the builder runs in another realm, so its objects carry a different
            // Object.prototype and deepStrictEqual rejects them as unequal.
            assert.equal(JSON.stringify(options), '{"title":"Title only"}');
        });
    });
}