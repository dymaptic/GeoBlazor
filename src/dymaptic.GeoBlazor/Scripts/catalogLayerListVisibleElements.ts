import { buildDotNetCatalogLayerListVisibleElementsGenerated } from './catalogLayerListVisibleElements.gb';
import { buildJsCatalogLayerListVisibleElementsGenerated } from './catalogLayerListVisibleElements.gb';

export function buildJsCatalogLayerListVisibleElements(dotNetObject: any): any {
    return buildJsCatalogLayerListVisibleElementsGenerated(dotNetObject);
}     

export function buildDotNetCatalogLayerListVisibleElements(jsObject: any): any {
    return buildDotNetCatalogLayerListVisibleElementsGenerated(jsObject);
}
