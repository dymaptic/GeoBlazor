import FeaturesContentGenerated from './featuresContent.gb';
export async function buildDotNetFeaturesContent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeaturesContentGenerated } = await import('./featuresContent.gb');
    return await buildDotNetFeaturesContentGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeaturesContent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeaturesContentGenerated } = await import('./featuresContent.gb');
    return await buildJsFeaturesContentGenerated(dotNetObject, layerId, viewId);
}

export default class FeaturesContentWrapper extends FeaturesContentGenerated {

    constructor(component: any) {
        super(component);
    }

}
