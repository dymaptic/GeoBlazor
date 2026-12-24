// override generated code in this file
import UtilityNetworkValidateTopologyWidgetGenerated from './utilityNetworkValidateTopologyWidget.gb';
import type { ArcgisUtilityNetworkValidateTopology } from '@arcgis/map-components/dist/components/arcgis-utility-network-validate-topology';

export default class UtilityNetworkValidateTopologyWidgetWrapper extends UtilityNetworkValidateTopologyWidgetGenerated {

    constructor(widget: ArcgisUtilityNetworkValidateTopology) {
        super(widget);
    }
    
}

export async function buildJsUtilityNetworkValidateTopologyWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUtilityNetworkValidateTopologyWidgetGenerated } =
        await import('./utilityNetworkValidateTopologyWidget.gb');
    return await buildJsUtilityNetworkValidateTopologyWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetUtilityNetworkValidateTopologyWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUtilityNetworkValidateTopologyWidgetGenerated } =
        await import('./utilityNetworkValidateTopologyWidget.gb');
    return await buildDotNetUtilityNetworkValidateTopologyWidgetGenerated(jsObject, layerId, viewId);
}
