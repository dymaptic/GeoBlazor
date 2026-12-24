import { buildDotNetDynamicMapLayerGenerated } from './dynamicMapLayer.gb';
import { buildJsDynamicMapLayerGenerated } from './dynamicMapLayer.gb';

export function buildJsDynamicMapLayer(dotNetObject: any): any {
    return buildJsDynamicMapLayerGenerated(dotNetObject);
}     

export function buildDotNetDynamicMapLayer(jsObject: any): any {
    return buildDotNetDynamicMapLayerGenerated(jsObject);
}
