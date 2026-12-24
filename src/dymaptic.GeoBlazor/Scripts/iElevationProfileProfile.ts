import { buildDotNetIElevationProfileProfileGenerated } from './iElevationProfileProfile.gb';
export function buildDotNetIElevationProfileProfile(jsObject: any): any {
    return buildDotNetIElevationProfileProfileGenerated(jsObject);
}

export async function buildJsIElevationProfileProfile(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIElevationProfileProfileGenerated } = await import('./iElevationProfileProfile.gb');
    return await buildJsIElevationProfileProfileGenerated(dotNetObject, layerId, viewId);
}
