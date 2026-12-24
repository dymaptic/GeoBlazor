// Content that the library hands to an ArcGIS widget is often relocated into that widget's shadow root.
// A LayerList item panel does exactly that: ArcGIS appends the panel content element inside
// `arcgis-layer-list`'s shadow tree, so the controls Blazor rendered now live across a shadow boundary from
// Blazor's own event delegation.
//
// Blazor listens for `change` and `input` at the document and finds the handler by walking the event's
// composed path. Two things break across a shadow boundary. A native `change` event is not composed, so it
// never crosses and its handler never runs. A composed event does cross, but the DOM retargets it, so
// `event.target` reads as the shadow host instead of the control, and Blazor's argument creation reads the
// host's `value`/`checked` -- which is how a select or a checkbox arrives as `ChangeEventArgs.Value == null`.
//
// `relayEventsAcrossShadowBoundary` restores both halves for one container element:
//  - where that is enough, the event's `target` is written as the real origin, so argument creation reads the
//    control's value;
//  - where it is not, the event is re-dispatched from the control as a composed, bubbling copy.
// `target` is a getter on `Event.prototype` over the browser's retargeted value, so an own data property
// shadows it for every listener that reads the event afterwards.
//
// The copy is dispatched from the origin, not from the container, because Blazor locates the handler by
// walking the composed path and the control has to be on it. A consequence worth knowing: a raw
// `change`/`input` listener of your own on the control itself, or on anything between the control and the
// container, now sees the event twice -- the copy first, because the relay runs in the container's capture
// phase, then the browser's own event. Nothing in this library does that.
//
// An event that originates inside a *nested* component's shadow root is left alone. The DOM has already
// retargeted it to that component's host, which is the element Blazor rendered and the one whose value C#
// expects; rewriting it would hand every later listener an element from the component's private tree.
//
// Only value-bearing events need the relay. Click, pointer, key, and wheel events are composed and bubble
// already, and their event arguments never read the target.

import { hasValue } from './geoBlazor';

/** The relayed copy marks itself, so the container's own capture listener lets it through. */
const relayedEventFlag: string = '__geoBlazorRelayedEvent';

/** Only these two carry a control's value into `ChangeEventArgs`; everything else is composed already. */
const relayedEventTypes: readonly string[] = ['change', 'input'];

/** Containers this module has already wired, so a rebuilt panel does not stack duplicate relays. */
const relayedContainers: WeakSet<Node> = new WeakSet<Node>();

/**
 * Makes the `change` and `input` events of a container's descendants reach Blazor after ArcGIS moves the
 * container into a widget's shadow root. Call it once per container the library hands to ArcGIS as widget
 * content; repeated calls for the same container are ignored.
 * @param container The element the library hands to ArcGIS as widget content.
 */
export function relayEventsAcrossShadowBoundary(container: Node | null | undefined): void {
    if (!hasValue(container) || relayedContainers.has(container)) {
        return;
    }

    relayedContainers.add(container);

    for (const type of relayedEventTypes) {
        container.addEventListener(type, relayValueEvent, true);
    }
}

function relayValueEvent(event: Event): void {
    if (isRelayed(event)) {
        return;
    }

    const container: EventTarget | null = event.currentTarget;
    if (!(container instanceof Node)) {
        return;
    }

    const root: Node = container.getRootNode();
    if (!(root instanceof ShadowRoot)) {
        // Still in the document tree, where Blazor's own delegation already sees the event intact.
        return;
    }

    const origin: EventTarget | null = resolveOrigin(event);
    if (!(origin instanceof Element) || origin.getRootNode() !== root) {
        // A nested component's own shadow root, already retargeted to that component's host.
        return;
    }

    // Blazor registers `change` at the document in the capture phase and `input` in the bubble phase -- the
    // non-bubbling list in its event delegator holds `change` but not `input`. Capture runs document, host,
    // shadow root, then this container, so for `change` C# has already read the retargeted target before this
    // body runs: patching it here lands after the only reader that mattered. A composed `change` therefore
    // needs the copy as much as a non-composed one, and pays for it by running the handler twice -- the first
    // pass still sees the host, because no listener inside the shadow tree can get ahead of a document-level
    // capture listener. No native control produces a composed `change`; this is the shape a custom element
    // would. Every other relayed type Blazor reads in the bubble phase, after the patch lands, so a copy is
    // needed only when the event cannot bubble at all.
    if (event.type !== 'change' && event.composed && event.bubbles) {
        setEventTarget(event, origin);

        return;
    }

    // Non-composed, or heard too early or not at all: only a copy dispatched from the control carries the value.
    const relayed: Event = new Event(event.type, { bubbles: true, composed: true });
    Object.defineProperty(relayed, relayedEventFlag, { value: true });
    setEventTarget(relayed, origin);
    origin.dispatchEvent(relayed);
}

/** The innermost element of the dispatch path, which retargeting has already replaced on `event.target`. */
function resolveOrigin(event: Event): EventTarget | null {
    const path: EventTarget[] = event.composedPath();

    return path.length > 0 ? path[0] : event.target;
}

function isRelayed(event: Event): boolean {
    return Object.prototype.hasOwnProperty.call(event, relayedEventFlag);
}

function setEventTarget(event: Event, origin: EventTarget): void {
    Object.defineProperty(event, 'target', { value: origin, configurable: true });
}
