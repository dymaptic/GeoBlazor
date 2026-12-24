import { buildDotNetFetchImageOptionsGenerated } from './fetchImageOptions.gb';

export function buildDotNetFetchImageOptions(jsObject: any): any {
    return buildDotNetFetchImageOptionsGenerated(jsObject);
}

export async function buildJsFetchImageOptions(dotNetObject: any): Promise<any> {
    const { buildJsFetchImageOptionsGenerated } = await import('./fetchImageOptions.gb');
    return await buildJsFetchImageOptionsGenerated(dotNetObject);
}
