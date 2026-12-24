import { buildDotNetFlowRendererPropertiesGenerated } from './flowRendererProperties.gb';
import { buildJsFlowRendererPropertiesGenerated } from './flowRendererProperties.gb';

export function buildDotNetFlowRendererProperties(jsObject: any): any {
    return buildDotNetFlowRendererPropertiesGenerated(jsObject);
}

export function buildJsFlowRendererProperties(dotNetObject: any): any {
    return buildJsFlowRendererPropertiesGenerated(dotNetObject);
}
