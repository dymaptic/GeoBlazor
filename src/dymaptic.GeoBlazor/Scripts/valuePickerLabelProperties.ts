import { buildDotNetValuePickerLabelPropertiesGenerated } from './valuePickerLabelProperties.gb';
import { buildJsValuePickerLabelPropertiesGenerated } from './valuePickerLabelProperties.gb';

export function buildDotNetValuePickerLabelProperties(jsObject: any): any {
    return buildDotNetValuePickerLabelPropertiesGenerated(jsObject);
}

export function buildJsValuePickerLabelProperties(dotNetObject: any): any {
    return buildJsValuePickerLabelPropertiesGenerated(dotNetObject);
}
