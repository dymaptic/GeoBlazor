import { buildDotNetGradientStopInfoGenerated } from './gradientStopInfo.gb';
import { buildJsGradientStopInfoGenerated } from './gradientStopInfo.gb';

export function buildDotNetGradientStopInfo(jsObject: any): any {
    return buildDotNetGradientStopInfoGenerated(jsObject);
}

export function buildJsGradientStopInfo(dotNetObject: any): any {
    return buildJsGradientStopInfoGenerated(dotNetObject);
}
