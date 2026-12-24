// override generated code in this file
import VersionManagementServiceItemWidgetGenerated from './versionManagementServiceItemWidget.gb';
import type { VersionManagementServiceItemWidget } from '@arcgis/map-components/dist/components/arcgis-version-management-service-item';

export default class VersionManagementServiceItemWidgetWrapper extends VersionManagementServiceItemWidgetGenerated {

    constructor(widget: VersionManagementServiceItemWidget) {
        super(widget);
    }
    
}

export async function buildDotNetVersionManagementServiceItemWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVersionManagementServiceItemWidgetGenerated } = await import('./versionManagementServiceItemWidget.gb');
    return await buildDotNetVersionManagementServiceItemWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsVersionManagementServiceItemWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVersionManagementServiceItemWidgetGenerated } = await import('./versionManagementServiceItemWidget.gb');
    return await buildJsVersionManagementServiceItemWidgetGenerated(dotNetObject, layerId, viewId);
}
