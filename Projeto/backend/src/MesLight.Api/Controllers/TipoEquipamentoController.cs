using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

/// <summary>Cadastro de Tipos de Equipamento (T03)</summary>
[ApiController]
[Route("api/[controller]")]
public class TipoEquipamentoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public TipoEquipamentoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<TipoEquipamentoDto>>> GetAll([FromQuery] bool? ativo)
    {
        var query = _db.TiposEquipamento.AsQueryable();
        if (ativo.HasValue) query = query.Where(t => t.Ativo == ativo.Value);

        return await query.OrderBy(t => t.Codigo)
            .Select(t => new TipoEquipamentoDto
            {
                Id = t.Id, Codigo = t.Codigo, Descricao = t.Descricao, Ativo = t.Ativo
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<TipoEquipamentoDto>> GetById(short id)
    {
        var e = await _db.TiposEquipamento.FindAsync(id);
        if (e == null) return NotFound();
        return new TipoEquipamentoDto { Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao, Ativo = e.Ativo };
    }

    [HttpPost]
    public async Task<ActionResult<TipoEquipamentoDto>> Create(TipoEquipamentoCreateDto dto)
    {
        var e = new TipoEquipamento { Codigo = dto.Codigo, Descricao = dto.Descricao, Ativo = dto.Ativo };
        _db.TiposEquipamento.Add(e);
        await _db.SaveChangesAsync();
        var result = new TipoEquipamentoDto { Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao, Ativo = e.Ativo };
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(short id, TipoEquipamentoUpdateDto dto)
    {
        var e = await _db.TiposEquipamento.FindAsync(id);
        if (e == null) return NotFound();
        e.Codigo = dto.Codigo;
        e.Descricao = dto.Descricao;
        e.Ativo = dto.Ativo;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(short id)
    {
        var e = await _db.TiposEquipamento.FindAsync(id);
        if (e == null) return NotFound();
        _db.TiposEquipamento.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
