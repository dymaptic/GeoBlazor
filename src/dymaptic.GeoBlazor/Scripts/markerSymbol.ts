export async function buildJsMarkerSymbol(
    dotNetObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    switch (dotNetObject.type) {
        case 'simple-marker':
            const {buildJsSimpleMarkerSymbol} = await import('./simpleMarkerSymbol');
            return await buildJsSimpleMarkerSymbol(dotNetObject);
        case 'picture-marker':
            const {buildJsPictureMarkerSymbol} = await import('./pictureMarkerSymbol');
            return await buildJsPictureMarkerSymbol(dotNetObject);
    }

    return null;
}

export async function buildDotNetMarkerSymbol(jsObject: any, _viewId: string | null): Promise<any> {
    switch (jsObject.type) {
        case 'simple-marker':
            const {buildDotNetSimpleMarkerSymbol} = await import('./simpleMarkerSymbol');
            return await buildDotNetSimpleMarkerSymbol(jsObject);
        case 'picture-marker':
            const {buildDotNetPictureMarkerSymbol} = await import('./pictureMarkerSymbol');
            return await buildDotNetPictureMarkerSymbol(jsObject);
    }
}
