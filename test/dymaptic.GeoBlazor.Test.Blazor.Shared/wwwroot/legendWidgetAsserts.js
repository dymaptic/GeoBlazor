import {getView} from "./testRunner.js";

export function assertHasContent(methodName) {
    let view = getView(methodName);
    // Legacy path (pre-v5): widget registered in view.ui._components.
    let legendWidget = view.ui._components?.find(c => c.widget?.declaredClass === 'esri.widgets.Legend')?.widget;
    // v5: LegendWidget renders as the <arcgis-legend> web component. Read activeLayerInfos off the
    // element (or its wrapped widget/viewModel).
    if (!legendWidget) {
        let legendEl = document.querySelector('arcgis-legend');
        legendWidget = legendEl?.activeLayerInfos !== undefined
            ? legendEl
            : (legendEl?.widget ?? legendEl?.viewModel ?? legendEl);
    }
    let items = legendWidget?.activeLayerInfos?.items ?? legendWidget?.activeLayerInfos;
    if (items === undefined || items.length === 0) {
        throw new Error(`No legend content`);
    }

    return 1;
}

export function assertLayerInfosTitle(methodName, expectedTitle) {
    let legendEl = document.querySelector('arcgis-legend');

    if (!legendEl) {
        throw new Error('No arcgis-legend element on the page');
    }

    let widget = legendEl.widget ?? legendEl;
    let infos = widget.layerInfos?.items ?? widget.layerInfos;

    if (infos === undefined || infos === null) {
        throw new Error('The legend exposes no layerInfos');
    }

    let list = Array.from(infos);

    if (list.length !== 1) {
        throw new Error(`Expected one configured layerInfo, got ${list.length}`);
    }

    if (list[0].title !== expectedTitle) {
        throw new Error(`Legend layerInfo title was '${list[0].title}', expected '${expectedTitle}'`);
    }

    return 1;
}
