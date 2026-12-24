import { buildDotNetImageGPSInfoParametersGenerated } from './imageGPSInfoParameters.gb';

export function buildDotNetImageGPSInfoParameters(jsObject: any): any {
    return buildDotNetImageGPSInfoParametersGenerated(jsObject);
}

export async function buildJsImageGPSInfoParameters(dotNetObject: any): Promise<any> {
    const { buildJsImageGPSInfoParametersGenerated } = await import('./imageGPSInfoParameters.gb');
    return await buildJsImageGPSInfoParametersGenerated(dotNetObject);
}
