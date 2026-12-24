import { buildDotNetClipDistanceConstraintGenerated } from './clipDistanceConstraint.gb';
import { buildJsClipDistanceConstraintGenerated } from './clipDistanceConstraint.gb';

export function buildDotNetClipDistanceConstraint(jsObject: any): any {
    return buildDotNetClipDistanceConstraintGenerated(jsObject);
}

export function buildJsClipDistanceConstraint(dotNetObject: any): any {
    return buildJsClipDistanceConstraintGenerated(dotNetObject);
}
