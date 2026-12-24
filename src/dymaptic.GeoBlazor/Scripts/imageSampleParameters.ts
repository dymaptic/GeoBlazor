import { buildDotNetImageSampleParametersGenerated } from './imageSampleParameters.gb';

export function buildDotNetImageSampleParameters(jsObject: any): any {
    return buildDotNetImageSampleParametersGenerated(jsObject);
}

export async function buildJsImageSampleParameters(dotNetObject: any): Promise<any> {
    const { buildJsImageSampleParametersGenerated } = await import('./imageSampleParameters.gb');
    return await buildJsImageSampleParametersGenerated(dotNetObject);
}
