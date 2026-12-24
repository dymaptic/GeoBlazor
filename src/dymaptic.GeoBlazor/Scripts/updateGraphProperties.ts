import { buildJsUpdateGraphPropertiesGenerated } from './updateGraphProperties.gb';
import { buildDotNetUpdateGraphPropertiesGenerated } from './updateGraphProperties.gb';

export function buildDotNetUpdateGraphProperties(jsObject: any): any {
    return buildDotNetUpdateGraphPropertiesGenerated(jsObject);
}

export function buildJsUpdateGraphProperties(dotNetObject: any): any {
    return buildJsUpdateGraphPropertiesGenerated(dotNetObject);
}
