import { buildDotNetFocusAreaPropertiesGenerated } from './focusAreaProperties.gb';
import { buildJsFocusAreaPropertiesGenerated } from './focusAreaProperties.gb';

export function buildDotNetFocusAreaProperties(jsObject: any): any {
    return buildDotNetFocusAreaPropertiesGenerated(jsObject);
}

export function buildJsFocusAreaProperties(dotNetObject: any): any {
    return buildJsFocusAreaPropertiesGenerated(dotNetObject);
}
