import { buildDotNetSliderVisibleElementsGenerated } from './sliderVisibleElements.gb';
import { buildJsSliderVisibleElementsGenerated } from './sliderVisibleElements.gb';

export function buildJsSliderVisibleElements(dotNetObject: any): any {
    return buildJsSliderVisibleElementsGenerated(dotNetObject);
}     

export function buildDotNetSliderVisibleElements(jsObject: any): any {
    return buildDotNetSliderVisibleElementsGenerated(jsObject);
}
