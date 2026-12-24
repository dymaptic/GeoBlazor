import { buildDotNetImageIdentifyParametersGenerated } from './imageIdentifyParameters.gb';
export function buildDotNetImageIdentifyParameters(jsObject: any): any {
    return buildDotNetImageIdentifyParametersGenerated(jsObject);
}

export async function buildJsImageIdentifyParameters(dotNetObject: any): Promise<any> {
    const { buildJsImageIdentifyParametersGenerated } = await import('./imageIdentifyParameters.gb');
    return await buildJsImageIdentifyParametersGenerated(dotNetObject);
}
