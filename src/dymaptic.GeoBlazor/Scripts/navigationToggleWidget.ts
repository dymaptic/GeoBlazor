// override generated code in this file
import NavigationToggleWidgetGenerated from './navigationToggleWidget.gb';
import type { ArcgisNavigationToggle } from '@arcgis/map-components/dist/components/arcgis-navigation-toggle';

export default class NavigationToggleWidgetWrapper extends NavigationToggleWidgetGenerated {

    constructor(widget: ArcgisNavigationToggle) {
        super(widget);
    }
    
}

export async function buildJsNavigationToggleWidget(dotNetObject: any, layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsNavigationToggleWidgetGenerated } = await import('./navigationToggleWidget.gb');
    return await buildJsNavigationToggleWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetNavigationToggleWidget(jsObject: any, layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetNavigationToggleWidgetGenerated } = await import('./navigationToggleWidget.gb');
    return await buildDotNetNavigationToggleWidgetGenerated(jsObject, layerId, viewId);
}
