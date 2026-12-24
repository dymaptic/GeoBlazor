import LinkChartViewGenerated from './linkChartView.gb';
import type LinkChartView from '@arcgis/core/views/LinkChartView';

export async function buildDotNetLinkChartView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLinkChartViewGenerated } = await import('./linkChartView.gb');
    return await buildDotNetLinkChartViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsLinkChartView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLinkChartViewGenerated } = await import('./linkChartView.gb');
    return await buildJsLinkChartViewGenerated(dotNetObject, layerId, viewId);
}

export default class LinkChartViewWrapper extends LinkChartViewGenerated {

    constructor(component: LinkChartView) {
        super(component);
    }
    
}
