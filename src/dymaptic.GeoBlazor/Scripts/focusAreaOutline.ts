import { buildDotNetFocusAreaOutlineGenerated } from './focusAreaOutline.gb';
import { buildJsFocusAreaOutlineGenerated } from './focusAreaOutline.gb';

export function buildJsFocusAreaOutline(dotNetObject: any): any {
    return buildJsFocusAreaOutlineGenerated(dotNetObject);
}     

export function buildDotNetFocusAreaOutline(jsObject: any): any {
    return buildDotNetFocusAreaOutlineGenerated(jsObject);
}
