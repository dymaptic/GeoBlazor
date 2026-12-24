export async function buildJsWebDocTimeSlider(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    // ArcGIS types `numThumbs` as the literal union `1 | 2` (`ThumbCountType` in
    // node_modules/@arcgis/core/webdoc/widgets/TimeSlider.d.ts), so it wants a number. The C#
    // `ThumbCountType` enum serializes its members through `[EnumMember(Value = "1")]`, which sends the
    // string "1". ArcGIS rejects a string silently, as measured in this package:
    // "Accessor#set '1' is not a valid value for this property, only the following values are valid: 1, 2",
    // and leaves `numThumbs` undefined on the built TimeSlider. Coerce it back to a number here.
    if (dotNetObject !== null && dotNetObject !== undefined) {
        const numThumbs = Number(dotNetObject.numThumbs);
        if (dotNetObject.numThumbs !== null && dotNetObject.numThumbs !== undefined && !Number.isNaN(numThumbs)) {
            dotNetObject.numThumbs = numThumbs;
        }
    }

    const { buildJsWebDocTimeSliderGenerated } = await import('./webDocTimeSlider.gb');
    return await buildJsWebDocTimeSliderGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetWebDocTimeSlider(jsObject: any): Promise<any> {
    const { buildDotNetWebDocTimeSliderGenerated } = await import('./webDocTimeSlider.gb');
    const dotNetTimeSlider = await buildDotNetWebDocTimeSliderGenerated(jsObject);

    // The other half of the numThumbs mismatch described in buildJsWebDocTimeSlider: ArcGIS holds it as the
    // number `1 | 2`, but the C# `ThumbCountType` enum declares its literals as strings (`[EnumMember(Value = "1")]`)
    // and is annotated with `EnumMemberConverter<ThumbCountType>`, which reads only a JSON string and faults on
    // a JSON number ("The JSON value could not be converted to ...WebDocTimeSlider. Path: $.numThumbs"). Send the
    // literal spelling back so the enum reads. The durable fix is for the generator to attach
    // `NumericEnumMemberConverter` to an enum whose literals are all numbers, as `StandardDeviationInterval`
    // does; that has to happen in `Enums/ThumbCountType.cs`, which is generated output.
    if (dotNetTimeSlider && typeof dotNetTimeSlider.numThumbs === 'number') {
        dotNetTimeSlider.numThumbs = dotNetTimeSlider.numThumbs.toString();
    }

    return dotNetTimeSlider;
}
