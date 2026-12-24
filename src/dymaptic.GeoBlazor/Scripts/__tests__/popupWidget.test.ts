import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { it } from 'node:test';
import { runInNewContext } from 'node:vm';

const source: string = readFileSync(new URL('../popupWidget.ts', import.meta.url), 'utf8');
const builder: string = source.slice(source.indexOf('export async function buildJsPopupWidget('))
    .replace('export ', '')
    .replace("await import('./popupWidget.gb')", 'generatedModule')
    .replace("await import('./actionEvent')", 'actionModule');

function createHarness(): any {
    const listeners: Record<string, ((event: any) => Promise<void> | void)[]> = {};
    const calls: any[][] = [];
    const popup: any = {
        addEventListener(name: string, listener: (event: any) => Promise<void> | void): void {
            (listeners[name] ??= []).push(listener);
        }
    };
    const context: any = {
        hasValue: (value: unknown): boolean => value !== null && value !== undefined,
        generatedModule: { buildJsPopupWidgetGenerated: async (): Promise<any> => popup },
        actionModule: { buildDotNetActionEvent: (detail: unknown): unknown => detail },
        generateSerializableJson: (value: unknown): string => JSON.stringify(value),
        buildSerializedEventArgument: (json: string): unknown => ({ json })
    };
    const root: any = {
        dotNetComponentReference: {
            invokeMethodAsync: async (...args: any[]): Promise<void> => { calls.push(args); }
        }
    };

    return { listeners, calls, context, root };
}

for (const listenerFlag of [true, false, undefined]) {
    it(`attaches one popup action listener when the initial handler flag is ${listenerFlag}`, async () => {
        const { listeners, calls, context, root }: any = createHarness();
        root.hasTriggerActionListener = listenerFlag;
        runInNewContext(stripTypeScriptTypes(builder), context);

        await context.buildJsPopupWidget(root, null, 'view-id');
        await context.buildJsPopupWidget(root, null, 'view-id');

        assert.equal(listeners.arcgisTriggerAction.length, 1);
        assert.equal(listeners.arcgisPropertyChange.length, 1);
        await listeners.arcgisTriggerAction[0]({ detail: { action: { id: 'zoom' } } });
        // The action event crosses in the JsEventArgument envelope OnJsTriggerAction takes, never as a bare
        // stream reference, which the handler reads as a null event.
        assert.deepEqual(calls, [['OnJsTriggerAction', { json: JSON.stringify({ action: { id: 'zoom' } }) }]]);
    });
}

it('forwards popup property changes to .NET', async () => {
    const { listeners, calls, context, root }: any = createHarness();
    runInNewContext(stripTypeScriptTypes(builder), context);
    await context.buildJsPopupWidget(root, null, 'view-id');

    await listeners.arcgisPropertyChange[0]({ detail: { name: 'title', value: 'Updated' } });

    assert.deepEqual(calls, [
        ['OnJsPropertyChange', { json: JSON.stringify({ name: 'title', value: 'Updated' }) }]
    ]);
});