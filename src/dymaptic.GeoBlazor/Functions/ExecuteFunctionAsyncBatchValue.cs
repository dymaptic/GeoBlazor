namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.executefunctionasyncbatchvalue">GeoBlazor Docs</a>
///     Function for the ExecuteFunctionAsyncBatch property of the ExecuteFunctionAsyncBatch type.
/// </summary>
/// <param name="inputData">
///     No description available.
/// </param>
/// <param name="variableInstancesCreator">
///     No description available.
/// </param>
/// <param name="context">
///     No description available.
/// </param>
public delegate Task<ISettledArcadePromise[]> ExecuteFunctionAsyncBatchValue(IReadOnlyCollection<object> inputData,
    VariableInstancesCreator variableInstancesCreator,
    BatchExecuteContext? context);

