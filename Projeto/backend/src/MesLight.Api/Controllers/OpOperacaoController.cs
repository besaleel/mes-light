using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OpOperacaoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public OpOperacaoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<OpOperacaoDto>>> GetAll([FromQuery] int? idOp)
    {
        var query = _db.OpOperacoes
            .Include(o => o.OrdemProducao)
            .Include(o => o.OperacaoRoteiro)
            .Include(o => o.Equipamento)
            .AsQueryable();
        if (idOp.HasValue) query = query.Where(o => o.IdOp == idOp.Value);

        return await query.OrderBy(o => o.IdOp).ThenBy(o => o.Sequencia)
            .Select(o => new OpOperacaoDto
            {
                Id = o.Id, IdOp = o.IdOp,
                OpNumero = o.OrdemProducao != null ? o.OrdemProducao.Numero : null,
                IdOperacaoRot = o.IdOperacaoRot,
                OperacaoRotDescricao = o.OperacaoRoteiro != null ? o.OperacaoRoteiro.Descricao : null,
                Sequencia = o.Sequencia, Descricao = o.Descricao,
                IdEquipamento = o.IdEquipamento,
                EquipamentoDescricao = o.Equipamento != null ? o.Equipamento.Descricao : null,
                TempoSetupMin = o.TempoSetupMin, TempoCicloMin = o.TempoCicloMin,
                Status = o.Status, DataInicio = o.DataInicio, DataFim = o.DataFim
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<OpOperacaoDto>> GetById(int id)
    {
        var o = await _db.OpOperacoes
            .Include(x => x.OrdemProducao).Include(x => x.OperacaoRoteiro).Include(x => x.Equipamento)
            .FirstOrDefaultAsync(x => x.Id == id);
        if (o == null) return NotFound();
        return new OpOperacaoDto
        {
            Id = o.Id, IdOp = o.IdOp, OpNumero = o.OrdemProducao?.Numero,
            IdOperacaoRot = o.IdOperacaoRot, OperacaoRotDescricao = o.OperacaoRoteiro?.Descricao,
            Sequencia = o.Sequencia, Descricao = o.Descricao,
            IdEquipamento = o.IdEquipamento, EquipamentoDescricao = o.Equipamento?.Descricao,
            TempoSetupMin = o.TempoSetupMin, TempoCicloMin = o.TempoCicloMin,
            Status = o.Status, DataInicio = o.DataInicio, DataFim = o.DataFim
        };
    }

    [HttpPost]
    public async Task<ActionResult<OpOperacaoDto>> Create(OpOperacaoCreateDto dto)
    {
        var e = new OpOperacao
        {
            IdOp = dto.IdOp, IdOperacaoRot = dto.IdOperacaoRot,
            Sequencia = dto.Sequencia, Descricao = dto.Descricao,
            IdEquipamento = dto.IdEquipamento,
            TempoSetupMin = dto.TempoSetupMin, TempoCicloMin = dto.TempoCicloMin,
            Status = dto.Status
        };
        _db.OpOperacoes.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new OpOperacaoDto
        {
            Id = e.Id, IdOp = e.IdOp, IdOperacaoRot = e.IdOperacaoRot,
            Sequencia = e.Sequencia, Descricao = e.Descricao,
            IdEquipamento = e.IdEquipamento,
            TempoSetupMin = e.TempoSetupMin, TempoCicloMin = e.TempoCicloMin,
            Status = e.Status
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, OpOperacaoUpdateDto dto)
    {
        var e = await _db.OpOperacoes.FindAsync(id);
        if (e == null) return NotFound();
        e.IdOp = dto.IdOp; e.IdOperacaoRot = dto.IdOperacaoRot;
        e.Sequencia = dto.Sequencia; e.Descricao = dto.Descricao;
        e.IdEquipamento = dto.IdEquipamento;
        e.TempoSetupMin = dto.TempoSetupMin; e.TempoCicloMin = dto.TempoCicloMin;
        e.Status = dto.Status; e.DataInicio = dto.DataInicio; e.DataFim = dto.DataFim;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.OpOperacoes.FindAsync(id);
        if (e == null) return NotFound();
        _db.OpOperacoes.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
