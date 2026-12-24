import { buildJsBasemapLayerListVisibleElementsGenerated } from './basemapLayerListVisibleElements.gb';
import { buildDotNetBasemapLayerListVisibleElementsGenerated } from './basemapLayerListVisibleElements.gb';

export function buildDotNetBasemapLayerListVisibleElements(jsObject: any): any {
    return buildDotNetBasemapLayerListVisibleElementsGenerated(jsObject);
}

export function buildJsBasemapLayerListVisibleElements(dotNetObject: any): any {
    return buildJsBasemapLayerListVisibleElementsGenerated(dotNetObject);
}
