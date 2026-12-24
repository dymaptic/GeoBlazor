// override generated code in this file
import PopupWidgetGenerated from './popupWidget.gb';
import type { ArcgisPopup } from '@arcgis/map-components/dist/components/arcgis-popup';
import { buildSerializedEventArgument, generateSerializableJson, hasValue } from './geoBlazor';
import * as reactiveUtils from '@arcgis/core/core/reactiveUtils';

export default class PopupWidgetWrapper extends PopupWidgetGenerated {

    constructor(widget: ArcgisPopup) {
        super(widget);
    }

}

export async function buildDotNetPopupWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPopupWidgetGenerated } = await import('./popupWidget.gb');
    return await buildDotNetPopupWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsPopupWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPopupWidgetGenerated } = await import('./popupWidget.gb');
    const jsPopup = await buildJsPopupWidgetGenerated(dotNetObject, layerId, viewId);

    // This root owns the listeners for handlers registered before or after the widget is built.
    // Handler changes are not serialized; the .NET side ignores events until a handler is registered.
    if (hasValue(jsPopup) && !jsPopup.__gbPopupHandlersAttached) {
        jsPopup.__gbPopupHandlersAttached = true;

        jsPopup.addEventListener('arcgisTriggerAction', async (evt: any) => {
            // OnJsTriggerAction takes a JsEventArgument, so the payload crosses in that envelope: the
            // serialized text when it fits the mode's threshold, a stream over the same text when it does
            // not. A bare stream reference arrives with both members unset, and the handler then reads a null
            // event and returns without dispatching, which is how every Popup action became a silent no-op.
            const { buildDotNetActionEvent } = await import('./actionEvent');
            const dnEvent = buildDotNetActionEvent(evt.detail);
            const eventArgument = buildSerializedEventArgument(generateSerializableJson(dnEvent ?? {}));

            await dotNetObject.dotNetComponentReference?.invokeMethodAsync('OnJsTriggerAction', eventArgument);
        });

        // The popup component keeps its actions in a Calcite action bar, so the bar has to be told when to
        // lay them out. See refreshActionBarLayout for why nothing else does that.
        jsPopup.addEventListener('arcgisPropertyChange', async (evt: any) => {
            const eventArgument = buildSerializedEventArgument(generateSerializableJson(evt.detail ?? {}));
            await dotNetObject.dotNetComponentReference?.invokeMethodAsync('OnJsPropertyChange', eventArgument);

            if (ACTION_BAR_PROPERTY_CHANGES.has(evt.detail?.name)) {
                scheduleActionBarLayout(jsPopup);
            }
        });
    }

    return jsPopup;
}

// Popup properties that change what the action bar should hold: it appears when the popup opens or selects a
// feature, and its actions can arrive with the features. Everything else leaves the bar alone.
const ACTION_BAR_PROPERTY_CHANGES = new Set([
    'open', 'state', 'featureCount', 'features', 'selectedFeatureIndex', 'selectedFeature',
    'selectedDrillInFeature'
]);

// Verified against the pinned @esri/calcite-components 5.1.2, where Panel.renderActionBar renders
// `<div class="action-bar-container"><slot name="action-bar" @slotchange=...>` and handleActionBarSlotChange
// derives `hasActionBar` from the slot's flattened assigned elements. Re-verify both after a Calcite or
// map-components bump. Reported upstream: the flow item forwards the bar into the panel's slot but never
// signals a slot change for that assignment.
const ACTION_BAR_SLOT_SELECTOR = 'slot[name="action-bar"]';

// The popup component renders a feature's actions into a <calcite-action-bar> that a <calcite-flow-item>
// forwards to its <calcite-panel> through the panel's `action-bar` slot. Calcite lays that bar out when the
// slot reports a slot change, and the panel is built before any feature resolves, so the change never comes:
// the bar's container keeps its `hidden` attribute, every action measures 0x0, and no pointer event can reach
// one. Re-signalling the slot after the popup renders content is what restores the layout, and
// the handler it drives is idempotent.
function refreshActionBarLayout(popup: any): void {
    if (!hasValue(popup?.shadowRoot) || !popup.isConnected) {
        return;
    }

    for (const panel of findPanels(popup.shadowRoot)) {
        const slot = panel.shadowRoot?.querySelector(ACTION_BAR_SLOT_SELECTOR) as HTMLSlotElement | null;

        // An empty slot has nothing to lay out, and signalling it would only make Calcite re-render. Flattened
        // because the flow item forwards its own slot element into this one, so the unflattened assignment is
        // never empty.
        if (slot === null || slot.assignedElements({ flatten: true }).length === 0) {
            continue;
        }

        slot.dispatchEvent(new Event('slotchange'));
    }
}

// Walks the panels the popup's flow items render, rather than every node in the popup's composed tree: only a
// panel can host the action-bar slot, and this runs on each feature step.
function findPanels(root: any): Element[] {
    const panels: Element[] = [];

    const elements = root.querySelectorAll('*');

    for (let index = 0; index < elements.length; index++) {
        const element = elements[index] as Element;

        if (element.tagName === 'CALCITE-FLOW-ITEM') {
            const panel = element.shadowRoot?.querySelector('calcite-panel');

            if (panel) {
                panels.push(panel);
            }
        }

        if (element.shadowRoot) {
            panels.push(...findPanels(element.shadowRoot));
        }
    }

    return panels;
}

// The popup component renders each action as `<calcite-action .icon=${action.icon}>` and never reads
// ActionButton.image, which the core Popup widget drew as a background image (verified against map-components
// 5.1.17, both arcgis-features and arcgis-features-next). An action with an image and no icon therefore shows as
// an empty 8px button. Calcite draws an action's child elements in its icon container, so the image goes in as a
// child of the rendered action. Re-verify after a map-components bump: if the component starts drawing images,
// this becomes a duplicate.
const ACTION_IMAGE_CLASS = 'gb-action-image';

function applyActionImages(popup: any): void {
    if (!hasValue(popup?.shadowRoot) || !popup.isConnected) {
        return;
    }

    for (const features of findElements(popup.shadowRoot, ['ARCGIS-FEATURES-NEXT', 'ARCGIS-FEATURES'])) {
        if (!features.shadowRoot) {
            continue;
        }

        // C# can replace the view model's action collection on a popup that is already open
        // (FeaturesViewModel.SetActions). The popup element reports no property change for that, so nothing schedules
        // the pass that draws the images and the new buttons come up blank. Watch the collection here, where the
        // element exists; the guard keeps one watch per element however often this pass runs.
        // reactiveUtils watches a getter, so a replaced collection and an in-place add are both seen. Both the
        // reference and its length are read because a replacement can keep the length the same. The view model's own
        // Accessor.watch is deprecated and reports only a replacement.
        if (!features.__gbActionImageWatch && hasValue(features.viewModel)) {
            const viewModel = features.viewModel;
            features.__gbActionImageWatch = true;
            reactiveUtils.watch(() => [viewModel.actions, viewModel.actions?.length],
                () => scheduleActionBarLayout(popup));
        }

        const actions: any[] = features.viewModel?.allActions?.toArray?.() ?? [];
        const imageActions = actions.filter(a => hasValue(a.image) && !hasValue(a.icon));
        // An action can render inside the group, or inside the overflow menu once the bar is full; both draw one.
        const rendered = findElements(features.shadowRoot, ['CALCITE-ACTION'])
            .filter(el => el.parentElement?.tagName === 'CALCITE-ACTION-GROUP'
                || el.parentElement?.tagName === 'CALCITE-ACTION-MENU');

        // The component reuses its action elements when the action list changes, so an element that held an
        // image can now be a different action. Map each element to the image it should show, then reconcile.
        const imageByElement = new Map<any, string>();

        for (const action of imageActions) {
            // Match on the title the component renders, which substitutes templates such as {messages.zoom}
            const title = features._getActionTitle?.(action) ?? action.title;
            const element = rendered.find(el => el.text === title && !hasValue(el.icon) && !imageByElement.has(el));

            if (element) {
                imageByElement.set(element, action.image);
            }
        }

        for (const element of rendered) {
            const src = imageByElement.get(element);
            let image = element.querySelector(`img.${ACTION_IMAGE_CLASS}`) as HTMLImageElement | null;

            if (!hasValue(src)) {
                if (image) {
                    image.remove();
                    element.requestUpdate?.();
                }

                continue;
            }

            if (image?.getAttribute('src') === src) {
                continue;
            }

            if (!image) {
                image = document.createElement('img');
                image.className = ACTION_IMAGE_CLASS;
                image.alt = '';
                image.setAttribute('aria-hidden', 'true');
                image.style.cssText = 'width:16px;height:16px;object-fit:contain;display:block';
                element.appendChild(image);
            }

            image.setAttribute('src', src!);
            // Calcite decides whether to draw the icon container from its children only when it renders
            element.requestUpdate?.();
        }
    }
}

// Collects elements by tag name through nested shadow roots
function findElements(root: any, tagNames: string[]): any[] {
    const found: any[] = [];
    const elements = root.querySelectorAll('*');

    for (let index = 0; index < elements.length; index++) {
        const element = elements[index] as any;

        if (tagNames.includes(element.tagName)) {
            found.push(element);
        }

        if (element.shadowRoot) {
            found.push(...findElements(element.shadowRoot, tagNames));
        }
    }

    return found;
}

// Two animation frames clear the popup's own update, and the timer covers a feature that resolves after the
// popup is already open (the click path hands the popup pending promises rather than resolved features). The
// timer is the guaranteed pass: a backgrounded document still runs it when frames are throttled.
function scheduleActionBarLayout(popup: any): void {
    // One walk per frame: a single feature selection emits several of the watched properties in a row, and each
    // of them would otherwise repeat the same walk and the same Calcite update.
    if (!popup.__gbActionBarLayoutFramePending) {
        popup.__gbActionBarLayoutFramePending = true;

        requestAnimationFrame(() => requestAnimationFrame(() => {
            popup.__gbActionBarLayoutFramePending = false;
            refreshActionBarLayout(popup);
            applyActionImages(popup);
        }));
    }

    if (hasValue(popup.__gbActionBarLayoutTimer)) {
        clearTimeout(popup.__gbActionBarLayoutTimer);
    }

    popup.__gbActionBarLayoutTimer = setTimeout(() => {
        popup.__gbActionBarLayoutTimer = null;
        refreshActionBarLayout(popup);
        applyActionImages(popup);
    }, 250);
}
