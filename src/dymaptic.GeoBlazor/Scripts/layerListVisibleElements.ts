import { buildDotNetLayerListVisibleElementsGenerated } from './layerListVisibleElements.gb';
import { buildJsLayerListVisibleElementsGenerated } from './layerListVisibleElements.gb';

export function buildJsLayerListVisibleElements(dotNetObject: any): any {
    return buildJsLayerListVisibleElementsGenerated(dotNetObject);
}     

export function buildDotNetLayerListVisibleElements(jsObject: any): any {
    return buildDotNetLayerListVisibleElementsGenerated(jsObject);
}
