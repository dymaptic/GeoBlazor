// override generated code in this file
import LinkChartLayoutSwitcherWidgetGenerated from './linkChartLayoutSwitcherWidget.gb';
import type { ArcgisLinkChartLayoutSwitcher } from '@arcgis/map-components/dist/components/arcgis-link-chart-layout-switcher';

export default class LinkChartLayoutSwitcherWidgetWrapper extends LinkChartLayoutSwitcherWidgetGenerated {

    constructor(widget: ArcgisLinkChartLayoutSwitcher) {
        super(widget);
    }
    
}

export async function buildDotNetLinkChartLayoutSwitcherWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLinkChartLayoutSwitcherWidgetGenerated } = await import('./linkChartLayoutSwitcherWidget.gb');
    return await buildDotNetLinkChartLayoutSwitcherWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsLinkChartLayoutSwitcherWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLinkChartLayoutSwitcherWidgetGenerated } = await import('./linkChartLayoutSwitcherWidget.gb');
    return await buildJsLinkChartLayoutSwitcherWidgetGenerated(dotNetObject, layerId, viewId);
}
