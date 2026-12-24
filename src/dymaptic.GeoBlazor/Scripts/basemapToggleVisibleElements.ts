import { buildDotNetBasemapToggleVisibleElementsGenerated } from './basemapToggleVisibleElements.gb';
import { buildJsBasemapToggleVisibleElementsGenerated } from './basemapToggleVisibleElements.gb';

export function buildJsBasemapToggleVisibleElements(dotNetObject: any): any {
    return buildJsBasemapToggleVisibleElementsGenerated(dotNetObject);
}     

export function buildDotNetBasemapToggleVisibleElements(jsObject: any): any {
    return buildDotNetBasemapToggleVisibleElementsGenerated(jsObject);
}
