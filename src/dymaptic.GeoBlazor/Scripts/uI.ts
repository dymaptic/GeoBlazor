// override generated code in this file
import UIGenerated from './uI.gb';
import type UI from '@arcgis/core/views/ui/UI';

export default class UIWrapper extends UIGenerated {

    constructor(component: UI) {
        super(component);
    }
    
}

export async function buildJsUI(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsUIGenerated } = await import('./uI.gb');
    return await buildJsUIGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetUI(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetUIGenerated } = await import('./uI.gb');
    return await buildDotNetUIGenerated(jsObject, layerId, viewId);
}
