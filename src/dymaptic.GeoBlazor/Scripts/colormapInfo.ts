import { buildJsColormapInfoGenerated } from './colormapInfo.gb';
import { buildDotNetColormapInfoGenerated } from './colormapInfo.gb';

export function buildDotNetColormapInfo(jsObject: any): any {
    return buildDotNetColormapInfoGenerated(jsObject);
}

export function buildJsColormapInfo(dotNetObject: any): any {
    return buildJsColormapInfoGenerated(dotNetObject);
}
