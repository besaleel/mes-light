using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ApontamentoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public ApontamentoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ApontamentoDto>>> GetAll([FromQuery] int? idOpOperacao, [FromQuery] int? idOperador)
    {
        var query = _db.Apontamentos
            .Include(a => a.Operador)
            .Include(a => a.Equipamento)
            .Include(a => a.Turno)
            .Include(a => a.TipoDefeito)
            .AsQueryable();
        if (idOpOperacao.HasValue) query = query.Where(a => a.IdOpOperacao == idOpOperacao.Value);
        if (idOperador.HasValue) query = query.Where(a => a.IdOperador == idOperador.Value);

        return await query.OrderByDescending(a => a.CriadoEm)
            .Select(a => new ApontamentoDto
            {
                Id = a.Id, IdOpOperacao = a.IdOpOperacao,
                IdOperador = a.IdOperador, OperadorNome = a.Operador != null ? a.Operador.Nome : null,
                IdEquipamento = a.IdEquipamento, EquipamentoDescricao = a.Equipamento != null ? a.Equipamento.Descricao : null,
                IdTurno = a.IdTurno, TurnoDescricao = a.Turno != null ? a.Turno.Descricao : null,
                DataApontamento = a.DataApontamento, HoraInicio = a.HoraInicio, HoraFim = a.HoraFim,
                QtdeProduzida = a.QtdeProduzida, QtdeRefugo = a.QtdeRefugo, QtdeRetrabalho = a.QtdeRetrabalho,
                IdTipoDefeito = a.IdTipoDefeito, TipoDefeitoDescricao = a.TipoDefeito != null ? a.TipoDefeito.Descricao : null,
                ResultadoQualidade = a.ResultadoQualidade, Observacoes = a.Observacoes,
                CriadoPor = a.CriadoPor, CriadoEm = a.CriadoEm
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ApontamentoDto>> GetById(int id)
    {
        var a = await _db.Apontamentos
            .Include(x => x.Operador).Include(x => x.Equipamento)
            .Include(x => x.Turno).Include(x => x.TipoDefeito)
            .FirstOrDefaultAsync(x => x.Id == id);
        if (a == null) return NotFound();
        return new ApontamentoDto
        {
            Id = a.Id, IdOpOperacao = a.IdOpOperacao,
            IdOperador = a.IdOperador, OperadorNome = a.Operador?.Nome,
            IdEquipamento = a.IdEquipamento, EquipamentoDescricao = a.Equipamento?.Descricao,
            IdTurno = a.IdTurno, TurnoDescricao = a.Turno?.Descricao,
            DataApontamento = a.DataApontamento, HoraInicio = a.HoraInicio, HoraFim = a.HoraFim,
            QtdeProduzida = a.QtdeProduzida, QtdeRefugo = a.QtdeRefugo, QtdeRetrabalho = a.QtdeRetrabalho,
            IdTipoDefeito = a.IdTipoDefeito, TipoDefeitoDescricao = a.TipoDefeito?.Descricao,
            ResultadoQualidade = a.ResultadoQualidade, Observacoes = a.Observacoes,
            CriadoPor = a.CriadoPor, CriadoEm = a.CriadoEm
        };
    }

    [HttpPost]
    public async Task<ActionResult<ApontamentoDto>> Create(ApontamentoCreateDto dto)
    {
        var e = new Apontamento
        {
            IdOpOperacao = dto.IdOpOperacao, IdOperador = dto.IdOperador,
            IdEquipamento = dto.IdEquipamento, IdTurno = dto.IdTurno,
            DataApontamento = dto.DataApontamento, HoraInicio = dto.HoraInicio, HoraFim = dto.HoraFim,
            QtdeProduzida = dto.QtdeProduzida, QtdeRefugo = dto.QtdeRefugo, QtdeRetrabalho = dto.QtdeRetrabalho,
            IdTipoDefeito = dto.IdTipoDefeito, ResultadoQualidade = dto.ResultadoQualidade,
            Observacoes = dto.Observacoes, CriadoPor = dto.CriadoPor
        };
        _db.Apontamentos.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new ApontamentoDto
        {
            Id = e.Id, IdOpOperacao = e.IdOpOperacao, IdOperador = e.IdOperador,
            IdEquipamento = e.IdEquipamento, IdTurno = e.IdTurno,
            DataApontamento = e.DataApontamento, HoraInicio = e.HoraInicio, HoraFim = e.HoraFim,
            QtdeProduzida = e.QtdeProduzida, QtdeRefugo = e.QtdeRefugo, QtdeRetrabalho = e.QtdeRetrabalho,
            IdTipoDefeito = e.IdTipoDefeito, ResultadoQualidade = e.ResultadoQualidade,
            Observacoes = e.Observacoes, CriadoPor = e.CriadoPor, CriadoEm = e.CriadoEm
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, ApontamentoUpdateDto dto)
    {
        var e = await _db.Apontamentos.FindAsync(id);
        if (e == null) return NotFound();
        e.IdOpOperacao = dto.IdOpOperacao; e.IdOperador = dto.IdOperador;
        e.IdEquipamento = dto.IdEquipamento; e.IdTurno = dto.IdTurno;
        e.DataApontamento = dto.DataApontamento; e.HoraInicio = dto.HoraInicio; e.HoraFim = dto.HoraFim;
        e.QtdeProduzida = dto.QtdeProduzida; e.QtdeRefugo = dto.QtdeRefugo; e.QtdeRetrabalho = dto.QtdeRetrabalho;
        e.IdTipoDefeito = dto.IdTipoDefeito; e.ResultadoQualidade = dto.ResultadoQualidade;
        e.Observacoes = dto.Observacoes;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.Apontamentos.FindAsync(id);
        if (e == null) return NotFound();
        _db.Apontamentos.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
