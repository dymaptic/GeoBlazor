// override generated code in this file
import VersionManagementVersionListWidgetGenerated from './versionManagementVersionListWidget.gb';
import type { VersionManagementVersionListWidget } from '@arcgis/map-components/dist/components/arcgis-version-management-version-list';

export default class VersionManagementVersionListWidgetWrapper extends VersionManagementVersionListWidgetGenerated {

    constructor(widget: VersionManagementVersionListWidget) {
        super(widget);
    }
    
}

export async function buildDotNetVersionManagementVersionListWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVersionManagementVersionListWidgetGenerated } = await import('./versionManagementVersionListWidget.gb');
    return await buildDotNetVersionManagementVersionListWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsVersionManagementVersionListWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVersionManagementVersionListWidgetGenerated } = await import('./versionManagementVersionListWidget.gb');
    return await buildJsVersionManagementVersionListWidgetGenerated(dotNetObject, layerId, viewId);
}
