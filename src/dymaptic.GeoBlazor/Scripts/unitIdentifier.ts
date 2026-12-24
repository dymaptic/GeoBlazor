import { buildDotNetUnitIdentifierGenerated } from './unitIdentifier.gb';
import { buildJsUnitIdentifierGenerated } from './unitIdentifier.gb';

export function buildDotNetUnitIdentifier(jsObject: any): any {
    return buildDotNetUnitIdentifierGenerated(jsObject);
}

export function buildJsUnitIdentifier(dotNetObject: any): any {
    return buildJsUnitIdentifierGenerated(dotNetObject);
}
