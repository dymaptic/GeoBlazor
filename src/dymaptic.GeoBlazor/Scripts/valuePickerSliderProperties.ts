import { buildDotNetValuePickerSliderPropertiesGenerated } from './valuePickerSliderProperties.gb';
import { buildJsValuePickerSliderPropertiesGenerated } from './valuePickerSliderProperties.gb';

export function buildDotNetValuePickerSliderProperties(jsObject: any): any {
    return buildDotNetValuePickerSliderPropertiesGenerated(jsObject);
}

export function buildJsValuePickerSliderProperties(dotNetObject: any): any {
    return buildJsValuePickerSliderPropertiesGenerated(dotNetObject);
}
