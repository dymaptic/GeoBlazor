import { buildJsMediaContentGenerated } from './mediaContent.gb';
import { buildDotNetMediaContentGenerated } from './mediaContent.gb';

export function buildDotNetMediaContent(jsObject: any): any {
    return buildDotNetMediaContentGenerated(jsObject);
}

export function buildJsMediaContent(dotNetObject: any): any {
    return buildJsMediaContentGenerated(dotNetObject);
}
