using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class InsumoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public InsumoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<InsumoDto>>> GetAll([FromQuery] bool? ativo)
    {
        var query = _db.Insumos.Include(i => i.Unidade).AsQueryable();
        if (ativo.HasValue) query = query.Where(i => i.Ativo == ativo.Value);

        return await query.OrderBy(i => i.Codigo)
            .Select(i => new InsumoDto
            {
                Id = i.Id, Codigo = i.Codigo, Descricao = i.Descricao, Tipo = i.Tipo,
                IdUnidade = i.IdUnidade, UnidadeSigla = i.Unidade != null ? i.Unidade.Sigla : null,
                EstoqueMinimo = i.EstoqueMinimo, Observacoes = i.Observacoes, Ativo = i.Ativo
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<InsumoDto>> GetById(int id)
    {
        var i = await _db.Insumos.Include(x => x.Unidade).FirstOrDefaultAsync(x => x.Id == id);
        if (i == null) return NotFound();
        return new InsumoDto
        {
            Id = i.Id, Codigo = i.Codigo, Descricao = i.Descricao, Tipo = i.Tipo,
            IdUnidade = i.IdUnidade, UnidadeSigla = i.Unidade?.Sigla,
            EstoqueMinimo = i.EstoqueMinimo, Observacoes = i.Observacoes, Ativo = i.Ativo
        };
    }

    [HttpPost]
    public async Task<ActionResult<InsumoDto>> Create(InsumoCreateDto dto)
    {
        var e = new Insumo
        {
            Codigo = dto.Codigo, Descricao = dto.Descricao, Tipo = dto.Tipo,
            IdUnidade = dto.IdUnidade, EstoqueMinimo = dto.EstoqueMinimo,
            Observacoes = dto.Observacoes, Ativo = dto.Ativo
        };
        _db.Insumos.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new InsumoDto
        {
            Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao, Tipo = e.Tipo,
            IdUnidade = e.IdUnidade, EstoqueMinimo = e.EstoqueMinimo,
            Observacoes = e.Observacoes, Ativo = e.Ativo
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, InsumoUpdateDto dto)
    {
        var e = await _db.Insumos.FindAsync(id);
        if (e == null) return NotFound();
        e.Codigo = dto.Codigo; e.Descricao = dto.Descricao; e.Tipo = dto.Tipo;
        e.IdUnidade = dto.IdUnidade; e.EstoqueMinimo = dto.EstoqueMinimo;
        e.Observacoes = dto.Observacoes; e.Ativo = dto.Ativo;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.Insumos.FindAsync(id);
        if (e == null) return NotFound();
        _db.Insumos.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
