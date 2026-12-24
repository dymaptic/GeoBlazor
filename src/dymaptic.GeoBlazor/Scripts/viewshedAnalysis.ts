// override generated code in this file
import ViewshedAnalysisGenerated from './viewshedAnalysis.gb';
import type ViewshedAnalysis from '@arcgis/core/analysis/ViewshedAnalysis';

export default class ViewshedAnalysisWrapper extends ViewshedAnalysisGenerated {

    constructor(component: ViewshedAnalysis) {
        super(component);
    }

}

export async function buildDotNetViewshedAnalysis(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetViewshedAnalysisGenerated } = await import('./viewshedAnalysis.gb');
    return await buildDotNetViewshedAnalysisGenerated(jsObject, layerId, viewId);
}

export async function buildJsViewshedAnalysis(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsViewshedAnalysisGenerated } = await import('./viewshedAnalysis.gb');
    return await buildJsViewshedAnalysisGenerated(dotNetObject, layerId, viewId);
}
