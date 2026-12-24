import type LinkChartLayoutSwitcherViewModel from '@arcgis/core/widgets/LinkChartLayoutSwitcher/LinkChartLayoutSwitcherViewModel';
import LinkChartLayoutSwitcherViewModelGenerated from './linkChartLayoutSwitcherViewModel.gb';
export async function buildDotNetLinkChartLayoutSwitcherViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLinkChartLayoutSwitcherViewModelGenerated } =
        await import('./linkChartLayoutSwitcherViewModel.gb');
    return await buildDotNetLinkChartLayoutSwitcherViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsLinkChartLayoutSwitcherViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLinkChartLayoutSwitcherViewModelGenerated } = await import('./linkChartLayoutSwitcherViewModel.gb');
    return await buildJsLinkChartLayoutSwitcherViewModelGenerated(dotNetObject, layerId, viewId);
}

export default class LinkChartLayoutSwitcherViewModelWrapper extends LinkChartLayoutSwitcherViewModelGenerated {

    constructor(component: LinkChartLayoutSwitcherViewModel) {
        super(component);
    }

}
