import { buildDotNetNavigationConstraintGenerated } from './navigationConstraint.gb';
import { buildJsNavigationConstraintGenerated } from './navigationConstraint.gb';

export function buildDotNetNavigationConstraint(jsObject: any): any {
    return buildDotNetNavigationConstraintGenerated(jsObject);
}

export function buildJsNavigationConstraint(dotNetObject: any): any {
    return buildJsNavigationConstraintGenerated(dotNetObject);
}
