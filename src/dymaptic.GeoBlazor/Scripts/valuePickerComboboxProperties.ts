import { buildDotNetValuePickerComboboxPropertiesGenerated } from './valuePickerComboboxProperties.gb';
import { buildJsValuePickerComboboxPropertiesGenerated } from './valuePickerComboboxProperties.gb';

export function buildDotNetValuePickerComboboxProperties(jsObject: any): any {
    return buildDotNetValuePickerComboboxPropertiesGenerated(jsObject);
}

export function buildJsValuePickerComboboxProperties(dotNetObject: any): any {
    return buildJsValuePickerComboboxPropertiesGenerated(dotNetObject);
}
