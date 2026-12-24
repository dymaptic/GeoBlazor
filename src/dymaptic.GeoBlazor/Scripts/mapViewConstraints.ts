import { buildDotNetMapViewConstraintsGenerated } from './mapViewConstraints.gb';
import { buildJsMapViewConstraintsGenerated } from './mapViewConstraints.gb';

export function buildDotNetMapViewConstraints(jsObject: any): any {
    return buildDotNetMapViewConstraintsGenerated(jsObject);
}

export function buildJsMapViewConstraints(dotNetObject: any): any {
    return buildJsMapViewConstraintsGenerated(dotNetObject);
}
