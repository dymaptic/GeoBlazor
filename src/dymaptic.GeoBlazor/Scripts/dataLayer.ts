import { buildJsDataLayerGenerated } from './dataLayer.gb';
import { buildDotNetDataLayerGenerated } from './dataLayer.gb';

export function buildDotNetDataLayer(jsObject: any): any {
    return buildDotNetDataLayerGenerated(jsObject);
}

export function buildJsDataLayer(dotNetObject: any): any {
    return buildJsDataLayerGenerated(dotNetObject);
}
