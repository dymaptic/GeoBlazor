// override generated code in this file
import ListItemPanelWidgetGenerated from './listItemPanelWidget.gb';
import type ListItemPanel from '@arcgis/core/widgets/LayerList/ListItemPanel';
import { hasValue } from './geoBlazor';
import { relayEventsAcrossShadowBoundary } from './shadowRootEvents';

export default class ListItemPanelWidgetWrapper extends ListItemPanelWidgetGenerated {

    constructor(component: ListItemPanel) {
        super(component);
    }

}

export async function buildDotNetListItemPanelWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetListItemPanelWidgetGenerated } = await import('./listItemPanelWidget.gb');
    return await buildDotNetListItemPanelWidgetGenerated(jsObject, layerId, viewId);
}

// A container element is offered to every item in the list, so each item's panel build looks it up
// again. ArcGIS moves the element into whichever panel takes it first, which takes it out of the
// document's own lookup scope, so the node found once is remembered for every later build.
const containerContentByElementId = new Map<string, Element>();

export async function buildJsListItemPanelWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsListItemPanelWidgetGenerated } = await import('./listItemPanelWidget.gb');
    const jsObject = await buildJsListItemPanelWidgetGenerated(dotNetObject, layerId, viewId);

    // The generated build writes each content arm as the C# union wrapper
    // (`layerListListItemPanelContentWidget`, `...ElementReference`, `...String`,
    // `...LayerListListItemPanelContentValue`) instead of the arm itself, and ArcGIS does not
    // understand that shape. Unwrap the arms here, exactly as the pre-5.x generated builder did.
    if (hasValue(dotNetObject.containerId)) {
        // A container element wins over any content arm, per the ArcGIS 'content: document.getElementById(...)'
        // example: the panel moves the element itself into the panel.
        const contentDiv = containerContentByElementId.get(dotNetObject.containerId)
            ?? document.getElementById(dotNetObject.containerId);

        if (hasValue(contentDiv)) {
            containerContentByElementId.set(dotNetObject.containerId, contentDiv);
            jsObject.content = contentDiv;
            // ArcGIS appends this element inside the layer list's shadow root, where Blazor's document-level
            // delegation cannot see its change events.
            relayEventsAcrossShadowBoundary(contentDiv);
        }
    } else if (hasValue(dotNetObject.showLegendContent) && dotNetObject.showLegendContent) {
        // The panel renders a Legend for each layer when content is the string 'legend'.
        jsObject.content = 'legend';
    } else if (hasValue(dotNetObject.content) && dotNetObject.content.length > 0) {
        jsObject.content = Array.isArray(dotNetObject.content)
            ? await Promise.all(dotNetObject.content.map((i: any) => buildJsPanelContentArm(i, layerId, viewId)))
            : await buildJsPanelContentArm(dotNetObject.content, layerId, viewId);
    }

    return jsObject;
}

// Unwraps one `LayerListListItemPanelContent` union value into the raw value ArcGIS expects. The
// union's converter writes the arm itself rather than a named wrapper, so the arm is identified by
// shape: a string is the string (or 'legend') arm, a live node is the element behind an
// ElementReference, a bare reference object is that element before Blazor's reviver resolved it, and
// an object that names a widget is the widget arm.
async function buildJsPanelContentArm(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    if (dotNetObject instanceof Node) {
        relayEventsAcrossShadowBoundary(dotNetObject);

        return dotNetObject;
    }

    if (typeof dotNetObject === 'string') {
        return dotNetObject;
    }

    if (typeof dotNetObject !== 'object') {
        return null;
    }

    const referenceId = dotNetObject.gb_element_ref_id ?? dotNetObject.__internalId;

    if (hasValue(referenceId)) {
        const referenced: Element | null = document.querySelector(`[_bl_${referenceId}]`);
        relayEventsAcrossShadowBoundary(referenced);

        return referenced;
    }

    if (hasValue(dotNetObject.type) || hasValue(dotNetObject.geoBlazorClassName)) {
        const { buildJsWidget } = await import('./widget');
        const widget = await buildJsWidget(dotNetObject, layerId, viewId);

        // A GeoBlazor widget crosses as its <arcgis-*> element. ArcGIS's panel checks isWidget() by
        // duck-typing, so a live element that carries a render() method is told to render itself
        // rather than being appended, and the widget never lands inside the panel. Hand ArcGIS a
        // plain container instead, exactly as the sibling layerListItemPanelContent path does.
        if (widget instanceof Node) {
            const container = document.createElement('div');
            container.appendChild(widget);

            return container;
        }

        return widget;
    }

    return null;
}
