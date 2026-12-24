import { buildJsBufferParametersGenerated } from './bufferParameters.gb';
import { buildDotNetBufferParametersGenerated } from './bufferParameters.gb';

export function buildDotNetBufferParameters(jsObject: any): any {
    return buildDotNetBufferParametersGenerated(jsObject);
}

export function buildJsBufferParameters(dotNetObject: any): any {
    return buildJsBufferParametersGenerated(dotNetObject);
}
