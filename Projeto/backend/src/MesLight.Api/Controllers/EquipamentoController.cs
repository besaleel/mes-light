using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EquipamentoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public EquipamentoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<EquipamentoDto>>> GetAll([FromQuery] bool? ativo)
    {
        var query = _db.Equipamentos.Include(e => e.TipoEquipamento).AsQueryable();
        if (ativo.HasValue) query = query.Where(e => e.Ativo == ativo.Value);

        return await query.OrderBy(e => e.Codigo)
            .Select(e => new EquipamentoDto
            {
                Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao,
                IdTipo = e.IdTipo, TipoDescricao = e.TipoEquipamento != null ? e.TipoEquipamento.Descricao : null,
                NumeroSerie = e.NumeroSerie, Fabricante = e.Fabricante, Modelo = e.Modelo,
                AnoFabricacao = e.AnoFabricacao, DataAquisicao = e.DataAquisicao,
                Ativo = e.Ativo, Observacoes = e.Observacoes
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<EquipamentoDto>> GetById(int id)
    {
        var e = await _db.Equipamentos.Include(x => x.TipoEquipamento).FirstOrDefaultAsync(x => x.Id == id);
        if (e == null) return NotFound();
        return new EquipamentoDto
        {
            Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao,
            IdTipo = e.IdTipo, TipoDescricao = e.TipoEquipamento?.Descricao,
            NumeroSerie = e.NumeroSerie, Fabricante = e.Fabricante, Modelo = e.Modelo,
            AnoFabricacao = e.AnoFabricacao, DataAquisicao = e.DataAquisicao,
            Ativo = e.Ativo, Observacoes = e.Observacoes
        };
    }

    [HttpPost]
    public async Task<ActionResult<EquipamentoDto>> Create(EquipamentoCreateDto dto)
    {
        var e = new Equipamento
        {
            Codigo = dto.Codigo, Descricao = dto.Descricao, IdTipo = dto.IdTipo,
            NumeroSerie = dto.NumeroSerie, Fabricante = dto.Fabricante, Modelo = dto.Modelo,
            AnoFabricacao = dto.AnoFabricacao, DataAquisicao = dto.DataAquisicao,
            Ativo = dto.Ativo, Observacoes = dto.Observacoes
        };
        _db.Equipamentos.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new EquipamentoDto
        {
            Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao,
            IdTipo = e.IdTipo, NumeroSerie = e.NumeroSerie, Fabricante = e.Fabricante,
            Modelo = e.Modelo, AnoFabricacao = e.AnoFabricacao, DataAquisicao = e.DataAquisicao,
            Ativo = e.Ativo, Observacoes = e.Observacoes
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, EquipamentoUpdateDto dto)
    {
        var e = await _db.Equipamentos.FindAsync(id);
        if (e == null) return NotFound();
        e.Codigo = dto.Codigo; e.Descricao = dto.Descricao; e.IdTipo = dto.IdTipo;
        e.NumeroSerie = dto.NumeroSerie; e.Fabricante = dto.Fabricante; e.Modelo = dto.Modelo;
        e.AnoFabricacao = dto.AnoFabricacao; e.DataAquisicao = dto.DataAquisicao;
        e.Ativo = dto.Ativo; e.Observacoes = dto.Observacoes;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.Equipamentos.FindAsync(id);
        if (e == null) return NotFound();
        _db.Equipamentos.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
