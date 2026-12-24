import { buildDotNetGraphicColorGenerated } from './graphicColor.gb';
import { buildJsGraphicColorGenerated } from './graphicColor.gb';

export function buildDotNetGraphicColor(jsObject: any): any {
    return buildDotNetGraphicColorGenerated(jsObject);
}

export function buildJsGraphicColor(dotNetObject: any): any {
    return buildJsGraphicColorGenerated(dotNetObject);
}
