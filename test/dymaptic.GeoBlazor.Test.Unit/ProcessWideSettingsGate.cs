namespace dymaptic.GeoBlazor.Test.Unit;


/// <summary>
///     Serializes every test class that reads or writes a process-wide GeoBlazor setting, such as
///     <see cref="Serialization.JsSyncManager.ServerTextReturnThreshold" />.
/// </summary>
/// <remarks>
///     Marking each class <c>[DoNotParallelize]</c> is not enough: two classes that carry it can still overlap,
///     and a threshold one class sets to zero makes another class's small payload stream, which reads as a
///     regression in transport branching. The gate is a plain lock around the whole test, so a class that holds
///     it owns the settings until it is done. A class whose assertions do not depend on the settings does not
///     need it, and neither does one that passes an explicit threshold to a pure function.
/// </remarks>
internal static class ProcessWideSettingsGate
{
    /// <summary>
    ///     Waits for the settings, naming the class that holds them if the wait is long enough to be a bug
    ///     rather than a queue.
    /// </summary>
    /// <param name="owner">The class taking the gate, for the timeout message.</param>
    /// <exception cref="InvalidOperationException">
    ///     The wait timed out, which means an earlier class took the gate and never released it.
    /// </exception>
    internal static async Task EnterAsync(string owner)
    {
        if (!await s_gate.WaitAsync(EntryTimeout))
        {
            throw new InvalidOperationException(
                $"'{owner}' waited {EntryTimeout.TotalMinutes:F0} minutes for the process-wide settings gate, "
                + $"held by '{Volatile.Read(ref s_holder) ?? "an unknown test"}'. A class that takes the gate "
                + "releases it in [TestCleanup]; a class that throws between the two leaves every later class "
                + "waiting.");
        }

        Volatile.Write(ref s_holder, owner);
    }

    internal static void Exit()
    {
        Volatile.Write(ref s_holder, null);
        s_gate.Release();
    }

    private static readonly TimeSpan EntryTimeout = TimeSpan.FromMinutes(2);
    private static readonly SemaphoreSlim s_gate = new(1, 1);
    private static string? s_holder;
}
