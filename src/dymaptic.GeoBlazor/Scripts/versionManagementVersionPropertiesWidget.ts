// override generated code in this file
import VersionManagementVersionPropertiesWidgetGenerated from './versionManagementVersionPropertiesWidget.gb';
import type { VersionManagementVersionPropertiesWidget } from '@arcgis/map-components/dist/components/arcgis-version-management-version-properties';

export default class VersionManagementVersionPropertiesWidgetWrapper
    extends VersionManagementVersionPropertiesWidgetGenerated {

    constructor(widget: VersionManagementVersionPropertiesWidget) {
        super(widget);
    }
    
}

export async function buildDotNetVersionManagementVersionPropertiesWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVersionManagementVersionPropertiesWidgetGenerated } = await import('./versionManagementVersionPropertiesWidget.gb');
    return await buildDotNetVersionManagementVersionPropertiesWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsVersionManagementVersionPropertiesWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVersionManagementVersionPropertiesWidgetGenerated } = await import('./versionManagementVersionPropertiesWidget.gb');
    return await buildJsVersionManagementVersionPropertiesWidgetGenerated(dotNetObject, layerId, viewId);
}
