import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { it } from 'node:test';
import { runInNewContext } from 'node:vm';

// featureContent.ts is hand-written, and it cannot be imported here: its generated half reaches @arcgis/core
// through iContent. The builder is sliced out of the root file and run against a stub of the generated module,
// the way customBuilderInputs.test.ts does.
function loadBuilder(file: string, name: string, result: any): any {
    const source: string = readFileSync(new URL(`../${file}.ts`, import.meta.url), 'utf8');
    const start: number = source.indexOf(`export async function buildJs${name}(`);
    const end: number = source.indexOf('export ', start + 1);
    const builder: string = source.slice(start, end < 0 ? undefined : end)
        .replace('export ', '')
        .replace(/await import\('([^']+)'\)/g, (_match: string, path: string): string => `modules['${path}']`);
    const context: any = {
        modules: {
            [`./${file}.gb`]: { [`buildJs${name}Generated`]: async (): Promise<any> => result }
        }
    };
    runInNewContext(stripTypeScriptTypes(builder), context);

    return context[`buildJs${name}`];
}

it('resolves a content collection holding a CustomContent promise', async () => {
    // buildJsCustomContent is async, so the generated builder's synchronous map leaves a pending Promise where
    // ArcGIS wants a content element. ArcGIS rejects the Promise and the popup renders nothing.
    const customContent: Promise<object> = Promise.resolve({ type: 'custom' });
    const generated: any = { featureContentContentCollection: [customContent] };
    const build: any = loadBuilder('featureContent', 'FeatureContent', generated);

    const built: any = await build({ featureContentContentCollection: [{ type: 'custom' }] }, 'layer-id', 'view-id');

    // the stub's objects belong to this realm, the awaited ones to the sandbox's, so compare fields rather
    // than prototypes
    assert.equal(built.featureContentContentCollection.length, 1);
    assert.equal(built.featureContentContentCollection[0].type, 'custom',
        'the content collection must reach ArcGIS resolved, not holding a promise');
    assert.equal(built.featureContentContentCollection[0].then, undefined,
        'a promise left in the collection is rejected by ArcGIS as an invalid content element');
});

it('leaves a FeatureContent that carries no content collection untouched', async () => {
    const build: any = loadBuilder('featureContent', 'FeatureContent', { featureContentString: 'hello' });

    const built: any = await build({ featureContentString: 'hello' }, null, null);

    assert.equal(built.featureContentString, 'hello');
});
