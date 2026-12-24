import { buildJsValuePickerSliderVisibleElementsGenerated } from './valuePickerSliderVisibleElements.gb';
import { buildDotNetValuePickerSliderVisibleElementsGenerated } from './valuePickerSliderVisibleElements.gb';

export function buildDotNetValuePickerSliderVisibleElements(jsObject: any): any {
    return buildDotNetValuePickerSliderVisibleElementsGenerated(jsObject);
}

export function buildJsValuePickerSliderVisibleElements(dotNetObject: any): any {
    return buildJsValuePickerSliderVisibleElementsGenerated(dotNetObject);
}
