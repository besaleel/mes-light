using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

/// <summary>Cadastro de Famílias de Liga (T08)</summary>
[ApiController]
[Route("api/[controller]")]
public class FamiliaLigaController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public FamiliaLigaController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<FamiliaLigaDto>>> GetAll([FromQuery] bool? ativo)
    {
        var query = _db.FamiliasLiga.AsQueryable();
        if (ativo.HasValue) query = query.Where(f => f.Ativo == ativo.Value);

        return await query.OrderBy(f => f.Codigo)
            .Select(f => new FamiliaLigaDto
            {
                Id = f.Id, Codigo = f.Codigo, Descricao = f.Descricao,
                SetupTrocaMin = f.SetupTrocaMin, PermiteCampaign = f.PermiteCampaign,
                OrdemSequenciaPref = f.OrdemSequenciaPref,
                Observacoes = f.Observacoes, Ativo = f.Ativo
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<FamiliaLigaDto>> GetById(short id)
    {
        var e = await _db.FamiliasLiga.FindAsync(id);
        if (e == null) return NotFound();
        return new FamiliaLigaDto
        {
            Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao,
            SetupTrocaMin = e.SetupTrocaMin, PermiteCampaign = e.PermiteCampaign,
            OrdemSequenciaPref = e.OrdemSequenciaPref,
            Observacoes = e.Observacoes, Ativo = e.Ativo
        };
    }

    [HttpPost]
    public async Task<ActionResult<FamiliaLigaDto>> Create(FamiliaLigaCreateDto dto)
    {
        var e = new FamiliaLiga
        {
            Codigo = dto.Codigo, Descricao = dto.Descricao,
            SetupTrocaMin = dto.SetupTrocaMin, PermiteCampaign = dto.PermiteCampaign,
            OrdemSequenciaPref = dto.OrdemSequenciaPref,
            Observacoes = dto.Observacoes, Ativo = dto.Ativo
        };
        _db.FamiliasLiga.Add(e);
        await _db.SaveChangesAsync();
        var result = new FamiliaLigaDto
        {
            Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao,
            SetupTrocaMin = e.SetupTrocaMin, PermiteCampaign = e.PermiteCampaign,
            OrdemSequenciaPref = e.OrdemSequenciaPref,
            Observacoes = e.Observacoes, Ativo = e.Ativo
        };
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(short id, FamiliaLigaUpdateDto dto)
    {
        var e = await _db.FamiliasLiga.FindAsync(id);
        if (e == null) return NotFound();
        e.Codigo = dto.Codigo;
        e.Descricao = dto.Descricao;
        e.SetupTrocaMin = dto.SetupTrocaMin;
        e.PermiteCampaign = dto.PermiteCampaign;
        e.OrdemSequenciaPref = dto.OrdemSequenciaPref;
        e.Observacoes = dto.Observacoes;
        e.Ativo = dto.Ativo;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(short id)
    {
        var e = await _db.FamiliasLiga.FindAsync(id);
        if (e == null) return NotFound();
        _db.FamiliasLiga.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
