import ListItemGenerated from './listItem.gb';
import {arcGisObjectRefs, copyValuesIfExists, hasValue, lookupGeoBlazorId} from './geoBlazor';
import type ListItem from '@arcgis/core/widgets/LayerList/ListItem';
import type {DotNetListItem} from './definitions';
import type Layer from '@arcgis/core/layers/Layer';

export default class ListItemWrapper extends ListItemGenerated {
    
    constructor(component: any) {
        super(component);
    }
    
    async setPanel(panel: any): Promise<void> {
        const { buildJsListItemPanelWidget } = await import('./listItemPanelWidget');
        const jsPanel = await buildJsListItemPanelWidget(panel, this.layerId, this.viewId);
        this.component.panel = jsPanel;
    }
}

export async function buildJsListItem(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildJsListItemGenerated} = await import('./listItem.gb');
    return await buildJsListItemGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetListItem(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildDotNetListItemGenerated} = await import('./listItem.gb');
    const listItem = await buildDotNetListItemGenerated(jsObject, layerId, viewId);
    // the generated readback already registers a ListItemWrapper with viewId/layerId/geoBlazorId set
    listItem.layerId = lookupGeoBlazorId(jsObject.layer);
    return listItem;
}

export async function updateListItem(jsItem: ListItem, dnItem: DotNetListItem, layerId, viewId) {
    copyValuesIfExists(dnItem, jsItem, 'title', 'visible', 'childrenSortable', 'hidden',
        'open', 'sortable');

    if (hasValue(dnItem.children)) {
        for (let i = 0; i < dnItem.children.length; i++) {
            const child = dnItem.children[i];
            const jsChild = jsItem.children[i];
            if (hasValue(child) && hasValue(jsChild)) {
                await updateListItem(jsChild, child, layerId, viewId);
            }
        }
    }
    if (hasValue(dnItem.actionsSections) && dnItem.actionsSections.length > 0) {
        const actionsSections: any[] = [];
        const {buildJsActionBase} = await import('./actionBase');
        for (let i = 0; i < dnItem.actionsSections.length; i++) {
            const section: any[] = [];
            actionsSections.push(section);
            const dnSection = dnItem.actionsSections[i];
            for (let j = 0; j < dnSection.length; j++) {
                const dnAction = dnSection[j];
                const action = await buildJsActionBase(dnAction);
                section.push(action);
            }
        }
        jsItem.actionsSections = actionsSections as any;
    }

    if (hasValue(dnItem.layerId)) {
        jsItem.layer = arcGisObjectRefs[dnItem.layerId] as Layer;
    }

    if (hasValue(dnItem.panel)) {
        const { buildJsListItemPanelWidget } = await import('./listItemPanelWidget');
        const jsPanel = await buildJsListItemPanelWidget(dnItem.panel, layerId, viewId);
        jsItem.panel = jsPanel;
    }
}
