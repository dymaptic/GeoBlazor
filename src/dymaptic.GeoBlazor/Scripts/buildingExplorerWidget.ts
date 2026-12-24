// override generated code in this file
import BuildingExplorerWidgetGenerated from './buildingExplorerWidget.gb';
import type { ArcgisBuildingExplorer } from '@arcgis/map-components/dist/components/arcgis-building-explorer';

export default class BuildingExplorerWidgetWrapper extends BuildingExplorerWidgetGenerated {

    constructor(widget: ArcgisBuildingExplorer) {
        super(widget);
    }
    
}

export async function buildJsBuildingExplorerWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBuildingExplorerWidgetGenerated } = await import('./buildingExplorerWidget.gb');
    return await buildJsBuildingExplorerWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetBuildingExplorerWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBuildingExplorerWidgetGenerated } = await import('./buildingExplorerWidget.gb');
    return await buildDotNetBuildingExplorerWidgetGenerated(jsObject, layerId, viewId);
}
