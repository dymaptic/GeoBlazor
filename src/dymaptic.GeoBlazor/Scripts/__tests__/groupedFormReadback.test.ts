import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {it} from 'node:test';
import {runInNewContext} from 'node:vm';

// A grouped FeatureForm froze the tab because the readbacks of GroupInput (it reads `inputs`) and the four
// input types (each read `group`) recursed through each other. Every hop awaited, so the
// loop flooded the microtask queue and the page stopped answering with no error to show.
//
// The generator now leaves `group` out of the readback for FieldInput, FeatureFormTextElementInput,
// RelationshipInput and UtilityNetworkAssociationInput. That means a read-back input carries no Group: the public
// Group property and GetGroup() are unchanged, but a caller that only has the deserialized snapshot has to hold
// the live component to reach the parent group.
//
// These tests run the real generated builder over a cyclic graph, so a regenerated file that reads `group` again
// fails here instead of freezing a page. Both cyclic cases bound their hop count: without it a regression would
// exhaust the stack or hang the test run rather than fail it.

function generatedBuilder(file: string, name: string): string {
    const source: string = readFileSync(new URL(`../${file}.ts`, import.meta.url), 'utf8');
    const start: number = source.indexOf(`export async function buildDotNet${name}Generated(`);
    assert.notEqual(start, -1, `${file} has no buildDotNet${name}Generated`);

    let depth: number = 0;

    for (let i: number = source.indexOf('{', start); i < source.length; i++) {
        if (source[i] === '{') {
            depth++;
        } else if (source[i] === '}' && --depth === 0) {
            return source.slice(start, i + 1);
        }
    }

    throw new Error(`${file} has no closing brace for buildDotNet${name}Generated`);
}

// The generated builders reach their helpers as module-scope names and their sibling builders through a lazy
// import, so the harness renames the import to a lookup in the module map and runs the real body in a context
// that supplies the helpers.
function loadReadback(file: string, name: string, modules: any): any {
    const body: string = generatedBuilder(file, name)
        .replace('export async function', 'async function')
        .replace(/await import\('([^']+)'\)/g, (_match: string, path: string): string => `modules['${path}']`);

    const context: any = {
        hasValue: (value: unknown): boolean => value !== undefined && value !== null,
        isGeneratedObjectLive: (): boolean => true,
        removeCircularReferences: (value: unknown): unknown => value,
        buildDotNetField: (value: unknown): unknown => value,
        resolveGeoBlazorId: async (value: any): Promise<string | null> => value?.id ?? null,
        modules,
        callback: null
    };

    context.callback = runInNewContext(stripTypeScriptTypes(`(${body})`), context);

    return context.callback;
}

function cyclicGroupedForm(): any {
    const group: any = {type: 'group', id: 'group-1', label: 'Inspection', inputs: []};
    const field: any = {type: 'field', name: 'inspector', group};
    group.inputs.push(field);

    return {group, field};
}

type Readback = (jsObject: any, layerId: string | null, viewId: string | null) => Promise<any>;

it('reads a grouped form back without following the input-to-group link', async (): Promise<void> => {
    const {group, field} = cyclicGroupedForm();
    let hops: number = 0;
    const references: any = {};

    // The group's own readback, which the FieldInput module imports. It reads `inputs` back, which is the half of
    // the cycle that legitimately stays, and dispatches each input to the real FieldInput builder under test.
    const readGroup: Readback = async (jsObject: any, layerId: string | null, viewId: string | null): Promise<any> => {
        hops++;
        assert.ok(hops < 20, 'the group readback did not terminate, so an input still reads its group back');
        const result: any = {id: jsObject.id};

        if (jsObject.inputs) {
            result.inputs = await Promise.all(jsObject.inputs.map((input: any): Promise<any> =>
                references.buildDotNetFieldInput(input, layerId, viewId)));
        }

        return result;
    };

    const modules: any = {
        './groupInput': {buildDotNetGroupInput: readGroup}
    };

    const buildDotNetFieldInput: any = loadReadback('fieldInput.gb', 'FieldInput', modules);
    references.buildDotNetFieldInput = buildDotNetFieldInput;

    const readBack: any = await buildDotNetFieldInput(field, null, null);

    assert.equal(hops, 0, 'the input readback never reaches its group any more');
    assert.equal(readBack.name, 'inspector');
    assert.equal(Object.hasOwn(readBack, 'group'), false, 'the input snapshot no longer carries its group');
    assert.equal(group.inputs.length, 1, 'the graph under test is unchanged');
});

it('still reads the group back as a tree, so the form can render', async (): Promise<void> => {
    const {group, field} = cyclicGroupedForm();
    const references: any = {};
    let hops: number = 0;
    const readGroup: Readback = async (jsObject: any, layerId: string | null, viewId: string | null): Promise<any> => {
        hops++;
        assert.ok(hops < 20, 'the group readback did not terminate, so an input still reads its group back');
        const result: any = {id: jsObject.id, label: jsObject.label};

        if (jsObject.inputs) {
            result.inputs = await Promise.all(jsObject.inputs.map((input: any): Promise<any> =>
                references.buildDotNetFieldInput(input, layerId, viewId)));
        }

        return result;
    };

    const modules: any = {
        './groupInput': {buildDotNetGroupInput: readGroup}
    };

    references.buildDotNetFieldInput = loadReadback('fieldInput.gb', 'FieldInput', modules);

    const readBack: any = await readGroup(group, null, null);

    assert.equal(readBack.id, 'group-1');
    assert.equal(readBack.label, 'Inspection');
    assert.equal(readBack.inputs.length, 1);
    assert.equal(readBack.inputs[0].name, 'inspector');
    assert.equal(Object.hasOwn(readBack.inputs[0], 'group'), false);
    assert.equal(field.group, group, 'the original object still points back at its group');
});

it('keeps the readback one-way in every input builder', (): void => {
    const inputs: string[] = ['fieldInput', 'featureFormTextElementInput', 'relationshipInput',
        'utilityNetworkAssociationInput'];

    for (const input of inputs) {
        const source: string = readFileSync(new URL(`../${input}.gb.ts`, import.meta.url), 'utf8');
        assert.ok(!source.includes('jsObject.group'),
            `${input}.gb.ts reads jsObject.group back again; regenerate with the #1176 rule`
            + ' and check the rule is still in CustomGenerationRules.json');
    }
});
