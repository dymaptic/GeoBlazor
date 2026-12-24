// override generated code in this file
import ActionColumnGenerated from './actionColumn.gb';
import type ActionColumn from '@arcgis/core/widgets/FeatureTable/ActionColumn';

export default class ActionColumnWrapper extends ActionColumnGenerated {

    constructor(component: ActionColumn) {
        super(component);
    }

}

export async function buildDotNetActionColumn(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetActionColumnGenerated } = await import('./actionColumn.gb');
    return await buildDotNetActionColumnGenerated(jsObject, layerId, viewId);
}

export async function buildJsActionColumn(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsActionColumnGenerated } = await import('./actionColumn.gb');
    return await buildJsActionColumnGenerated(dotNetObject, layerId, viewId);
}
