using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileProviders;
using MesLight.Api.Data;
using MesLight.Api.Hubs;

var builder = WebApplication.CreateBuilder(args);

// EF Core + SQL Server
builder.Services.AddDbContext<MesLightDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Controllers
builder.Services.AddControllers()
    .AddJsonOptions(o =>
    {
        o.JsonSerializerOptions.PropertyNamingPolicy = System.Text.Json.JsonNamingPolicy.CamelCase;
        o.JsonSerializerOptions.DefaultIgnoreCondition = System.Text.Json.Serialization.JsonIgnoreCondition.WhenWritingNull;
        o.JsonSerializerOptions.NumberHandling = System.Text.Json.Serialization.JsonNumberHandling.AllowReadingFromString;
    });

// SignalR (WebSocket)
builder.Services.AddSignalR();

// CORS (Angular dev server + produção)
// HttpClient para integração API externa
builder.Services.AddHttpClient();

// CORS (Angular dev server + produção)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200", "http://localhost:5000")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

// Swagger (sempre ativo — este é um POC)
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() { Title = "MES Light API", Version = "v1" });
    var xmlFilename = $"{System.Reflection.Assembly.GetExecutingAssembly().GetName().Name}.xml";
    c.IncludeXmlComments(Path.Combine(AppContext.BaseDirectory, xmlFilename));
});

var app = builder.Build();

// Swagger sempre disponível (POC)
app.UseSwagger();
app.UseSwaggerUI();

app.UseCors("AllowAngular");

// Frontend: servir arquivos estáticos de ../Frontend (relativo ao backend)
var frontendPath = Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "Frontend"));
if (Directory.Exists(frontendPath))
{
    var fileProvider = new PhysicalFileProvider(frontendPath);
    app.UseStaticFiles(new StaticFileOptions { FileProvider = fileProvider });

    app.Logger.LogInformation("Frontend encontrado em: {Path}", frontendPath);
    app.Logger.LogInformation("Acesse o sistema em: http://localhost:5000");

    // SPA fallback: qualquer rota não-API retorna index.html
    app.MapFallbackToFile("index.html", new StaticFileOptions { FileProvider = fileProvider });
}
else
{
    app.Logger.LogWarning("Frontend NAO encontrado em: {Path}. Apenas API disponivel.", frontendPath);
}

app.MapControllers();
app.MapHub<ProductionHub>("/hubs/production");

app.Run();
