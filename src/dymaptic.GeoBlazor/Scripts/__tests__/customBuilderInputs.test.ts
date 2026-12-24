import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { it } from 'node:test';
import { runInNewContext } from 'node:vm';

function loadBuilder(file: string, name: string, result: any, dependencies: any = {}): any {
    const source: string = readFileSync(new URL(`../${file}.ts`, import.meta.url), 'utf8');
    const start: number = source.indexOf(`export async function buildJs${name}(`);
    const end: number = source.indexOf('export ', start + 1);
    const builder: string = source.slice(start, end < 0 ? undefined : end)
        .replace('export ', '')
        .replace(/await import\('([^']+)'\)/g, (_match: string, path: string): string => `modules['${path}']`);
    const context: any = {
        hasValue: (value: unknown): boolean => value !== undefined && value !== null,
        modules: {
            [`./${file}.gb`]: { [`buildJs${name}Generated`]: async (): Promise<any> => result },
            ...dependencies
        }
    };
    runInNewContext(stripTypeScriptTypes(builder), context);
    return context[`buildJs${name}`];
}

it('converts current popup content with the layer and view context', async () => {
    const result: any = {};
    const calls: any[][] = [];
    const converted: object = { converted: true };
    const build: any = loadBuilder('popupViewModel', 'PopupViewModel', result, {
        './featuresContent': {
            buildJsFeaturesContent: async (...args: any[]): Promise<object> => { calls.push(args); return converted; }
        }
    });
    const content: object = { type: 'text', text: 'hello' };
    await build({ content }, 'layer-id', 'view-id');
    assert.equal(result.content, converted);
    assert.deepEqual(calls, [[content, 'layer-id', 'view-id']]);
});

it('keeps legacy popup content overrides after converting current content', async () => {
    const result: any = {};
    const build: any = loadBuilder('popupViewModel', 'PopupViewModel', result, {
        './featuresContent': { buildJsFeaturesContent: async (): Promise<object> => ({ converted: true }) }
    });
    await build({ content: {}, stringContent: 'override' }, null, null);
    assert.equal(result.content, 'override');
});

it('copies the current portal basemap query dictionary', async () => {
    const result: any = {};
    const build: any = loadBuilder('portalBasemapsSource', 'PortalBasemapsSource', result);
    const query: object = { title: 'World', sortField: 'title' };
    await build({ query }, null, null);
    assert.equal(result.query, query);
});

it('keeps legacy portal query precedence', async () => {
    const result: any = {};
    const build: any = loadBuilder('portalBasemapsSource', 'PortalBasemapsSource', result);
    await build({ query: { title: 'World' }, queryString: 'owner:esri', queryParams: {} }, null, null);
    assert.equal(result.query, 'owner:esri');
});
