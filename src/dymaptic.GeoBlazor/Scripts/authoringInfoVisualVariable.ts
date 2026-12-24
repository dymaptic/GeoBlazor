import { buildJsAuthoringInfoVisualVariableGenerated } from './authoringInfoVisualVariable.gb';
import { buildDotNetAuthoringInfoVisualVariableGenerated } from './authoringInfoVisualVariable.gb';
export function buildJsAuthoringInfoVisualVariable(dotNetObject: any): any {
    return buildJsAuthoringInfoVisualVariableGenerated(dotNetObject);
}     

export function buildDotNetAuthoringInfoVisualVariable(jsObject: any): any {
    return buildDotNetAuthoringInfoVisualVariableGenerated(jsObject);
}
