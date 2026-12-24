// override generated code in this file
import UtilityNetworkTraceAnalysisWidgetGenerated from './utilityNetworkTraceAnalysisWidget.gb';
import type { ArcgisUtilityNetworkTraceAnalysis } from '@arcgis/map-components/dist/components/arcgis-utility-network-trace-analysis';

export default class UtilityNetworkTraceAnalysisWidgetWrapper extends UtilityNetworkTraceAnalysisWidgetGenerated {

    constructor(widget: ArcgisUtilityNetworkTraceAnalysis) {
        super(widget);
    }

}

export async function buildDotNetUtilityNetworkTraceAnalysisWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUtilityNetworkTraceAnalysisWidgetGenerated } =
        await import('./utilityNetworkTraceAnalysisWidget.gb');
    return await buildDotNetUtilityNetworkTraceAnalysisWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsUtilityNetworkTraceAnalysisWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUtilityNetworkTraceAnalysisWidgetGenerated } =
        await import('./utilityNetworkTraceAnalysisWidget.gb');
    return await buildJsUtilityNetworkTraceAnalysisWidgetGenerated(dotNetObject, layerId, viewId);
}
