import { buildDotNetImageHistogramParametersGenerated } from './imageHistogramParameters.gb';

export function buildDotNetImageHistogramParameters(jsObject: any): any {
    return buildDotNetImageHistogramParametersGenerated(jsObject);
}

export async function buildJsImageHistogramParameters(dotNetObject: any): Promise<any> {
    const { buildJsImageHistogramParametersGenerated } = await import('./imageHistogramParameters.gb');
    return await buildJsImageHistogramParametersGenerated(dotNetObject);
}
