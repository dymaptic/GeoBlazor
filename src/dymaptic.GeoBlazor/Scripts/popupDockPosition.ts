import { buildDotNetPopupDockPositionGenerated } from './popupDockPosition.gb';

export function buildDotNetPopupDockPosition(jsObject: any): any {
    return buildDotNetPopupDockPositionGenerated(jsObject);
}

export async function buildJsPopupDockPosition(dotNetObject: any): Promise<any> {
    const { buildJsPopupDockPositionGenerated } = await import('./popupDockPosition.gb');
    return await buildJsPopupDockPositionGenerated(dotNetObject);
}
