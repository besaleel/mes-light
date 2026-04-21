using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

/// <summary>Cadastro de Tipos de Defeito (T05)</summary>
[ApiController]
[Route("api/[controller]")]
public class TipoDefeitoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public TipoDefeitoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<TipoDefeitoDto>>> GetAll([FromQuery] bool? ativo)
    {
        var query = _db.TiposDefeito.AsQueryable();
        if (ativo.HasValue) query = query.Where(t => t.Ativo == ativo.Value);

        return await query.OrderBy(t => t.Codigo)
            .Select(t => new TipoDefeitoDto
            {
                Id = t.Id, Codigo = t.Codigo, Descricao = t.Descricao,
                Classificacao = t.Classificacao, Ativo = t.Ativo
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<TipoDefeitoDto>> GetById(short id)
    {
        var e = await _db.TiposDefeito.FindAsync(id);
        if (e == null) return NotFound();
        return new TipoDefeitoDto
        {
            Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao,
            Classificacao = e.Classificacao, Ativo = e.Ativo
        };
    }

    [HttpPost]
    public async Task<ActionResult<TipoDefeitoDto>> Create(TipoDefeitoCreateDto dto)
    {
        var e = new TipoDefeito
        {
            Codigo = dto.Codigo, Descricao = dto.Descricao,
            Classificacao = dto.Classificacao, Ativo = dto.Ativo
        };
        _db.TiposDefeito.Add(e);
        await _db.SaveChangesAsync();
        var result = new TipoDefeitoDto
        {
            Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao,
            Classificacao = e.Classificacao, Ativo = e.Ativo
        };
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(short id, TipoDefeitoUpdateDto dto)
    {
        var e = await _db.TiposDefeito.FindAsync(id);
        if (e == null) return NotFound();
        e.Codigo = dto.Codigo;
        e.Descricao = dto.Descricao;
        e.Classificacao = dto.Classificacao;
        e.Ativo = dto.Ativo;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(short id)
    {
        var e = await _db.TiposDefeito.FindAsync(id);
        if (e == null) return NotFound();
        _db.TiposDefeito.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
