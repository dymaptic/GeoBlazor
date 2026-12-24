import { buildDotNetAltitudeConstraintGenerated } from './altitudeConstraint.gb';
import { buildJsAltitudeConstraintGenerated } from './altitudeConstraint.gb';

export function buildDotNetAltitudeConstraint(jsObject: any): any {
    return buildDotNetAltitudeConstraintGenerated(jsObject);
}

export function buildJsAltitudeConstraint(dotNetObject: any): any {
    return buildJsAltitudeConstraintGenerated(dotNetObject);
}
