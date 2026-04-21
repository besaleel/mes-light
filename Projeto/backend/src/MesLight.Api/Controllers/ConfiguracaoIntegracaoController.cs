using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ConfiguracaoIntegracaoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public ConfiguracaoIntegracaoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<ConfiguracaoIntegracaoDto>> Get()
    {
        var cfg = await _db.ConfiguracaoIntegracao.FindAsync(1);
        if (cfg == null) return NotFound();
        return new ConfiguracaoIntegracaoDto
        {
            ModalidadeAtiva = cfg.ModalidadeAtiva,
            CsvFormatoColunas = cfg.CsvFormatoColunas,
            ApiUrl = cfg.ApiUrl,
            ApiMetodo = cfg.ApiMetodo,
            ApiHeaderAuthTipo = cfg.ApiHeaderAuthTipo,
            ApiHeaderAuthValor = cfg.ApiHeaderAuthValor,
            ApiBodyParams = cfg.ApiBodyParams,
            AtualizadoEm = cfg.AtualizadoEm
        };
    }

    [HttpPut]
    public async Task<IActionResult> Update(ConfiguracaoIntegracaoDto dto)
    {
        var cfg = await _db.ConfiguracaoIntegracao.FindAsync(1);
        if (cfg == null) return NotFound();

        cfg.ModalidadeAtiva = dto.ModalidadeAtiva;
        cfg.ApiUrl = dto.ApiUrl;
        cfg.ApiMetodo = dto.ApiMetodo;
        cfg.ApiHeaderAuthTipo = dto.ApiHeaderAuthTipo;
        cfg.ApiHeaderAuthValor = dto.ApiHeaderAuthValor;
        cfg.ApiBodyParams = dto.ApiBodyParams;
        cfg.AtualizadoEm = DateTime.Now;

        await _db.SaveChangesAsync();
        return NoContent();
    }
}
