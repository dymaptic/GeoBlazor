import { buildDotNetPrintTemplatePropertiesGenerated } from './printTemplateProperties.gb';
import { buildJsPrintTemplatePropertiesGenerated } from './printTemplateProperties.gb';

export function buildDotNetPrintTemplateProperties(jsObject: any): any {
    return buildDotNetPrintTemplatePropertiesGenerated(jsObject);
}

export function buildJsPrintTemplateProperties(dotNetObject: any): any {
    return buildJsPrintTemplatePropertiesGenerated(dotNetObject);
}
