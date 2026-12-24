import { buildDotNetAssociationGenerated } from './association.gb';
import { buildJsAssociationGenerated } from './association.gb';

export function buildDotNetAssociation(jsObject: any): any {
    return buildDotNetAssociationGenerated(jsObject);
}

export function buildJsAssociation(dotNetObject: any): any {
    return buildJsAssociationGenerated(dotNetObject);
}
