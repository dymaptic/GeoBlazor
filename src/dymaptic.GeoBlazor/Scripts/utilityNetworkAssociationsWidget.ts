// override generated code in this file
import UtilityNetworkAssociationsWidgetGenerated from './utilityNetworkAssociationsWidget.gb';
import type { ArcgisUtilityNetworkAssociations } from '@arcgis/map-components/dist/components/arcgis-utility-network-associations';

export default class UtilityNetworkAssociationsWidgetWrapper extends UtilityNetworkAssociationsWidgetGenerated {

    constructor(widget: ArcgisUtilityNetworkAssociations) {
        super(widget);
    }
    
}

export async function buildJsUtilityNetworkAssociationsWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUtilityNetworkAssociationsWidgetGenerated } = await import('./utilityNetworkAssociationsWidget.gb');
    return await buildJsUtilityNetworkAssociationsWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetUtilityNetworkAssociationsWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUtilityNetworkAssociationsWidgetGenerated } =
        await import('./utilityNetworkAssociationsWidget.gb');
    return await buildDotNetUtilityNetworkAssociationsWidgetGenerated(jsObject, layerId, viewId);
}
