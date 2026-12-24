import { buildDotNetTopFeaturesQueryGenerated } from './topFeaturesQuery.gb';

// override generated code in this file

export async function buildJsTopFeaturesQuery(dotNetObject: any): Promise<any> {
    const { buildJsTopFeaturesQueryGenerated } = await import('./topFeaturesQuery.gb');

    return await buildJsTopFeaturesQueryGenerated(dotNetObject);
}

export function buildDotNetTopFeaturesQuery(jsObject: any): any {
    return buildDotNetTopFeaturesQueryGenerated(jsObject);
}
