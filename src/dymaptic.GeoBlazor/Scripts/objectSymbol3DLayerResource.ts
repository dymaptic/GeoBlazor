import { buildJsObjectSymbol3DLayerResourceGenerated } from './objectSymbol3DLayerResource.gb';
import { buildDotNetObjectSymbol3DLayerResourceGenerated } from './objectSymbol3DLayerResource.gb';

export function buildDotNetObjectSymbol3DLayerResource(jsObject: any): any {
    return buildDotNetObjectSymbol3DLayerResourceGenerated(jsObject);
}

export function buildJsObjectSymbol3DLayerResource(dotNetObject: any): any {
    return buildJsObjectSymbol3DLayerResourceGenerated(dotNetObject);
}
