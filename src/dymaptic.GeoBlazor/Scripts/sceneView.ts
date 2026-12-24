import { hasValue } from './geoBlazor';
import SceneViewGenerated from './sceneView.gb';
// override generated code in this file
import type SceneView from '@arcgis/core/views/SceneView';
import { setEventListeners } from './view';
import { buildJsGoToTargetArm } from './goToTarget';
import { withAwaitedProgrammaticNavigation } from './arcGisJsInterop';
import { declaredPopupElementFor, syncDeclaredPopupDefaults } from './popupDefaults';

export async function buildJsSceneView(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsSceneViewGenerated } = await import('./sceneView.gb');
    const jsSceneView = await buildJsSceneViewGenerated(dotNetObject, layerId, viewId);
    await setEventListeners(jsSceneView, dotNetObject.dotNetComponentReference,
        dotNetObject.eventRateLimitInMilliseconds);
    return jsSceneView;
}     

export async function buildDotNetSceneView(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetSceneViewGenerated } = await import('./sceneView.gb');
    return await buildDotNetSceneViewGenerated(jsObject, layerId, viewId);
}

export default class SceneViewWrapper extends SceneViewGenerated {

    constructor(component: SceneView) {
        super(component);
    }

    // The generated goTo hands view.goTo() the GoToTarget record's property bag instead of the arm
    // it needs, so nothing moved. C# GoTo passes the arm itself (see buildJsGoToTargetArm).
    //
    // A goTo is the code moving the view, so it runs as a tracked programmatic navigation: its own extent reports are
    // dropped instead of being read as the user panning the map.
    async goTo(target: any, options?: any | null): Promise<void> {
        const paramList: any[] = [];

        if (hasValue(target)) {
            paramList.push(await buildJsGoToTargetArm(target));
        }

        const { buildJsGoToOptions3D } = await import('./goToOptions3D');

        const jsOptions: any = buildJsGoToOptions3D(options);

        if (jsOptions !== null) {
            paramList.push(jsOptions);
        }

        await withAwaitedProgrammaticNavigation(this.component, () => this.component.goTo(...paramList as [any, any]));
    }

    // A 3D view's declared <arcgis-popup> element carries the popup options, but View.openPopup does not use it:
    // PopupView builds its own Popup from the view's `popup` property and resolves a selected feature's template there.
    // Read the declaration at open time. See popupDefaults.ts.
    async openPopup(options?: any | null): Promise<void> {
        syncDeclaredPopupDefaults(this.component, declaredPopupElementFor(this.viewId));
        await super.openPopup(options);
    }

    async whenAnalysisView(analysis: any): Promise<any> {
        const paramList: any[] = [];
        const { buildJsIAnalysisViewUnion } = await import('./iAnalysisViewUnion');
        const jsAnalysis = await buildJsIAnalysisViewUnion(analysis, this.layerId, this.viewId);
        paramList.push(jsAnalysis);
        const result = await this.component.whenAnalysisView(...paramList as [any]) as any;

        if (hasValue(result)) {
            const { buildDotNetIAnalysisViewUnion } = await import('./iAnalysisViewUnion');

            return await buildDotNetIAnalysisViewUnion(result, this.layerId, this.viewId);
        }

        return null;
    }
    
}
