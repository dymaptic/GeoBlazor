namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.executefunctionasync">GeoBlazor Docs</a>
///     Executes the compiled Arcade expression asynchronously with the given profile variable instances.
///     <para><a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/arcade/#Variable">Variable</a> defined when creating the executor, whose value must be of type
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/arcade/#ProfileVariableInstance">ProfileVariableInstance</a>.</para>
/// </summary>
/// <param name="profileVariableInstances">
///     No description available.
/// </param>
/// <param name="context">
///     No description available.
/// </param>
public delegate Task<ArcadeResultType> ExecuteFunctionAsync(Dictionary<string, ProfileVariableInstance> profileVariableInstances,
    ExecuteContext? context);

