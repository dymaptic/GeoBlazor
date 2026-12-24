namespace dymaptic.GeoBlazor;

/// <summary>
///     Static extension class for injecting GeoBlazor types
/// </summary>
public static class DependencyExtension
{
    /// <summary>
    ///     Registers all GeoBlazor components and services for dependency injection.
    /// </summary>
    public static IServiceCollection AddGeoBlazor(this IServiceCollection serviceCollection,
        IConfiguration? configuration)
    {
        GeoBlazorSettings settings = configuration?.GetSection("GeoBlazor").Get<GeoBlazorSettings>()
            ?? new GeoBlazorSettings();
        IConfiguration arcGisConfiguration = SnapshotArcGISConfiguration(configuration);

        ApplyConfiguredStreamLimit(settings);
        ApplyConfiguredServerTextReturnThreshold(settings);
        RegisterSerializationData();

        serviceCollection.AddHttpClient<GeoJSONLayer>();

        return serviceCollection
            .AddSingleton<GeoBlazorSettings>(_ => settings)
            .AddScoped<JsModuleManager>()
            .AddScoped<AbortManager>()
            .AddAuthenticationManager(arcGisConfiguration)
            .AddLogicComponents()
            .AddScoped<IAppValidator, RegistrationValidator>();
    }

    private static IServiceCollection AddAuthenticationManager(this IServiceCollection serviceCollection,
        IConfiguration arcGisConfiguration)
    {
        // The snapshot is passed explicitly rather than resolved from DI so that the manager never touches
        // the host's live IConfiguration. See SnapshotArcGISConfiguration for why that matters.
        return serviceCollection.AddScoped(serviceProvider => new AuthenticationManager(
            serviceProvider.GetRequiredService<IJSRuntime>(),
            serviceProvider.GetRequiredService<JsModuleManager>(),
            arcGisConfiguration));
    }

    /// <summary>
    ///     Copies every ArcGIS key into a detached, read-only configuration.
    /// </summary>
    /// <remarks>
    ///     <see cref="AuthenticationManager" /> reads these keys lazily from render threads. A host's
    ///     <c>WebApplicationBuilder.Configuration</c> is a <c>ConfigurationManager</c>, which is not thread-safe;
    ///     concurrent reads throw and leave its backing dictionary permanently corrupted, which then fails every
    ///     subsequent request in the process. Snapshotting once here, during single-threaded startup, avoids that.
    ///     Matching on the prefix rather than a fixed key list keeps new ArcGIS settings working automatically,
    ///     and covers array sections, whose children enumerate as <c>ArcGISTrustedServers:0</c> and so on.
    /// </remarks>
    private static IConfiguration SnapshotArcGISConfiguration(IConfiguration? configuration)
    {
        return new ConfigurationBuilder()
            .AddInMemoryCollection(configuration?.AsEnumerable()
                .Where(pair => pair.Key.StartsWith(ArcGISKeyPrefix, StringComparison.OrdinalIgnoreCase)) ?? [])
            .Build();
    }

    private static void RegisterSerializationData()
    {
        // One project yields one source-generated serialization class, so Core's now covers every type that
        // used to sit in Pro as well. Pass all three maps together so startup locks the assignment and the
        // protobuf registration as one step.
        JsSyncManager.SetSerializationData(GeoBlazorSerializationData.SerializableMethods,
            GeoBlazorSerializationData.ProtoContractTypes, GeoBlazorSerializationData.ProtoCollectionTypes);
    }

    /// <summary>
    ///     Copies the configured payload ceiling onto <see cref="JsSyncManager" />.
    /// </summary>
    /// <remarks>
    ///     The ceiling lives on a process-wide static, so a host that configures nothing keeps whatever is
    ///     already in place, including a value the application set in code; a host that configures a value
    ///     replaces it. A value that is not positive is rejected rather than applied, because it would make
    ///     every JavaScript data stream fail to open.
    /// </remarks>
    private static void ApplyConfiguredStreamLimit(GeoBlazorSettings settings)
    {
        if (settings.MaxPayloadSize is not { } maxPayloadSize)
        {
            return;
        }

        if (maxPayloadSize <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(settings.MaxPayloadSize), maxPayloadSize,
                $"{nameof(GeoBlazorSettings.MaxPayloadSize)} must be greater than zero: it is the largest "
                + "JavaScript data stream payload, in bytes, that the application accepts.");
        }

        JsSyncManager.DefaultMaxPayloadSize = maxPayloadSize;
    }

    /// <summary>
    ///     Copies the configured Blazor Server text-return threshold onto <see cref="JsSyncManager" />.
    /// </summary>
    /// <remarks>
    ///     Like the payload ceiling, a host that configures nothing keeps the value already in place. Zero is
    ///     accepted and streams every Server return; a negative value is rejected rather than applied.
    /// </remarks>
    private static void ApplyConfiguredServerTextReturnThreshold(GeoBlazorSettings settings)
    {
        if (settings.ServerTextReturnThreshold is not { } threshold)
        {
            return;
        }

        if (threshold < 0)
        {
            throw new ArgumentOutOfRangeException(nameof(settings.ServerTextReturnThreshold), threshold,
                $"{nameof(GeoBlazorSettings.ServerTextReturnThreshold)} must be zero or greater: it is the largest "
                + "Blazor Server method return, in bytes, that arrives without a stream, and zero streams every "
                + "return.");
        }

        JsSyncManager.ServerTextReturnThreshold = threshold;
    }

    private static IServiceCollection AddLogicComponents(this IServiceCollection serviceCollection)
    {
        return serviceCollection
            .AddScoped<GeometryEngine>()
            .AddScoped<LocationService>()
            .AddScoped<ProjectionEngine>()
            .AddScoped<ArcGISRest>()
            .AddScoped<RouteService>()
            .AddScoped<NetworkService>()
            .AddScoped<PopupTemplateGenerator>()
            .AddScoped<QueryService>()
            .AddScoped<ServiceAreaService>()
            .AddScoped<LabelGenerator>()
            .AddScoped<AffineTransformOperator>()
            .AddScoped<AlphaShapeOperator>()
            .AddScoped<AreaOperator>()
            .AddScoped<AutoCompleteOperator>()
            .AddScoped<BoundaryOperator>()
            .AddScoped<BufferOperator>()
            .AddScoped<CentroidOperator>()
            .AddScoped<ClipOperator>()
            .AddScoped<ContainsOperator>()
            .AddScoped<ConvexHullOperator>()
            .AddScoped<CrossesOperator>()
            .AddScoped<CutOperator>()
            .AddScoped<DensifyOperator>()
            .AddScoped<DifferenceOperator>()
            .AddScoped<DisjointOperator>()
            .AddScoped<DistanceOperator>()
            .AddScoped<EqualsOperator>()
            .AddScoped<ExtendOperator>()
            .AddScoped<GeneralizeOperator>()
            .AddScoped<GeodesicBufferOperator>()
            .AddScoped<GeodesicProximityOperator>()
            .AddScoped<GeodeticAreaOperator>()
            .AddScoped<GeodeticDensifyOperator>()
            .AddScoped<GeodeticDistanceOperator>()
            .AddScoped<GeodeticLengthOperator>()
            .AddScoped<GeodeticUtilsOperator>()
            .AddScoped<GraphicBufferOperator>()
            .AddScoped<IntegrateOperator>()
            .AddScoped<IntersectionOperator>()
            .AddScoped<IntersectsOperator>()
            .AddScoped<IsNearOperator>()
            .AddScoped<LabelPointOperator>()
            .AddScoped<LengthOperator>()
            .AddScoped<LinesToPolygonsOperator>()
            .AddScoped<LocateBetweenOperator>()
            .AddScoped<MinimumBoundingCircleOperator>()
            .AddScoped<MultiPartToSinglePartOperator>()
            .AddScoped<OffsetOperator>()
            .AddScoped<OverlapsOperator>()
            .AddScoped<PieChartGenerator>()
            .AddScoped<PolygonOverlayOperator>()
            .AddScoped<PolygonSlicerOperator>()
            .AddScoped<ProjectOperator>()
            .AddScoped<ProximityOperator>()
            .AddScoped<RelateOperator>()
            .AddScoped<ReshapeOperator>()
            .AddScoped<ShapePreservingProjectOperator>()
            .AddScoped<SimplifyOperator>()
            .AddScoped<SimplifyOGCOperator>()
            .AddScoped<SymmetricDifferenceOperator>()
            .AddScoped<TouchesOperator>()
            .AddScoped<UnionOperator>()
            .AddScoped<WfsUtils>()
            .AddScoped<WithinOperator>();
    }

    private const string ArcGISKeyPrefix = "ArcGIS";
}
