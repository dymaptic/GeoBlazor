// override generated code in this file
import LinkChartWidgetGenerated from './linkChartWidget.gb';
import type { ArcgisLinkChart } from '@arcgis/map-components/dist/components/arcgis-link-chart';
import { replaceMapBasemap } from './geoBlazor';

export default class LinkChartWidgetWrapper extends LinkChartWidgetGenerated {

    constructor(widget: ArcgisLinkChart) {
        super(widget);
    }

    async setBasemap(value: any): Promise<void> {
        await replaceMapBasemap(this, value);
    }
    
}

export async function buildDotNetLinkChartWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLinkChartWidgetGenerated } = await import('./linkChartWidget.gb');
    return await buildDotNetLinkChartWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsLinkChartWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLinkChartWidgetGenerated } = await import('./linkChartWidget.gb');
    return await buildJsLinkChartWidgetGenerated(dotNetObject, layerId, viewId);
}
