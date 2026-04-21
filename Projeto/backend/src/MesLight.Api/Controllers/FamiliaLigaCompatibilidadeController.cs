using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

/// <summary>Compatibilidade entre Famílias de Liga (T09)</summary>
[ApiController]
[Route("api/[controller]")]
public class FamiliaLigaCompatibilidadeController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public FamiliaLigaCompatibilidadeController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<FamiliaLigaCompatibilidadeDto>>> GetAll([FromQuery] short? idFamilia)
    {
        var query = _db.FamiliasLigaCompatibilidade
            .Include(c => c.FamiliaDe)
            .Include(c => c.FamiliaPara)
            .AsQueryable();

        if (idFamilia.HasValue)
            query = query.Where(c => c.IdFamiliaDe == idFamilia.Value || c.IdFamiliaPara == idFamilia.Value);

        return await query.OrderBy(c => c.IdFamiliaDe).ThenBy(c => c.IdFamiliaPara)
            .Select(c => new FamiliaLigaCompatibilidadeDto
            {
                Id = c.Id,
                IdFamiliaDe = c.IdFamiliaDe,
                FamiliaDeDescricao = c.FamiliaDe != null ? c.FamiliaDe.Descricao : null,
                IdFamiliaPara = c.IdFamiliaPara,
                FamiliaParaDescricao = c.FamiliaPara != null ? c.FamiliaPara.Descricao : null,
                SetupMin = c.SetupMin, Permitido = c.Permitido, Observacoes = c.Observacoes
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<FamiliaLigaCompatibilidadeDto>> GetById(short id)
    {
        var c = await _db.FamiliasLigaCompatibilidade
            .Include(x => x.FamiliaDe)
            .Include(x => x.FamiliaPara)
            .FirstOrDefaultAsync(x => x.Id == id);
        if (c == null) return NotFound();
        return new FamiliaLigaCompatibilidadeDto
        {
            Id = c.Id,
            IdFamiliaDe = c.IdFamiliaDe,
            FamiliaDeDescricao = c.FamiliaDe?.Descricao,
            IdFamiliaPara = c.IdFamiliaPara,
            FamiliaParaDescricao = c.FamiliaPara?.Descricao,
            SetupMin = c.SetupMin, Permitido = c.Permitido, Observacoes = c.Observacoes
        };
    }

    [HttpPost]
    public async Task<ActionResult<FamiliaLigaCompatibilidadeDto>> Create(FamiliaLigaCompatibilidadeCreateDto dto)
    {
        var e = new FamiliaLigaCompatibilidade
        {
            IdFamiliaDe = dto.IdFamiliaDe, IdFamiliaPara = dto.IdFamiliaPara,
            SetupMin = dto.SetupMin, Permitido = dto.Permitido, Observacoes = dto.Observacoes
        };
        _db.FamiliasLigaCompatibilidade.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id },
            new FamiliaLigaCompatibilidadeDto
            {
                Id = e.Id, IdFamiliaDe = e.IdFamiliaDe, IdFamiliaPara = e.IdFamiliaPara,
                SetupMin = e.SetupMin, Permitido = e.Permitido, Observacoes = e.Observacoes
            });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(short id, FamiliaLigaCompatibilidadeUpdateDto dto)
    {
        var e = await _db.FamiliasLigaCompatibilidade.FindAsync(id);
        if (e == null) return NotFound();
        e.IdFamiliaDe = dto.IdFamiliaDe;
        e.IdFamiliaPara = dto.IdFamiliaPara;
        e.SetupMin = dto.SetupMin;
        e.Permitido = dto.Permitido;
        e.Observacoes = dto.Observacoes;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(short id)
    {
        var e = await _db.FamiliasLigaCompatibilidade.FindAsync(id);
        if (e == null) return NotFound();
        _db.FamiliasLigaCompatibilidade.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
