using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

/// <summary>Cadastro de Motivos de Parada (T06)</summary>
[ApiController]
[Route("api/[controller]")]
public class MotivoParadaController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public MotivoParadaController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<MotivoParadaDto>>> GetAll([FromQuery] bool? ativo)
    {
        var query = _db.MotivosParada.AsQueryable();
        if (ativo.HasValue) query = query.Where(m => m.Ativo == ativo.Value);

        return await query.OrderBy(m => m.Codigo)
            .Select(m => new MotivoParadaDto
            {
                Id = m.Id, Codigo = m.Codigo, Descricao = m.Descricao,
                CategoriaOee = m.CategoriaOee, ImpactaOee = m.ImpactaOee, Ativo = m.Ativo
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<MotivoParadaDto>> GetById(short id)
    {
        var e = await _db.MotivosParada.FindAsync(id);
        if (e == null) return NotFound();
        return new MotivoParadaDto
        {
            Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao,
            CategoriaOee = e.CategoriaOee, ImpactaOee = e.ImpactaOee, Ativo = e.Ativo
        };
    }

    [HttpPost]
    public async Task<ActionResult<MotivoParadaDto>> Create(MotivoParadaCreateDto dto)
    {
        var e = new MotivoParada
        {
            Codigo = dto.Codigo, Descricao = dto.Descricao,
            CategoriaOee = dto.CategoriaOee, ImpactaOee = dto.ImpactaOee, Ativo = dto.Ativo
        };
        _db.MotivosParada.Add(e);
        await _db.SaveChangesAsync();
        var result = new MotivoParadaDto
        {
            Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao,
            CategoriaOee = e.CategoriaOee, ImpactaOee = e.ImpactaOee, Ativo = e.Ativo
        };
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(short id, MotivoParadaUpdateDto dto)
    {
        var e = await _db.MotivosParada.FindAsync(id);
        if (e == null) return NotFound();
        e.Codigo = dto.Codigo;
        e.Descricao = dto.Descricao;
        e.CategoriaOee = dto.CategoriaOee;
        e.ImpactaOee = dto.ImpactaOee;
        e.Ativo = dto.Ativo;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(short id)
    {
        var e = await _db.MotivosParada.FindAsync(id);
        if (e == null) return NotFound();
        _db.MotivosParada.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
