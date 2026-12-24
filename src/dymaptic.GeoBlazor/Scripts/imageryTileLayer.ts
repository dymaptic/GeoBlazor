import ImageryTileLayerGenerated from './imageryTileLayer.gb';
import type ImageryTileLayer from '@arcgis/core/layers/ImageryTileLayer';
import {hasValue} from './geoBlazor';
import {buildDotNetSpatialReference} from './spatialReference';
import {buildDotNetExtent} from './extent';

export default class ImageryTileLayerWrapper extends ImageryTileLayerGenerated {

    constructor(layer: ImageryTileLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetImageryTileLayer(result, this.layerId, this.viewId);
    }

    async getServiceRasterInfo() {
        const jsInfo = this.layer.serviceRasterInfo;

        if (!hasValue(jsInfo) || !jsInfo) {
            return null;
        }
        const {buildDotNetFeatureSet} = await import('./featureSet');
        return {
            attributeTable: hasValue(jsInfo.attributeTable)
                ? await buildDotNetFeatureSet(jsInfo.attributeTable, null, this.viewId)
                : null,
            bandCount: jsInfo.bandCount,
            bandInfos: jsInfo.bandInfos,
            colormap: jsInfo.colormap,
            dataType: jsInfo.dataType,
            extent: buildDotNetExtent(jsInfo.extent),
            hasMultidimensionalTranspose: jsInfo.hasMultidimensionalTranspose,
            height: jsInfo.height,
            histograms: jsInfo.histograms,
            keyProperties: jsInfo.keyProperties,
            multidimensionalInfo: jsInfo.multidimensionalInfo,
            noDataValue: jsInfo.noDataValue,
            pixelSize: jsInfo.pixelSize,
            pixelType: jsInfo.pixelType,
            sensorInfo: jsInfo.sensorInfo,
            spatialReference: buildDotNetSpatialReference(jsInfo.spatialReference),
            statistics: jsInfo.statistics,
            width: jsInfo.width
        };
    }

}

export async function buildJsImageryTileLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsImageryTileLayerGenerated} = await import('./imageryTileLayer.gb');
    return await buildJsImageryTileLayerGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetImageryTileLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetImageryTileLayerGenerated} = await import('./imageryTileLayer.gb');
    return await buildDotNetImageryTileLayerGenerated(jsObject, layerId, viewId);
}
