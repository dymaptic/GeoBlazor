import { hasValue } from './arcGisJsInterop';
import FeaturesViewModelGenerated from './featuresViewModel.gb';
import type FeaturesViewModel from '@arcgis/core/widgets/Features/FeaturesViewModel';
import { buildDotNetGraphic } from './graphic';

export async function buildDotNetFeaturesViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeaturesViewModelGenerated } = await import('./featuresViewModel.gb');
    return await buildDotNetFeaturesViewModelGenerated(jsObject, layerId, viewId);

}

export async function buildJsFeaturesViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeaturesViewModelGenerated } = await import('./featuresViewModel.gb');
    return await buildJsFeaturesViewModelGenerated(dotNetObject, layerId, viewId);
}

export default class FeaturesViewModelWrapper extends FeaturesViewModelGenerated {

    constructor(component: FeaturesViewModel) {
        super(component);
    }

    async getPromises(): Promise<any> {
            
        if (hasValue(this.component.promises) && this.component.promises!.length > 0) {
            const results = await Promise.all(this.component.promises?.map(async i => {
                const resolvedPromise = await i;
                return resolvedPromise.map(g => buildDotNetGraphic(g, this.layerId, this.viewId));
            }));

            return results.flat();
        }
                                
        return null;
    }
    
}
