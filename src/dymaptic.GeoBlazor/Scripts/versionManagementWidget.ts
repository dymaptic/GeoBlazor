// override generated code in this file
import VersionManagementWidgetGenerated from './versionManagementWidget.gb';
import type { ArcgisVersionManagement } from '@arcgis/map-components/dist/components/arcgis-version-management';

export default class VersionManagementWidgetWrapper extends VersionManagementWidgetGenerated {

    constructor(widget: ArcgisVersionManagement) {
        super(widget);
    }
    
}

export async function buildDotNetVersionManagementWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVersionManagementWidgetGenerated } = await import('./versionManagementWidget.gb');
    return await buildDotNetVersionManagementWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsVersionManagementWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVersionManagementWidgetGenerated } = await import('./versionManagementWidget.gb');
    return await buildJsVersionManagementWidgetGenerated(dotNetObject, layerId, viewId);
}
