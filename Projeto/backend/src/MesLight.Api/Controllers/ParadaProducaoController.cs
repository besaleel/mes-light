using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ParadaProducaoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public ParadaProducaoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ParadaProducaoDto>>> GetAll([FromQuery] int? idOpOperacao)
    {
        var query = _db.ParadasProducao
            .Include(p => p.Equipamento)
            .Include(p => p.MotivoParada)
            .AsQueryable();
        if (idOpOperacao.HasValue) query = query.Where(p => p.IdOpOperacao == idOpOperacao.Value);

        return await query.OrderByDescending(p => p.CriadoEm)
            .Select(p => new ParadaProducaoDto
            {
                Id = p.Id, IdOpOperacao = p.IdOpOperacao,
                IdEquipamento = p.IdEquipamento,
                EquipamentoDescricao = p.Equipamento != null ? p.Equipamento.Descricao : null,
                IdMotivoParada = p.IdMotivoParada,
                MotivoParadaDescricao = p.MotivoParada != null ? p.MotivoParada.Descricao : null,
                HoraInicio = p.HoraInicio, HoraFim = p.HoraFim, DuracaoMin = p.DuracaoMin,
                Observacoes = p.Observacoes, CriadoPor = p.CriadoPor, CriadoEm = p.CriadoEm
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ParadaProducaoDto>> GetById(int id)
    {
        var p = await _db.ParadasProducao
            .Include(x => x.Equipamento).Include(x => x.MotivoParada)
            .FirstOrDefaultAsync(x => x.Id == id);
        if (p == null) return NotFound();
        return new ParadaProducaoDto
        {
            Id = p.Id, IdOpOperacao = p.IdOpOperacao,
            IdEquipamento = p.IdEquipamento, EquipamentoDescricao = p.Equipamento?.Descricao,
            IdMotivoParada = p.IdMotivoParada, MotivoParadaDescricao = p.MotivoParada?.Descricao,
            HoraInicio = p.HoraInicio, HoraFim = p.HoraFim, DuracaoMin = p.DuracaoMin,
            Observacoes = p.Observacoes, CriadoPor = p.CriadoPor, CriadoEm = p.CriadoEm
        };
    }

    [HttpPost]
    public async Task<ActionResult<ParadaProducaoDto>> Create(ParadaProducaoCreateDto dto)
    {
        var e = new ParadaProducao
        {
            IdOpOperacao = dto.IdOpOperacao, IdEquipamento = dto.IdEquipamento,
            IdMotivoParada = dto.IdMotivoParada,
            HoraInicio = dto.HoraInicio, HoraFim = dto.HoraFim, DuracaoMin = dto.DuracaoMin,
            Observacoes = dto.Observacoes, CriadoPor = dto.CriadoPor
        };
        _db.ParadasProducao.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new ParadaProducaoDto
        {
            Id = e.Id, IdOpOperacao = e.IdOpOperacao, IdEquipamento = e.IdEquipamento,
            IdMotivoParada = e.IdMotivoParada,
            HoraInicio = e.HoraInicio, HoraFim = e.HoraFim, DuracaoMin = e.DuracaoMin,
            Observacoes = e.Observacoes, CriadoPor = e.CriadoPor, CriadoEm = e.CriadoEm
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, ParadaProducaoUpdateDto dto)
    {
        var e = await _db.ParadasProducao.FindAsync(id);
        if (e == null) return NotFound();
        e.IdOpOperacao = dto.IdOpOperacao; e.IdEquipamento = dto.IdEquipamento;
        e.IdMotivoParada = dto.IdMotivoParada;
        e.HoraInicio = dto.HoraInicio; e.HoraFim = dto.HoraFim; e.DuracaoMin = dto.DuracaoMin;
        e.Observacoes = dto.Observacoes;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.ParadasProducao.FindAsync(id);
        if (e == null) return NotFound();
        _db.ParadasProducao.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
