import { buildDotNetDiscreteOptionsGenerated } from './discreteOptions.gb';
import { buildJsDiscreteOptionsGenerated } from './discreteOptions.gb';

export function buildDotNetDiscreteOptions(jsObject: any): any {
    return buildDotNetDiscreteOptionsGenerated(jsObject);
}

export function buildJsDiscreteOptions(dotNetObject: any): any {
    return buildJsDiscreteOptionsGenerated(dotNetObject);
}
