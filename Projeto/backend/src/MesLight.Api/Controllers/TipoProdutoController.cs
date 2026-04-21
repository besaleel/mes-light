using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

/// <summary>Cadastro de Tipos de Produto (T02)</summary>
[ApiController]
[Route("api/[controller]")]
public class TipoProdutoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public TipoProdutoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<TipoProdutoDto>>> GetAll([FromQuery] bool? ativo)
    {
        var query = _db.TiposProduto.AsQueryable();
        if (ativo.HasValue) query = query.Where(t => t.Ativo == ativo.Value);

        return await query.OrderBy(t => t.Codigo)
            .Select(t => new TipoProdutoDto
            {
                Id = t.Id, Codigo = t.Codigo, Descricao = t.Descricao, Ativo = t.Ativo
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<TipoProdutoDto>> GetById(short id)
    {
        var e = await _db.TiposProduto.FindAsync(id);
        if (e == null) return NotFound();
        return new TipoProdutoDto { Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao, Ativo = e.Ativo };
    }

    [HttpPost]
    public async Task<ActionResult<TipoProdutoDto>> Create(TipoProdutoCreateDto dto)
    {
        var e = new TipoProduto { Codigo = dto.Codigo, Descricao = dto.Descricao, Ativo = dto.Ativo };
        _db.TiposProduto.Add(e);
        await _db.SaveChangesAsync();
        var result = new TipoProdutoDto { Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao, Ativo = e.Ativo };
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(short id, TipoProdutoUpdateDto dto)
    {
        var e = await _db.TiposProduto.FindAsync(id);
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
        var e = await _db.TiposProduto.FindAsync(id);
        if (e == null) return NotFound();
        _db.TiposProduto.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
