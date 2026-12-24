import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { it } from 'node:test';
import { runInNewContext } from 'node:vm';

// ArcGIS appends a LayerList item panel's content element inside the layer list's shadow root, which is
// where Blazor's document-level `change` delegation stops working. Both the relay and the
// panel builder that installs it run for real here, against a small DOM double that keeps the two
// behaviors that matter: `Event.target` is a prototype getter over the retargeted value, and a shadow
// root is a boundary that a non-composed event does not cross.

type Listener = { type: string, handler: (event: object) => void, capture: boolean };

type ElementDouble = {
    tagName: string;
    listeners: Listener[];
    dispatched: object[];
    addEventListener: (type: string, handler: (event: object) => void, capture: boolean) => void;
    dispatchEvent: (event: object) => void;
    getRootNode: () => object;
};

// The sandbox's classes are spread onto the context, so `context.Element` and the `instanceof` checks
// inside the relay both resolve to these.
function createDom(): any {
    class Node {
        root: object = {};
        listeners: Listener[] = [];
        dispatched: object[] = [];

        constructor(root: object) {
            this.root = root;
        }

        addEventListener(type: string, handler: (event: object) => void, capture: boolean = false): void {
            this.listeners.push({ type, handler, capture });
        }

        dispatchEvent(event: object): void {
            this.dispatched.push(event);
        }

        getRootNode(): object {
            return this.root;
        }
    }

    class Element extends Node {
        tagName: string;

        constructor(root: object, tagName: string = 'DIV') {
            super(root);
            this.tagName = tagName;
        }
    }

    class ShadowRoot extends Node {
    }

    class Document {
    }

    class Event {
        type: string;
        bubbles: boolean;
        composed: boolean;
        retargetedTarget: object | null = null;
        currentTarget: object | null = null;

        constructor(type: string, init: { bubbles?: boolean, composed?: boolean } = {}) {
            this.type = type;
            this.bubbles = init.bubbles ?? false;
            this.composed = init.composed ?? false;
        }

        // Mirrors the browser: this is what a listener outside the shadow root reads unless something
        // writes its own `target`.
        get target(): object | null {
            return this.retargetedTarget;
        }

        composedPath(): object[] {
            return [];
        }
    }

    return { Node, Element, ShadowRoot, Document, Event };
}

function loadRelayAndBuilder(): any {
    const context: any = {
        ...createDom(),
        containers: {},
        hasValue: (value: unknown): boolean => value !== undefined && value !== null
    };

    const relaySource: string = readFileSync(new URL('../shadowRootEvents.ts', import.meta.url), 'utf8')
        .replace(/\r\n/g, '\n')
        .replace(/^import .*$/gm, '')
        .replace('export ', '');
    runInNewContext(stripTypeScriptTypes(relaySource), context);

    // buildJsListItemPanelWidget is the hand-written half of the panel builder; its generated half is a
    // double. The relay the builder installs is the real one evaluated above, so a wiring change cannot
    // pass by stubbing the relay out.
    const builderSource: string = readFileSync(new URL('../listItemPanelWidget.ts', import.meta.url), 'utf8')
        .replace(/\r\n/g, '\n');
    const start: number = builderSource.indexOf('// A container element is offered to every item');
    const builder: string = builderSource.slice(start)
        .replace('export ', '')
        .replace(/await import\('([^']+)'\)/g, (_match: string, path: string): string => `modules['${path}']`);
    context.document = {
        getElementById: (id: string): ElementDouble => context.containers[id],
        querySelector: (selector: string): ElementDouble | null => context.referenced?.[selector] ?? null
    };
    context.modules = {
        './listItemPanelWidget.gb': {
            buildJsListItemPanelWidgetGenerated: async (): Promise<object> => ({})
        }
    };
    runInNewContext(stripTypeScriptTypes(builder), context);

    return context;
}

async function buildPanelOverShadowRoot(context: any): Promise<{
    container: ElementDouble, control: ElementDouble, shadowRoot: any, host: ElementDouble
}> {
    const documentRoot: any = new context.Document({});
    const shadowRoot: any = new context.ShadowRoot({});
    // The shadow host is an element in the document tree, which is what the browser retargets to. Retargeting
    // never yields the ShadowRoot object itself.
    const host: ElementDouble = new context.Element(documentRoot, 'ARCGIS-LAYER-LIST');
    const container: ElementDouble = new context.Element(shadowRoot);
    const control: ElementDouble = new context.Element(shadowRoot, 'SELECT');
    context.containers['rendererDiv'] = container;
    await context.buildJsListItemPanelWidget({ containerId: 'rendererDiv' }, null, null);

    return { container, control, shadowRoot, host };
}

function listenerFor(container: ElementDouble, type: string): (event: object) => void {
    return container.listeners.find((listener) => listener.type === type)!.handler;
}

// Delivers an event to the container the way the capture phase does, with `currentTarget` naming the
// listener's own element, which is what the relay reads to find the boundary it belongs to.
function deliver(container: ElementDouble, type: string, event: object): void {
    (event as { currentTarget: object | null }).currentTarget = container;
    listenerFor(container, type)(event);
}

// A `change` event as a listener inside the shadow root receives it: the path still names the control,
// but `target` has been retargeted to the shadow host.
function changeEvent(context: any, path: object[], retargeted: object): any {
    const event: any = new context.Event('change', { bubbles: true, composed: false });
    event.composedPath = (): object[] => path;
    event.retargetedTarget = retargeted;

    return event;
}

it('re-dispatches a panel change event as composed, with the control as its target', async () => {
    const context: any = loadRelayAndBuilder();
    const { container, control, shadowRoot, host } = await buildPanelOverShadowRoot(context);

    const event: any = changeEvent(context, [control, container, shadowRoot, host], host);
    deliver(container, 'change', event);

    assert.equal(control.dispatched.length, 1, 'a non-composed change must be re-dispatched to cross the boundary');
    const relayed: any = control.dispatched[0];
    assert.equal(relayed.type, 'change');
    assert.equal(relayed.composed, true, 'the copy must be composed or it never reaches Blazor');
    assert.equal(relayed.bubbles, true);
    assert.equal(relayed.target, control, 'Blazor reads the value from event.target');
});

it('keeps a composed input event and gives the control as its target', async () => {
    const context: any = loadRelayAndBuilder();
    const { container, control, shadowRoot, host } = await buildPanelOverShadowRoot(context);

    const event: any = new context.Event('input', { bubbles: true, composed: true });
    event.composedPath = (): object[] => [control, container, shadowRoot, host];
    event.retargetedTarget = host;
    deliver(container, 'input', event);

    assert.equal(control.dispatched.length, 0,
        'a composed input already reaches Blazor in the bubble phase; relaying would fire it twice');
    assert.equal(event.target, control, 'retargeting must not hand Blazor the shadow host');
});

it('leaves an event that is still in the document tree alone', async () => {
    const context: any = loadRelayAndBuilder();
    const container: ElementDouble = new context.Element(new context.Document());
    context.containers['rendererDiv'] = container;
    await context.buildJsListItemPanelWidget({ containerId: 'rendererDiv' }, null, null);

    const control: ElementDouble = new context.Element(container.getRootNode(), 'SELECT');
    // Nothing is retargeted in the document tree, so a listener here reads the control itself; this element
    // only stands in for the value `target` holds, to prove the relay left it alone.
    const untouched: ElementDouble = new context.Element(container.getRootNode(), 'DIV');
    const event: any = changeEvent(context, [control, container, untouched], untouched);
    deliver(container, 'change', event);

    assert.equal(control.dispatched.length, 0, 'no shadow boundary means Blazor already sees the event intact');
    assert.equal(event.target, untouched, 'the document-tree event must not be rewritten');
});

it('wires one relay per container however often the panel is rebuilt', async () => {
    const context: any = loadRelayAndBuilder();
    const { container } = await buildPanelOverShadowRoot(context);

    context.relayEventsAcrossShadowBoundary(container);
    await context.buildJsListItemPanelWidget({ containerId: 'rendererDiv' }, null, null);

    assert.equal(container.listeners.length, 2, 'one change and one input listener, not four');
    assert.deepEqual(container.listeners.map((listener) => listener.capture), [true, true],
        'capture is what puts the relay ahead of every other listener and survives stopPropagation');
});

it('wires the element channel of the panel content union too', async () => {
    const context: any = loadRelayAndBuilder();
    const shadowRoot: any = new context.ShadowRoot({});
    const element: ElementDouble = new context.Element(shadowRoot, 'DIV');

    await context.buildJsListItemPanelWidget({ content: [element] }, null, null);

    assert.deepEqual(element.listeners.map((listener) => listener.type), ['change', 'input'],
        'markup content is moved into the same shadow root as the container channel');
});

it('does not relay the copy it dispatched itself', async () => {
    const context: any = loadRelayAndBuilder();
    const { container, control, shadowRoot, host } = await buildPanelOverShadowRoot(context);
    deliver(container, 'change', changeEvent(context, [control, container, shadowRoot, host], host));
    // The copy bubbles through the panel content again, so the capture listener sees it a second time.
    const copy: object = control.dispatched[0];
    assert.equal(control.dispatched.length, 1, 'the first delivery must produce exactly one copy');

    deliver(container, 'change', copy);

    assert.equal(control.dispatched.length, 1, 'a relayed copy must not start another round');
});

it('names the control as the target however deep in the panel shadow tree it sits', async () => {
    const context: any = loadRelayAndBuilder();
    const { container, shadowRoot, host } = await buildPanelOverShadowRoot(context);
    // ArcGIS nests the panel's own wrappers, so the control need not be a direct child of the content
    // element. It is still in the same shadow tree, and the innermost element is what carries the value.
    const nested: ElementDouble = new context.Element(container.getRootNode(), 'SELECT');

    deliver(container, 'change', changeEvent(context, [nested, container, shadowRoot, host], host));

    assert.equal(nested.dispatched.length, 1);
    assert.equal((nested.dispatched[0] as any).target, nested, 'the innermost element owns the value');
});

it("leaves an event alone when it comes from a nested component's own shadow root", async () => {
    const context: any = loadRelayAndBuilder();
    const { container } = await buildPanelOverShadowRoot(context);
    // A calcite or arcgis element inside the panel renders its own shadow root. The DOM has already
    // retargeted an event from in there to the component's host, which is the element Blazor rendered and
    // the one whose value C# expects. Reaching past it would expose the component's private tree to every
    // later listener, including the component's own.
    const innerRoot: any = new context.ShadowRoot({});
    const inner: ElementDouble = new context.Element(innerRoot, 'INPUT');
    const host: ElementDouble = new context.Element(container.getRootNode(), 'CALCITE-INPUT');

    const event: any = new context.Event('input', { bubbles: true, composed: true });
    event.composedPath = (): object[] => [inner, innerRoot, host, container];
    event.retargetedTarget = host;
    deliver(container, 'input', event);

    assert.equal(inner.dispatched.length, 0, 'the component must not be re-dispatched its own event');
    assert.equal(event.target, host, 'the component host stays the target outside the component');
});

it('relays a composed event that does not bubble, which delegation cannot see either', async () => {
    const context: any = loadRelayAndBuilder();
    const { container, control, shadowRoot, host } = await buildPanelOverShadowRoot(context);

    const event: any = new context.Event('input', { bubbles: false, composed: true });
    event.composedPath = (): object[] => [control, container, shadowRoot, host];
    event.retargetedTarget = host;
    deliver(container, 'input', event);

    assert.equal(control.dispatched.length, 1, 'a non-bubbling event never reaches the document listener');
    assert.equal((control.dispatched[0] as any).bubbles, true);
    assert.equal((control.dispatched[0] as any).target, control);
});

it('copies a composed change and gives the control as its target', async () => {
    const context: any = loadRelayAndBuilder();
    const { container, control, shadowRoot, host } = await buildPanelOverShadowRoot(context);

    // Blazor's `change` listener is on the document in the capture phase, so it reads the retargeted target
    // before the container's own capture listener runs. Patching here is too late for C#; only a copy
    // dispatched from the control carries the value. The handler runs twice for this shape, and this test
    // pins that the second, correct delivery exists.
    const event: any = new context.Event('change', { bubbles: false, composed: true });
    event.composedPath = (): object[] => [control, container, shadowRoot, host];
    event.retargetedTarget = host;
    deliver(container, 'change', event);

    assert.equal(control.dispatched.length, 1, 'without the copy C# sees the shadow host and a null value');
    assert.equal((control.dispatched[0] as any).target, control);
    assert.equal((control.dispatched[0] as any).composed, true);
});

it('wires the element reference the panel receives by its Blazor attribute', async () => {
    const context: any = loadRelayAndBuilder();
    const shadowRoot: any = new context.ShadowRoot({});
    const element: ElementDouble = new context.Element(shadowRoot, 'DIV');
    context.referenced = { '[_bl_abc123]': element };

    await context.buildJsListItemPanelWidget({ content: [{ gb_element_ref_id: 'abc123' }] }, null, null);

    assert.deepEqual(element.listeners.map((listener) => listener.type), ['change', 'input'],
        'an element reference is moved into the same shadow root and needs the same relay');
});

it('ignores a value event with no element origin instead of throwing', async () => {
    const context: any = loadRelayAndBuilder();
    const { container } = await buildPanelOverShadowRoot(context);

    const event: any = new context.Event('change', { bubbles: true, composed: false });
    event.composedPath = (): object[] => [];

    assert.doesNotThrow(() => deliver(container, 'change', event), 'a stray event must not break the panel');
});
