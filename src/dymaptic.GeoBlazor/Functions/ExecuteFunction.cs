namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.executefunction">GeoBlazor Docs</a>
///     Executes the compiled Arcade expression synchronously with the given profile variable instances. This function
///     may not be used if the expression accesses data using FeatureSet functions.
///     <para><a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/arcade/#Variable">Variable</a> defined when creating the executor. The key's value must be of type
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/arcade/#ProfileVariableInstance">ProfileVariableInstance</a>.</para>
/// </summary>
/// <param name="profileVariableInstances">
///     No description available.
/// </param>
/// <param name="context">
///     No description available.
/// </param>
public delegate Task<ArcadeResultType> ExecuteFunction(Dictionary<string, ProfileVariableInstance> profileVariableInstances,
    ExecuteContext? context);

