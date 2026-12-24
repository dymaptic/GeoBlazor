import { buildDotNetCustomElementAxesGenerated } from './customElementAxes.gb';
import { buildJsCustomElementAxesGenerated } from './customElementAxes.gb';

export function buildDotNetCustomElementAxes(jsObject: any): any {
    return buildDotNetCustomElementAxesGenerated(jsObject);
}

export function buildJsCustomElementAxes(dotNetObject: any): any {
    return buildJsCustomElementAxesGenerated(dotNetObject);
}
