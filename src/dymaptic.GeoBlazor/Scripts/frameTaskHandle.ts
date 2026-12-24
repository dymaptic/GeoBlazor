// override generated code in this file
import FrameTaskHandleGenerated from './frameTaskHandle.gb';
import type {FrameTaskHandle} from '@arcgis/core/core/scheduling';

export default class FrameTaskHandleWrapper extends FrameTaskHandleGenerated {

    constructor(component: FrameTaskHandle) {
        super(component);
    }
    
}

export async function buildDotNetFrameTaskHandle(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFrameTaskHandleGenerated } = await import('./frameTaskHandle.gb');
    return await buildDotNetFrameTaskHandleGenerated(jsObject, layerId, viewId);
}

export async function buildJsFrameTaskHandle(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFrameTaskHandleGenerated } = await import('./frameTaskHandle.gb');
    return await buildJsFrameTaskHandleGenerated(dotNetObject, layerId, viewId);
}
