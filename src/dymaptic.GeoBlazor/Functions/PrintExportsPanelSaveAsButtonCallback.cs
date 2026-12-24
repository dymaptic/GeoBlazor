namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.printexportspanelsaveasbuttoncallback">GeoBlazor Docs</a>
///     Function for the SaveAsButtonCallback property of the PrintExportsPanelWidget type.
/// </summary>
/// <param name="exportedLink">
///     No description available.
/// </param>
public delegate Task<PortalItem> PrintExportsPanelSaveAsButtonCallback(FileLink exportedLink);