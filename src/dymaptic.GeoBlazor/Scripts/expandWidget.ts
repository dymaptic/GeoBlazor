// override generated code in this file
import ExpandWidgetGenerated from './expandWidget.gb';
import {hasValue} from './geoBlazor';
import type { ArcgisExpand } from '@arcgis/map-components/dist/components/arcgis-expand';

export default class ExpandWidgetWrapper extends ExpandWidgetGenerated {

    constructor(widget: ArcgisExpand) {
        super(widget);
    }

}

export async function buildJsExpandWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsExpandWidgetGenerated } = await import('./expandWidget.gb');
    const jsExpand = await buildJsExpandWidgetGenerated(dotNetObject, layerId, viewId);
    if (!hasValue(jsExpand)) {
        return null;
    }

    const expandEl = document.getElementById(`widget-component-${dotNetObject.id}`) as HTMLElement | null;
    if (expandEl === null) {
        return jsExpand;
    }

    // ExpandWidget renders as the <arcgis-expand> web component with its ChildContent slotted as
    // light-DOM children (see ExpandWidget.razor). ArcGIS map-components auto-projects nested
    // <arcgis-*> widget children into the Expand's `content` (each widget's rendered container is
    // appended to `content` as an anonymous <div>, in child-ready order). Raw HTML children (e.g. a
    // <button>) have no map-components controller, so they are NEVER auto-projected and are left as
    // unslotted light-DOM nodes (rendered with `visibility: collapse`, i.e. not displayed).
    //
    // To make mixed HTML + widget content display in the declared DOM order, capture the slot order
    // now, then—once every nested widget has produced its rendered container—rebuild `content` in
    // exact slot order with a single ordered appendChild pass (appendChild moves an already-attached
    // node to the end, so appending every token in slot order yields the declared order regardless of
    // the order map-components appended in). Widget containers are given the stable
    // `widget-container-{id}` id the tests query for ordering assertions.
    type ExpandContentToken = { kind: 'html'; node: Node } | { kind: 'widget'; id: string };
    const tokens: ExpandContentToken[] = [];
    for (const node of Array.from(expandEl.childNodes)) {
        if (node.nodeType === Node.COMMENT_NODE) {
            node.parentNode?.removeChild(node);
            continue;
        }
        if (node.nodeType === Node.TEXT_NODE && !node.textContent?.trim()) {
            continue;
        }
        if (node.nodeType === Node.ELEMENT_NODE && (node as Element).localName?.startsWith('arcgis-')) {
            tokens.push({ kind: 'widget', id: (node as Element).id.replace('widget-component-', '') });
        } else {
            tokens.push({ kind: 'html', node });
        }
    }

    // The container the composed children are moved into. Only the esri widget owns that container (a
    // `<div>`); in 5.x the `<arcgis-expand>` element renders its own UI and exposes no `widget`, and its
    // own `content` accessor holds the *slotted child element*. Treating that child as the container
    // would append it to itself, so the fallback is deliberately absent: with no widget there is nothing
    // to reorder, because slotted children already render in declared order.
    const resolveContentElement = (): HTMLElement | null => {
        const content = (jsExpand as any).widget?.content;
        return content instanceof HTMLElement ? content : null;
    };

    // Compose `content` in declared slot order. Widget tokens use the rendered container
    // (`childElem`) that map-components asynchronously appends to `content`; HTML tokens are the
    // raw nodes (moved in from light DOM). Returns true once every widget token has been placed.
    // The pass is idempotent: it only mutates when the current order differs from the desired
    // order, so it will not fight the MutationObserver that drives it.
    const applyContentOrder = (): boolean => {
        const content = resolveContentElement();
        if (content === null) {
            return false;
        }
        const desired: Node[] = [];
        let allWidgetsPlaced = true;
        for (const token of tokens) {
            if (token.kind === 'widget') {
                const widgetEl = document.getElementById(`widget-component-${token.id}`) as any;
                const childElem = widgetEl?.childElem as HTMLElement | undefined;
                if (hasValue(childElem)) {
                    childElem!.id = `widget-container-${token.id}`;
                    desired.push(childElem!);
                } else {
                    allWidgetsPlaced = false;
                }
            } else {
                desired.push(token.node);
            }
        }
        const currentElements = Array.from(content.childNodes).filter(n => n.nodeType === Node.ELEMENT_NODE);
        const alreadyOrdered = currentElements.length === desired.length
            && desired.every((node, i) => currentElements[i] === node);
        if (!alreadyOrdered) {
            for (const node of desired) {
                content.appendChild(node);
            }
        }
        return allWidgetsPlaced;
    };

    // map-components projects each nested widget's rendered container into `content`
    // asynchronously (around view/widget readiness), and the esri widget itself may not exist yet
    // when this build runs, so run the composition now and again on every DOM change until all
    // widgets are placed, then stop. The widget's content container is created inside the element's
    // shadow root, which a subtree observer on the element does not reach, so an interval polls as
    // well; both are torn down together by a safety timeout.
    if (!applyContentOrder()) {
        let stopped = false;
        let observer: MutationObserver | null = null;
        let interval: ReturnType<typeof setInterval> | null = null;
        const stop = () => {
            if (stopped) {
                return;
            }
            stopped = true;
            observer?.disconnect();
            if (interval !== null) {
                clearInterval(interval);
            }
        };
        const check = () => {
            if (applyContentOrder()) {
                stop();
            }
        };
        observer = new MutationObserver(check);
        observer.observe(expandEl, { childList: true, subtree: true });
        if (expandEl.shadowRoot !== null) {
            observer.observe(expandEl.shadowRoot, { childList: true, subtree: true });
        }
        interval = setInterval(check, 100);
        setTimeout(stop, 30000);
    }

    return jsExpand;
}

export async function buildDotNetExpandWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetExpandWidgetGenerated} = await import('./expandWidget.gb');
    return await buildDotNetExpandWidgetGenerated(jsObject, layerId, viewId);
}
