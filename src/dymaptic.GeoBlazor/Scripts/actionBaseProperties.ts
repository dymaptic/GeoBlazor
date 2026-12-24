import { buildDotNetActionBasePropertiesGenerated } from './actionBaseProperties.gb';
import { buildJsActionBasePropertiesGenerated } from './actionBaseProperties.gb';

export function buildDotNetActionBaseProperties(jsObject: any): any {
    return buildDotNetActionBasePropertiesGenerated(jsObject);
}

export function buildJsActionBaseProperties(dotNetObject: any): any {
    return buildJsActionBasePropertiesGenerated(dotNetObject);
}
