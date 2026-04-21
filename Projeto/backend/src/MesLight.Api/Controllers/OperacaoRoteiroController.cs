using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OperacaoRoteiroController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public OperacaoRoteiroController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<OperacaoRoteiroDto>>> GetAll([FromQuery] int? idRoteiro)
    {
        var query = _db.OperacoesRoteiro.Include(o => o.TipoEquipamento).AsQueryable();
        if (idRoteiro.HasValue) query = query.Where(o => o.IdRoteiro == idRoteiro.Value);

        return await query.OrderBy(o => o.IdRoteiro).ThenBy(o => o.Sequencia)
            .Select(o => new OperacaoRoteiroDto
            {
                Id = o.Id, IdRoteiro = o.IdRoteiro, Sequencia = o.Sequencia, Descricao = o.Descricao,
                IdTipoEquip = o.IdTipoEquip,
                TipoEquipDescricao = o.TipoEquipamento != null ? o.TipoEquipamento.Descricao : null,
                TempoSetupMin = o.TempoSetupMin, TempoCicloMin = o.TempoCicloMin,
                RequerOperador = o.RequerOperador, Instrucoes = o.Instrucoes, Ativo = o.Ativo
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<OperacaoRoteiroDto>> GetById(int id)
    {
        var o = await _db.OperacoesRoteiro.Include(x => x.TipoEquipamento).FirstOrDefaultAsync(x => x.Id == id);
        if (o == null) return NotFound();
        return new OperacaoRoteiroDto
        {
            Id = o.Id, IdRoteiro = o.IdRoteiro, Sequencia = o.Sequencia, Descricao = o.Descricao,
            IdTipoEquip = o.IdTipoEquip, TipoEquipDescricao = o.TipoEquipamento?.Descricao,
            TempoSetupMin = o.TempoSetupMin, TempoCicloMin = o.TempoCicloMin,
            RequerOperador = o.RequerOperador, Instrucoes = o.Instrucoes, Ativo = o.Ativo
        };
    }

    [HttpPost]
    public async Task<ActionResult<OperacaoRoteiroDto>> Create(OperacaoRoteiroCreateDto dto)
    {
        var e = new OperacaoRoteiro
        {
            IdRoteiro = dto.IdRoteiro, Sequencia = dto.Sequencia, Descricao = dto.Descricao,
            IdTipoEquip = dto.IdTipoEquip, TempoSetupMin = dto.TempoSetupMin,
            TempoCicloMin = dto.TempoCicloMin, RequerOperador = dto.RequerOperador,
            Instrucoes = dto.Instrucoes, Ativo = dto.Ativo
        };
        _db.OperacoesRoteiro.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new OperacaoRoteiroDto
        {
            Id = e.Id, IdRoteiro = e.IdRoteiro, Sequencia = e.Sequencia, Descricao = e.Descricao,
            IdTipoEquip = e.IdTipoEquip, TempoSetupMin = e.TempoSetupMin,
            TempoCicloMin = e.TempoCicloMin, RequerOperador = e.RequerOperador,
            Instrucoes = e.Instrucoes, Ativo = e.Ativo
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, OperacaoRoteiroUpdateDto dto)
    {
        var e = await _db.OperacoesRoteiro.FindAsync(id);
        if (e == null) return NotFound();
        e.IdRoteiro = dto.IdRoteiro; e.Sequencia = dto.Sequencia; e.Descricao = dto.Descricao;
        e.IdTipoEquip = dto.IdTipoEquip; e.TempoSetupMin = dto.TempoSetupMin;
        e.TempoCicloMin = dto.TempoCicloMin; e.RequerOperador = dto.RequerOperador;
        e.Instrucoes = dto.Instrucoes; e.Ativo = dto.Ativo;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.OperacoesRoteiro.FindAsync(id);
        if (e == null) return NotFound();
        _db.OperacoesRoteiro.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
