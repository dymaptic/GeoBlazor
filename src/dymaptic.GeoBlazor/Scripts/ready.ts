import { buildDotNetReadyGenerated } from './ready.gb';
import { buildJsReadyGenerated } from './ready.gb';

export function buildDotNetReady(jsObject: any): any {
    return buildDotNetReadyGenerated(jsObject);
}

export function buildJsReady(dotNetObject: any): any {
    return buildJsReadyGenerated(dotNetObject);
}
