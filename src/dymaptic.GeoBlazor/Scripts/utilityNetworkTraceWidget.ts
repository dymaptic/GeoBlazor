// override generated code in this file
import UtilityNetworkTraceWidgetGenerated from './utilityNetworkTraceWidget.gb';
import type { ArcgisUtilityNetworkTrace } from '@arcgis/map-components/dist/components/arcgis-utility-network-trace';

export default class UtilityNetworkTraceWidgetWrapper extends UtilityNetworkTraceWidgetGenerated {

    constructor(widget: ArcgisUtilityNetworkTrace) {
        super(widget);
    }
    
}

export async function buildJsUtilityNetworkTraceWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUtilityNetworkTraceWidgetGenerated } = await import('./utilityNetworkTraceWidget.gb');
    return await buildJsUtilityNetworkTraceWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetUtilityNetworkTraceWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUtilityNetworkTraceWidgetGenerated } = await import('./utilityNetworkTraceWidget.gb');
    return await buildDotNetUtilityNetworkTraceWidgetGenerated(jsObject, layerId, viewId);
}
