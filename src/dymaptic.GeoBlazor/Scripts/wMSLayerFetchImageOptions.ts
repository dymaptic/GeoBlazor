import { buildDotNetWMSLayerFetchImageOptionsGenerated } from './wMSLayerFetchImageOptions.gb';

export function buildDotNetWMSLayerFetchImageOptions(jsObject: any): any {
    return buildDotNetWMSLayerFetchImageOptionsGenerated(jsObject);
}

export async function buildJsWMSLayerFetchImageOptions(dotNetObject: any): Promise<any> {
    const { buildJsWMSLayerFetchImageOptionsGenerated } = await import('./wMSLayerFetchImageOptions.gb');
    return await buildJsWMSLayerFetchImageOptionsGenerated(dotNetObject);
}
