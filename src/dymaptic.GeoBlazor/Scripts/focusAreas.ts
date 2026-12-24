import { buildJsFocusAreasGenerated } from './focusAreas.gb';
import { buildDotNetFocusAreasGenerated } from './focusAreas.gb';

export function buildJsFocusAreas(dotNetObject: any): any {
    return buildJsFocusAreasGenerated(dotNetObject);
}     

export function buildDotNetFocusAreas(jsObject: any): any {
    return buildDotNetFocusAreasGenerated(jsObject);
}
