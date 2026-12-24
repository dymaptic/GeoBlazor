import { buildDotNetVerifyCircuitsParametersGenerated } from './verifyCircuitsParameters.gb';
import { buildJsVerifyCircuitsParametersGenerated } from './verifyCircuitsParameters.gb';

export function buildDotNetVerifyCircuitsParameters(jsObject: any): any {
    return buildDotNetVerifyCircuitsParametersGenerated(jsObject);
}

export function buildJsVerifyCircuitsParameters(dotNetObject: any): any {
    return buildJsVerifyCircuitsParametersGenerated(dotNetObject);
}
