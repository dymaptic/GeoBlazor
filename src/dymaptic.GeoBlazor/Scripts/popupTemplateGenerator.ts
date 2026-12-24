import PopupTemplateGeneratorGenerated from './popupTemplateGenerator.gb';
import type * as templates from '@arcgis/core/smartMapping/popup/templates';
// override generated code in this file
import * as popupTemplateGenerator from '@arcgis/core/smartMapping/popup/templates.js';
import * as clusterPopupTemplateGenerator from '@arcgis/core/smartMapping/popup/clusters.js';
import {hasValue} from './geoBlazor';

export async function buildJsPopupTemplateGenerator(
    _dotNetObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    // not used
}     

export async function buildDotNetPopupTemplateGenerator(
    _jsObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    // not used
}

export default class PopupTemplateGeneratorWrapper extends PopupTemplateGeneratorGenerated {

    constructor(component: typeof templates) {
        super(component);
    }

    async getClusterTemplates(parameters: any): Promise<any> {
        const paramList: any[] = [];
        const { buildJsTemplatesGetTemplatesParams } = await import('./templatesGetTemplatesParams');

        const jsparameters: any = await buildJsTemplatesGetTemplatesParams(parameters, this.layerId, this.viewId);
        paramList.push(jsparameters);
        const result = await clusterPopupTemplateGenerator.getTemplates(...paramList as [any]) as any;
        if (hasValue(result)) {
            const { buildDotNetTemplates } = await import('./templates');
            return buildDotNetTemplates(result);
        }

        return null;
    }

    // Override: the generated getTemplates calls this.component.getTemplates, but this wrapper is
    // constructed with no component (the smartMapping templates API is a module, not an instance),
    // so this.component is undefined and the generated call throws/hangs. Route to the imported
    // module instead, mirroring getClusterTemplates.
    async getTemplates(parameters: any): Promise<any> {
        const { buildJsTemplatesGetTemplatesParams } = await import('./templatesGetTemplatesParams');
        const jsparameters: any = await buildJsTemplatesGetTemplatesParams(parameters, this.layerId, this.viewId);
        const result = await popupTemplateGenerator.getTemplates(jsparameters) as any;
        if (hasValue(result)) {
            const { buildDotNetTemplates } = await import('./templates');
            return buildDotNetTemplates(result);
        }

        return null;
    }

}
