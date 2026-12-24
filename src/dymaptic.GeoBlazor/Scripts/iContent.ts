import { buildDotNetIContentGenerated } from './iContent.gb';
import { hasValue } from './arcGisJsInterop';
import { buildJsAttachmentsContent } from './attachmentsContent';
import { buildJsCustomContent } from './customContent';
import { buildJsExpressionContent } from './expressionContent';
import { buildJsFieldsContent } from './fieldsContent';
import { sanitize } from './geoBlazor';
import { buildJsMediaContent } from './mediaContent';
import { buildJsRelationshipContent } from './relationshipContent';
import { buildJsTextContent } from './textContent';
import { buildJsUtilityNetworkAssociationsContent } from './utilityNetworkAssociationsContent';

export function buildDotNetIContent(jsObject: any): any {
    return buildDotNetIContentGenerated(jsObject);
}

export function buildJsIContent(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    if (!hasValue(dotNetObject)) {
        return null;
    }
        
    switch (dotNetObject.type) {
        case 'attachments':
            return buildJsAttachmentsContent(dotNetObject);
    
        case 'custom':
            try {
                return buildJsCustomContent(dotNetObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'expression':
            return buildJsExpressionContent(dotNetObject);
    
        case 'fields':
            return buildJsFieldsContent(dotNetObject);
    
        case 'media':
            return buildJsMediaContent(dotNetObject);
    
        case 'relationship':
            return buildJsRelationshipContent(dotNetObject);
    
        case 'text':
            return buildJsTextContent(dotNetObject);
    
        case 'utility-network-associations':
            try {
                return buildJsUtilityNetworkAssociationsContent(dotNetObject);
            } catch (e) {
                throw e;
            }
        default: 
            return sanitize(dotNetObject);
    }
}
