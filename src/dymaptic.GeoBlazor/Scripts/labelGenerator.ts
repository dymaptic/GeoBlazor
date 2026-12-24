import {arcGisObjectRefs, hasValue} from './geoBlazor';
import * as binLabelGenerator from '@arcgis/core/smartMapping/labels/bins.js';
import * as clusterLabelGenerator from '@arcgis/core/smartMapping/labels/clusters.js';
import type MapView from '@arcgis/core/views/MapView';
import { buildDotNetLabelClass } from './labelClass';
import BaseComponent from './baseComponent';
import type Layer from '@arcgis/core/layers/Layer';

export default class LabelGeneratorWrapper extends BaseComponent {
    async getBinLabelSchemes(layerId: string, viewId: string | null, field: string | null, renderer: any | null) {
        const { buildJsRenderer } = await import('./renderer');
        const jsParams: any = {
            layer: arcGisObjectRefs[layerId] as Layer
        };

        if (hasValue(renderer)) {
            jsParams.renderer = await buildJsRenderer(renderer, layerId, viewId) ?? undefined;
        }
        if (hasValue(field)) {
            jsParams.field = field;
        }
        
        const results = await binLabelGenerator.getLabelSchemes(jsParams);
        const dnResult: any = {};
        
        if (hasValue(results?.primaryScheme)) {
            dnResult.primaryScheme = {};
            if (hasValue(results!.primaryScheme.fieldName)) {
                dnResult.primaryScheme.fieldName = results!.primaryScheme.fieldName;
            }
            if (hasValue(results!.primaryScheme.name)) {
                dnResult.primaryScheme.name = results!.primaryScheme.name;
            }
            if (hasValue(results!.primaryScheme.labelingInfo)) {
                dnResult.primaryScheme.labelingInfo = await Promise.all(
                    results!.primaryScheme.labelingInfo.map(async (li) => await buildDotNetLabelClass(li)));
            }
        }
        
        if (hasValue(results?.secondarySchemes)) {
            dnResult.secondarySchemes = [];
            for (let i = 0; i < results!.secondarySchemes.length; i++) {
                const secondaryScheme = results!.secondarySchemes[i];
                dnResult.secondarySchemes[i] = {};
                if (hasValue(secondaryScheme.fieldName)) {
                    dnResult.secondarySchemes[i].fieldName = secondaryScheme.fieldName;
                }
                if (hasValue(secondaryScheme.name)) {
                    dnResult.secondarySchemes[i].name = secondaryScheme.name;
                }
                if (hasValue(secondaryScheme.labelingInfo)) {
                    dnResult.secondarySchemes[i].labelingInfo = await Promise.all(
                        secondaryScheme.labelingInfo.map(async (li) => await buildDotNetLabelClass(li)));
                }
            }
        }
        return dnResult;
    }

    async getClusterLabelSchemes(layerId: string, viewId: string | null, field: string | null, renderer: any | null) {
        const { buildJsRenderer } = await import('./renderer');
        const jsParams: any = {
            layer: arcGisObjectRefs[layerId] as Layer,
        };
        if (hasValue(viewId) && arcGisObjectRefs.hasOwnProperty(viewId!)) {
            jsParams.view = arcGisObjectRefs[viewId!] as MapView;
        }
        if (hasValue(renderer)) {
            jsParams.renderer = await buildJsRenderer(renderer, layerId, viewId) ?? undefined;
        }
        if (hasValue(field)) {
            jsParams.field = field;
        }

        const results = await clusterLabelGenerator.getLabelSchemes(jsParams);
        const dnResult: any = {};
        
        if (hasValue(results?.primaryScheme)) {
            dnResult.primaryScheme = {};
            if (hasValue(results!.primaryScheme.fieldName)) {
                dnResult.primaryScheme.fieldName = results!.primaryScheme.fieldName;
            }
            if (hasValue(results!.primaryScheme.name)) {
                dnResult.primaryScheme.name = results!.primaryScheme.name;
            }
            if (hasValue(results!.primaryScheme.labelingInfo)) {
                dnResult.primaryScheme.labelingInfo = await Promise.all(
                    results!.primaryScheme.labelingInfo.map(async (li) => await buildDotNetLabelClass(li)));
            }
            if (hasValue(results!.primaryScheme.clusterMinSize)) {
                dnResult.primaryScheme.clusterMinSize = results!.primaryScheme.clusterMinSize;
            }
        }
        if (hasValue(results?.secondarySchemes)) {
            dnResult.secondarySchemes = [];
            for (let i = 0; i < results!.secondarySchemes.length; i++) {
                const secondaryScheme = results!.secondarySchemes[i];
                dnResult.secondarySchemes[i] = {};
                if (hasValue(secondaryScheme.fieldName)) {
                    dnResult.secondarySchemes[i].fieldName = secondaryScheme.fieldName;
                }
                if (hasValue(secondaryScheme.name)) {
                    dnResult.secondarySchemes[i].name = secondaryScheme.name;
                }
                if (hasValue(secondaryScheme.labelingInfo)) {
                    dnResult.secondarySchemes[i].labelingInfo = await Promise.all(
                        secondaryScheme.labelingInfo.map(async (li) => await buildDotNetLabelClass(li)));
                }
                if (hasValue(secondaryScheme.clusterMinSize)) {
                    dnResult.secondarySchemes[i].clusterMinSize = secondaryScheme.clusterMinSize;
                }
            }
        }
        
        return dnResult;
    }
}