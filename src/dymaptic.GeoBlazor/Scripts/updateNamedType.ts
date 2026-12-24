import { buildJsUpdateNamedTypeGenerated } from './updateNamedType.gb';
import { buildDotNetUpdateNamedTypeGenerated } from './updateNamedType.gb';

export function buildDotNetUpdateNamedType(jsObject: any): any {
    return buildDotNetUpdateNamedTypeGenerated(jsObject);
}

export function buildJsUpdateNamedType(dotNetObject: any): any {
    return buildJsUpdateNamedTypeGenerated(dotNetObject);
}
