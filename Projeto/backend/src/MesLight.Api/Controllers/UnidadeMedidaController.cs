using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

/// <summary>Cadastro de Unidades de Medida (T01)</summary>
[ApiController]
[Route("api/[controller]")]
public class UnidadeMedidaController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public UnidadeMedidaController(MesLightDbContext db) => _db = db;

    /// <summary>Lista todas as unidades de medida</summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<UnidadeMedidaDto>>> GetAll([FromQuery] bool? ativo)
    {
        var query = _db.UnidadesMedida.AsQueryable();
        if (ativo.HasValue) query = query.Where(u => u.Ativo == ativo.Value);

        return await query.OrderBy(u => u.Sigla)
            .Select(u => new UnidadeMedidaDto
            {
                Id = u.Id, Sigla = u.Sigla, Descricao = u.Descricao, Ativo = u.Ativo
            }).ToListAsync();
    }

    /// <summary>Busca unidade de medida por ID</summary>
    [HttpGet("{id}")]
    public async Task<ActionResult<UnidadeMedidaDto>> GetById(short id)
    {
        var e = await _db.UnidadesMedida.FindAsync(id);
        if (e == null) return NotFound();
        return new UnidadeMedidaDto { Id = e.Id, Sigla = e.Sigla, Descricao = e.Descricao, Ativo = e.Ativo };
    }

    /// <summary>Cria uma nova unidade de medida</summary>
    [HttpPost]
    public async Task<ActionResult<UnidadeMedidaDto>> Create(UnidadeMedidaCreateDto dto)
    {
        var e = new UnidadeMedida { Sigla = dto.Sigla, Descricao = dto.Descricao, Ativo = dto.Ativo };
        _db.UnidadesMedida.Add(e);
        await _db.SaveChangesAsync();
        var result = new UnidadeMedidaDto { Id = e.Id, Sigla = e.Sigla, Descricao = e.Descricao, Ativo = e.Ativo };
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, result);
    }

    /// <summary>Atualiza uma unidade de medida</summary>
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(short id, UnidadeMedidaUpdateDto dto)
    {
        var e = await _db.UnidadesMedida.FindAsync(id);
        if (e == null) return NotFound();
        e.Sigla = dto.Sigla;
        e.Descricao = dto.Descricao;
        e.Ativo = dto.Ativo;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    /// <summary>Remove uma unidade de medida</summary>
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(short id)
    {
        var e = await _db.UnidadesMedida.FindAsync(id);
        if (e == null) return NotFound();
        _db.UnidadesMedida.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
