import MeshComponentGenerated from './meshComponent.gb';
// override generated code in this file
import MeshComponent from '@arcgis/core/geometry/support/MeshComponent';
import { arcGisObjectRefs, hasValue, jsObjectRefs, sanitize } from './geoBlazor';
import { buildJsMeshMaterial } from './meshMaterial';
import { buildJsMeshMaterialMetallicRoughness } from './meshMaterialMetallicRoughness';

export function buildJsMeshComponent(dotNetObject: any): any {
    // A hand-written builder replaces the generated one, so it has to register the object itself: the generated
    // builder registers every component it builds. Without this, getJsComponent(id) never resolves a MeshComponent,
    // and getOrBuildJsComponent rebuilds one on every call because it looks the id up in arcGisObjectRefs
    // (GeoBlazor issue #1203).
    const properties : any = {};

    if (hasValue(dotNetObject.faces)) {
        properties.faces = dotNetObject.faces;
    }
    if (hasValue(dotNetObject.material)) {
        const material = dotNetObject.material;
        if (hasValue(material.id) && Object.hasOwn(arcGisObjectRefs, material.id) &&
            hasValue(arcGisObjectRefs[material.id])) {
            properties.material = arcGisObjectRefs[material.id];
        } else {
            // A Mesh arrives through protobuf, whose material record carries no geoBlazorClassName. ArcGIS itself
            // picks the metallic-roughness class from these fields (MeshComponent.castMaterial); restore the marker so
            // the generated material builder runs and builds and registers each MeshTexture instead of leaving a
            // plain texture object for ArcGIS to detach when the material is assigned.
            const materialClassName = hasValue(material.geoBlazorClassName)
                ? material.geoBlazorClassName
                : ('metallic' in material || 'roughness' in material || 'metallicRoughnessTexture' in material
                    ? 'MeshMaterialMetallicRoughness'
                    : 'MeshMaterial');

            if (materialClassName === 'MeshMaterial' || materialClassName === 'MeshMaterialMetallicRoughness') {
                const materialObject = materialClassName === material.geoBlazorClassName
                    ? material
                    : { ...material, geoBlazorClassName: materialClassName };

                properties.material = materialClassName === 'MeshMaterial'
                    ? buildJsMeshMaterial(materialObject)
                    : buildJsMeshMaterialMetallicRoughness(materialObject);
            } else {
                properties.material = sanitize(material);
            }
        }
    }
    if (hasValue(dotNetObject.name)) {
        properties.name = dotNetObject.name;
    }
    if (hasValue(dotNetObject.shading)) {
        properties.shading = dotNetObject.shading;
    }

    const jsMeshComponent = new MeshComponent(properties);
    const meshComponentWrapper = new MeshComponentWrapper(jsMeshComponent);
    meshComponentWrapper.geoBlazorId = dotNetObject.id;
    meshComponentWrapper.dotNetComponentReference = dotNetObject.dotNetComponentReference;
    jsObjectRefs[dotNetObject.id] = meshComponentWrapper;
    arcGisObjectRefs[dotNetObject.id] = jsMeshComponent;

    return jsMeshComponent;
}

export function buildDotNetMeshComponent(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetMeshComponent: any = {};
    if (hasValue(jsObject.faces)) {
        dotNetMeshComponent.faces = jsObject.faces;
    }
    if (hasValue(jsObject.material)) {
        dotNetMeshComponent.material = jsObject.material;
    }
    if (hasValue(jsObject.name)) {
        dotNetMeshComponent.name = jsObject.name;
    }
    if (hasValue(jsObject.shading)) {
        dotNetMeshComponent.shading = jsObject.shading;
    }

    return dotNetMeshComponent;
}

export default class MeshComponentWrapper extends MeshComponentGenerated {

    constructor(component: MeshComponent) {
        super(component);
    }

}
