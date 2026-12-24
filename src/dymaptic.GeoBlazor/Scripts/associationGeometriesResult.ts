import { buildDotNetAssociationGeometriesResultGenerated } from './associationGeometriesResult.gb';
import { buildJsAssociationGeometriesResultGenerated } from './associationGeometriesResult.gb';

export function buildDotNetAssociationGeometriesResult(jsObject: any): any {
    return buildDotNetAssociationGeometriesResultGenerated(jsObject);
}

export function buildJsAssociationGeometriesResult(dotNetObject: any): any {
    return buildJsAssociationGeometriesResultGenerated(dotNetObject);
}
