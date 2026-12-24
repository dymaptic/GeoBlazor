// override generated code in this file
import PortalGenerated, {buildJsPortalGenerated} from './portal.gb';
import type Portal from '@arcgis/core/portal/Portal';

export async function buildJsPortal(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    return await buildJsPortalGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetPortal(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetPortalGenerated } = await import('./portal.gb');
    return await buildDotNetPortalGenerated(jsObject, layerId, viewId);
}

export default class PortalWrapper extends PortalGenerated {

    constructor(component: Portal) {
        super(component);
    }
    
}
