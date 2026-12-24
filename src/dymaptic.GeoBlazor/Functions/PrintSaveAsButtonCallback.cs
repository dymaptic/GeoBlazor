namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.printsaveasbuttoncallback">GeoBlazor Docs</a>
///     Function for the SaveAsButtonCallback property of the PrintWidget type.
/// </summary>
/// <param name="exportedLink">
///     No description available.
/// </param>
public delegate Task<PortalItem> PrintSaveAsButtonCallback(FileLink exportedLink);