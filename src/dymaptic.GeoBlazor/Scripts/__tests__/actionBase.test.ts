import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { it } from 'node:test';
import { runInNewContext } from 'node:vm';

// actionBase.gb dispatches to ArcGIS action classes, which a Node test cannot load, so the hand-written root
// runs against a stub of the generated dispatcher.
function loadBuilder(): any {
    const source: string = readFileSync(new URL('../actionBase.ts', import.meta.url), 'utf8')
        .replace(/^import .*$/gm, '')
        .replace(/^export /gm, '');
    const passed: any[] = [];
    const context: any = {
        hasValue: (value: unknown): boolean => value !== undefined && value !== null,
        buildJsActionBaseGenerated: (value: any): any => {
            passed.push(value);
            return { marker: value?.geoBlazorClassName };
        },
        buildDotNetActionBaseGenerated: (value: any): any => value
    };
    runInNewContext(stripTypeScriptTypes(source), context);
    return { buildJsActionBase: context.buildJsActionBase, passed };
}

it('marks a decoded button record with the ActionButton class name', () => {
    const { buildJsActionBase, passed } = loadBuilder();
    const record: any = { type: 'button', actionId: 'test-1', title: 'Click to Add to List' };

    const result: any = buildJsActionBase(record);

    assert.equal(passed.length, 1);
    assert.equal(passed[0].geoBlazorClassName, 'ActionButton');
    assert.equal(record.geoBlazorClassName, undefined);
    assert.equal(result.marker, 'ActionButton');
});

it('marks a decoded toggle record with the ActionToggle class name', () => {
    const { buildJsActionBase, passed } = loadBuilder();
    const record: any = { type: 'toggle', actionId: 'toggle-1' };

    const result: any = buildJsActionBase(record);

    assert.equal(passed[0].geoBlazorClassName, 'ActionToggle');
    assert.equal(record.geoBlazorClassName, undefined);
    assert.equal(result.marker, 'ActionToggle');
});

it('keeps a marker the record already carries', () => {
    const { buildJsActionBase } = loadBuilder();
    const record: any = { geoBlazorClassName: 'ActionButton', type: 'toggle' };

    const result: any = buildJsActionBase(record);

    assert.equal(record.geoBlazorClassName, 'ActionButton');
    assert.equal(result.marker, 'ActionButton');
});

it('leaves an unknown action type unmarked for the generated fall-through', () => {
    const { buildJsActionBase } = loadBuilder();
    const record: any = { type: 'unknown' };

    const result: any = buildJsActionBase(record);

    assert.equal(record.geoBlazorClassName, undefined);
    assert.equal(result.marker, undefined);
});

it('passes null through to the generated builder', () => {
    const { buildJsActionBase, passed } = loadBuilder();

    const result: any = buildJsActionBase(null);

    assert.equal(result.marker, undefined);
    assert.deepEqual(passed, [null]);
});
