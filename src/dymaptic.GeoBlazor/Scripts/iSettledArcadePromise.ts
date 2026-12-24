import { buildJsISettledArcadePromiseGenerated } from './iSettledArcadePromise.gb';
import { buildDotNetISettledArcadePromiseGenerated } from './iSettledArcadePromise.gb';
export function buildDotNetISettledArcadePromise(jsObject: any): any {
    return buildDotNetISettledArcadePromiseGenerated(jsObject);
}

export function buildJsISettledArcadePromise(dotNetObject: any): any {
    return buildJsISettledArcadePromiseGenerated(dotNetObject);
}
