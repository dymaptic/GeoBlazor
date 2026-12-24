import ViewAnimationGenerated from './viewAnimation.gb';
// override generated code in this file
import type ViewAnimation from '@arcgis/core/views/ViewAnimation';

export async function buildJsViewAnimation(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsViewAnimationGenerated } = await import('./viewAnimation.gb');
    return await buildJsViewAnimationGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetViewAnimation(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetViewAnimationGenerated } = await import('./viewAnimation.gb');
    return await buildDotNetViewAnimationGenerated(jsObject, layerId, viewId);
}

export default class ViewAnimationWrapper extends ViewAnimationGenerated {

    constructor(component: ViewAnimation) {
        super(component);
    }
    
}
