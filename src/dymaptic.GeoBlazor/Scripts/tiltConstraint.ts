import { buildDotNetTiltConstraintGenerated } from './tiltConstraint.gb';
import { buildJsTiltConstraintGenerated } from './tiltConstraint.gb';

export function buildDotNetTiltConstraint(jsObject: any): any {
    return buildDotNetTiltConstraintGenerated(jsObject);
}

export function buildJsTiltConstraint(dotNetObject: any): any {
    return buildJsTiltConstraintGenerated(dotNetObject);
}
