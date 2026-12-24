namespace dymaptic.GeoBlazor.Components;

public partial class Field
{


    /// <summary>
    ///     The data type of the field.
    /// </summary>
    [Parameter]
    [RequiredProperty]
    public FieldType? Type { get; set; }


}