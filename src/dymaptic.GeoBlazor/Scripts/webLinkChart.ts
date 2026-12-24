// override generated code in this file
import WebLinkChartGenerated from './webLinkChart.gb';
import type WebLinkChart from '@arcgis/core/WebLinkChart';
import { replaceMapBasemap, replaceMapGround } from './geoBlazor';

export default class WebLinkChartWrapper extends WebLinkChartGenerated {

    constructor(component: WebLinkChart) {
        super(component);
    }

    async setBasemap(value: any): Promise<void> {
        await replaceMapBasemap(this, value);
    }

    async setGround(value: any): Promise<void> {
        await replaceMapGround(this, value);
    }
    
}

export async function buildJsWebLinkChart(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWebLinkChartGenerated } = await import('./webLinkChart.gb');
    return await buildJsWebLinkChartGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetWebLinkChart(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWebLinkChartGenerated } = await import('./webLinkChart.gb');
    return await buildDotNetWebLinkChartGenerated(jsObject, layerId, viewId);
}
