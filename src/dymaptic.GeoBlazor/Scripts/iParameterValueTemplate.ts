import { buildDotNetIParameterValueTemplateGenerated } from './iParameterValueTemplate.gb';
import { buildJsIParameterValueTemplateGenerated } from './iParameterValueTemplate.gb';

export function buildDotNetIParameterValueTemplate(jsObject: any): any {
    return buildDotNetIParameterValueTemplateGenerated(jsObject);
}

export function buildJsIParameterValueTemplate(dotNetObject: any): any {
    return buildJsIParameterValueTemplateGenerated(dotNetObject);
}
