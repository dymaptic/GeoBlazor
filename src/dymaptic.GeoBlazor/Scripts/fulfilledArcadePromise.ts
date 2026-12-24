import { buildDotNetFulfilledArcadePromiseGenerated } from './fulfilledArcadePromise.gb';
import { buildJsFulfilledArcadePromiseGenerated } from './fulfilledArcadePromise.gb';
export function buildDotNetFulfilledArcadePromise(jsObject: any): any {
    return buildDotNetFulfilledArcadePromiseGenerated(jsObject);
}

export function buildJsFulfilledArcadePromise(dotNetObject: any): any {
    return buildJsFulfilledArcadePromiseGenerated(dotNetObject);
}
