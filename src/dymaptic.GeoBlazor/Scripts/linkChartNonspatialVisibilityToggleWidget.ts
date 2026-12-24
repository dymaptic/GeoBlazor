// override generated code in this file
import LinkChartNonspatialVisibilityToggleWidgetGenerated from './linkChartNonspatialVisibilityToggleWidget.gb';
import type { ArcgisLinkChartNonspatialVisibilityToggle } from '@arcgis/map-components/dist/components/arcgis-link-chart-nonspatial-visibility-toggle';

export default class LinkChartNonspatialVisibilityToggleWidgetWrapper
    extends LinkChartNonspatialVisibilityToggleWidgetGenerated {

    constructor(widget: ArcgisLinkChartNonspatialVisibilityToggle) {
        super(widget);
    }

}

export async function buildDotNetLinkChartNonspatialVisibilityToggleWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLinkChartNonspatialVisibilityToggleWidgetGenerated } =
        await import('./linkChartNonspatialVisibilityToggleWidget.gb');
    return await buildDotNetLinkChartNonspatialVisibilityToggleWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsLinkChartNonspatialVisibilityToggleWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLinkChartNonspatialVisibilityToggleWidgetGenerated } =
        await import('./linkChartNonspatialVisibilityToggleWidget.gb');
    return await buildJsLinkChartNonspatialVisibilityToggleWidgetGenerated(dotNetObject, layerId, viewId);
}
