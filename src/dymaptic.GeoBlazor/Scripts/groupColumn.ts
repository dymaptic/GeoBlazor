// override generated code in this file
import GroupColumnGenerated from './groupColumn.gb';
import type GroupColumn from '@arcgis/core/widgets/FeatureTable/Grid/GroupColumn';

export default class GroupColumnWrapper extends GroupColumnGenerated {

    constructor(component: GroupColumn) {
        super(component);
    }

}

export async function buildDotNetGroupColumn(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGroupColumnGenerated } = await import('./groupColumn.gb');
    return await buildDotNetGroupColumnGenerated(jsObject, layerId, viewId);
}

export async function buildJsGroupColumn(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGroupColumnGenerated } = await import('./groupColumn.gb');
    return await buildJsGroupColumnGenerated(dotNetObject, layerId, viewId);
}
