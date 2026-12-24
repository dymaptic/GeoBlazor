import { buildJsValuePickerVisibleElementsGenerated } from './valuePickerVisibleElements.gb';
import { buildDotNetValuePickerVisibleElementsGenerated } from './valuePickerVisibleElements.gb';

export function buildDotNetValuePickerVisibleElements(jsObject: any): any {
    return buildDotNetValuePickerVisibleElementsGenerated(jsObject);

}

export function buildJsValuePickerVisibleElements(dotNetObject: any): any {
    return buildJsValuePickerVisibleElementsGenerated(dotNetObject);

}
