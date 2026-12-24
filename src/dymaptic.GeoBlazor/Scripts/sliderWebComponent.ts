import { hasValue, jsObjectRefs } from './geoBlazor';

type SliderBuilder = (value: any, layerId: string | null, viewId: string | null) => Promise<any>;

// Keep the existing .NET Style property while ArcGIS reserves element.style for CSS.
export async function buildSliderWebComponent(
    dotNetObject: any, layerId: string | null, viewId: string | null, builder: SliderBuilder): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    const element: any = await builder(
        { ...dotNetObject, sliderStyle: dotNetObject.style ?? dotNetObject.sliderStyle }, layerId, viewId);
    const wrapper: any = jsObjectRefs[dotNetObject.id];
    if (wrapper && typeof wrapper.setSliderStyle === 'function') {
        wrapper.setStyle = wrapper.setSliderStyle.bind(wrapper);
        wrapper.getStyle = wrapper.getSliderStyle.bind(wrapper);
        const update: (value: any) => Promise<void> = wrapper.updateComponent.bind(wrapper);
        wrapper.updateComponent = async (value: any): Promise<void> => {
            await update({ ...value, sliderStyle: value.style ?? value.sliderStyle });
        };
    }
    return element;
}

export async function serializeSliderWebComponent(
    jsObject: any, layerId: string | null, viewId: string | null, builder: SliderBuilder): Promise<any> {
    const result: any = await builder(jsObject, layerId, viewId);
    if (hasValue(result?.sliderStyle)) {
        result.style = result.sliderStyle;
        delete result.sliderStyle;
    }
    return result;
}
