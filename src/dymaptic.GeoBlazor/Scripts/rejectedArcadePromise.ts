import { buildJsRejectedArcadePromiseGenerated } from './rejectedArcadePromise.gb';
import { buildDotNetRejectedArcadePromiseGenerated } from './rejectedArcadePromise.gb';

export function buildDotNetRejectedArcadePromise(jsObject: any): any {
    return buildDotNetRejectedArcadePromiseGenerated(jsObject);
}

export function buildJsRejectedArcadePromise(dotNetObject: any): any {
    return buildJsRejectedArcadePromiseGenerated(dotNetObject);
}
