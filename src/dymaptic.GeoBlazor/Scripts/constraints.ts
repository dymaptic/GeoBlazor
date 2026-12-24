import { buildDotNetConstraintsGenerated } from './constraints.gb';
import { buildJsConstraintsGenerated } from './constraints.gb';

export function buildDotNetConstraints(jsObject: any): any {
    return buildDotNetConstraintsGenerated(jsObject);
}

export function buildJsConstraints(dotNetObject: any): any {
    return buildJsConstraintsGenerated(dotNetObject);
}
