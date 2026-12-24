import { buildJsFocusAreaGenerated } from './focusArea.gb';
import { buildDotNetFocusAreaGenerated } from './focusArea.gb';

export function buildJsFocusArea(dotNetObject: any): any {
    return buildJsFocusAreaGenerated(dotNetObject);
}     

export function buildDotNetFocusArea(jsObject: any): any {
    return buildDotNetFocusAreaGenerated(jsObject);
}
