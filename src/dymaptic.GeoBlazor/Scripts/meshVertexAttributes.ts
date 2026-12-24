// override generated code in this file

import MeshVertexAttributes from '@arcgis/core/geometry/support/MeshVertexAttributes';
import { arcGisObjectRefs, hasValue, jsObjectRefs } from './geoBlazor';

export function buildJsMeshVertexAttributes(dotNetObject: any): any {
    // A hand-written builder replaces the generated one, so it has to register the object itself: the generated
    // builder registers every component it builds. Without this, getJsComponent(id) never resolves a
    // MeshVertexAttributes, so its generated getters always fall back to the .NET value (GeoBlazor issue #1203).
    const properties: any = {};

    if (hasValue(dotNetObject.color)) {
        properties.color = dotNetObject.color;
    }
    if (hasValue(dotNetObject.normal)) {
        properties.normal = dotNetObject.normal;
    }
    if (hasValue(dotNetObject.position)) {
        properties.position = dotNetObject.position;
    }
    if (hasValue(dotNetObject.tangent)) {
        properties.tangent = dotNetObject.tangent;
    }
    if (hasValue(dotNetObject.uv)) {
        properties.uv = dotNetObject.uv;
    }

    // Construct the real class, not a plain object: ArcGIS casts a plain vertex-attributes object to a fresh
    // MeshVertexAttributes when it is assigned to a Mesh, which leaves the registered object detached from the geometry
    // and a later SetUv updates the copy instead of the mesh.
    const jsMeshVertexAttributes = new MeshVertexAttributes(properties);

    jsObjectRefs[dotNetObject.id] = jsMeshVertexAttributes;
    arcGisObjectRefs[dotNetObject.id] = jsMeshVertexAttributes;

    return jsMeshVertexAttributes;
}     

export function buildDotNetMeshVertexAttributes(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetMeshVertexAttributes: any = {};
    
    if (hasValue(jsObject.color)) {
        dotNetMeshVertexAttributes.color = jsObject.color;
    }
    if (hasValue(jsObject.normal)) {
        dotNetMeshVertexAttributes.normal = jsObject.normal;
    }
    if (hasValue(jsObject.position)) {
        dotNetMeshVertexAttributes.position = jsObject.position;
    }
    if (hasValue(jsObject.tangent)) {
        dotNetMeshVertexAttributes.tangent = jsObject.tangent;
    }
    if (hasValue(jsObject.uv)) {
        dotNetMeshVertexAttributes.uv = jsObject.uv;
    }

    return dotNetMeshVertexAttributes;
}
