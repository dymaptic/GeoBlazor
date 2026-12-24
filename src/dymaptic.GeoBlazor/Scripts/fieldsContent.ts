import { buildJsFieldsContentGenerated } from './fieldsContent.gb';
import { buildDotNetFieldsContentGenerated } from './fieldsContent.gb';

export function buildDotNetFieldsContent(jsObject: any): any {
    return buildDotNetFieldsContentGenerated(jsObject);
}

export function buildJsFieldsContent(dotNetObject: any): any {
    return buildJsFieldsContentGenerated(dotNetObject);
}
