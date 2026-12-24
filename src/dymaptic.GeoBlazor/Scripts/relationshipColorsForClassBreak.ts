import { buildDotNetRelationshipColorsForClassBreakGenerated } from './relationshipColorsForClassBreak.gb';
import { buildJsRelationshipColorsForClassBreakGenerated } from './relationshipColorsForClassBreak.gb';

export function buildDotNetRelationshipColorsForClassBreak(jsObject: any): any {
    return buildDotNetRelationshipColorsForClassBreakGenerated(jsObject);
}

export function buildJsRelationshipColorsForClassBreak(dotNetObject: any): any {
    return buildJsRelationshipColorsForClassBreakGenerated(dotNetObject);
}
