namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.printexportedlinksaveasbuttoncallback">GeoBlazor Docs</a>
///     Function for the SaveAsButtonCallback property of the PrintExportedLinkWidget type.
/// </summary>
/// <param name="exportedLink">
///     No description available.
/// </param>
public delegate Task<PortalItem> PrintExportedLinkSaveAsButtonCallback(FileLink exportedLink);