import { buildJsTrimExtendParametersGenerated } from './trimExtendParameters.gb';
import { buildDotNetTrimExtendParametersGenerated } from './trimExtendParameters.gb';

export function buildDotNetTrimExtendParameters(jsObject: any): any {
    return buildDotNetTrimExtendParametersGenerated(jsObject);
}

export function buildJsTrimExtendParameters(dotNetObject: any): any {
    return buildJsTrimExtendParametersGenerated(dotNetObject);
}
