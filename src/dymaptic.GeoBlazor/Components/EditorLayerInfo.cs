namespace dymaptic.GeoBlazor.Components;

public partial class EditorLayerInfo
{
    /// <summary>
    ///     Parameterless constructor for use as a Razor Component.
    /// </summary>
    [ActivatorUtilitiesConstructor]
    [CodeGenerationIgnore]
    public EditorLayerInfo()
    {
    }

    /// <summary>
    ///     Constructor for use in C# code. Use named parameters (e.g., item1: value1, item2: value2) to set properties in any order.
    /// </summary>
    /// <param name="layerId">
    ///     The Id for the associated layer containing the fields to edit.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html#LayerInfo">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="enabled">
    ///     Indicates whether to enable editing on the layer.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html#LayerInfo">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="addEnabled">
    ///     Indicates whether to enable the ability to create new features.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html#LayerInfo">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="updateEnabled">
    ///     Indicates whether to enable the ability to update existing features.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html#LayerInfo">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="deleteEnabled">
    ///     Indicates whether to enable the ability to delete features.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html#LayerInfo">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="attributeUpdatesEnabled">
    ///     Indicates whether to enable or disable attribute updates from the feature's form.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html#LayerInfo">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="attachmentsOnCreateEnabled">
    ///     _(Since 4.26)_ Indicates whether to enable or disable attachments while creating features.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html#LayerInfo">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="attachmentsOnUpdateEnabled">
    ///     _(Since 4.26)_ Indicates whether to enable or disable attachments while updating existing features.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html#LayerInfo">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="geometryUpdatesEnabled">
    ///     Indicates whether to enable or disable geometry updates.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html#LayerInfo">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="formTemplate">
    ///     A template that defines the feature's form content.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html#LayerInfo">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="layer">
    ///     The associated layer containing the fields to edit.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Editor.html#LayerInfo">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    [CodeGenerationIgnore]
    public EditorLayerInfo(Guid layerId,
        bool? enabled = null,
        bool? addEnabled = null,
        bool? updateEnabled = null,
        bool? deleteEnabled = null,
        bool? attributeUpdatesEnabled = null,
        bool? attachmentsOnCreateEnabled = null,
        bool? attachmentsOnUpdateEnabled = null,
        bool? geometryUpdatesEnabled = null,
        FormTemplate? formTemplate = null,
        Layer? layer = null)
    {
        AllowRender = false;
#pragma warning disable BL0005
        LayerId = layerId;
        Enabled = enabled;
        AddEnabled = addEnabled;
        UpdateEnabled = updateEnabled;
        DeleteEnabled = deleteEnabled;
        AttributeUpdatesEnabled = attributeUpdatesEnabled;
        AttachmentsOnCreateEnabled = attachmentsOnCreateEnabled;
        AttachmentsOnUpdateEnabled = attachmentsOnUpdateEnabled;
        GeometryUpdatesEnabled = geometryUpdatesEnabled;
        FormTemplate = formTemplate;
        Layer = layer;
#pragma warning restore BL0005
    }


}