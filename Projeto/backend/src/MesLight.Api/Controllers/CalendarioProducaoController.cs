using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

/// <summary>Calendário de Produção (T07)</summary>
[ApiController]
[Route("api/[controller]")]
public class CalendarioProducaoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public CalendarioProducaoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<CalendarioProducaoDto>>> GetAll(
        [FromQuery] DateOnly? dataInicio, [FromQuery] DateOnly? dataFim, [FromQuery] int? idEquipamento)
    {
        var query = _db.CalendariosProducao
            .Include(c => c.Equipamento)
            .Include(c => c.UsuarioCriador)
            .AsQueryable();

        if (dataInicio.HasValue) query = query.Where(c => c.Data >= dataInicio.Value);
        if (dataFim.HasValue) query = query.Where(c => c.Data <= dataFim.Value);
        if (idEquipamento.HasValue) query = query.Where(c => c.IdEquipamento == idEquipamento.Value);

        return await query.OrderBy(c => c.Data)
            .Select(c => new CalendarioProducaoDto
            {
                Id = c.Id, Data = c.Data, Tipo = c.Tipo, Descricao = c.Descricao,
                IdEquipamento = c.IdEquipamento,
                EquipamentoDescricao = c.Equipamento != null ? c.Equipamento.Descricao : null,
                HoraInicio = c.HoraInicio, HoraFim = c.HoraFim,
                CriadoPor = c.CriadoPor,
                CriadoPorNome = c.UsuarioCriador != null ? c.UsuarioCriador.NomeCompleto : null,
                CriadoEm = c.CriadoEm
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<CalendarioProducaoDto>> GetById(int id)
    {
        var c = await _db.CalendariosProducao
            .Include(x => x.Equipamento)
            .Include(x => x.UsuarioCriador)
            .FirstOrDefaultAsync(x => x.Id == id);
        if (c == null) return NotFound();
        return new CalendarioProducaoDto
        {
            Id = c.Id, Data = c.Data, Tipo = c.Tipo, Descricao = c.Descricao,
            IdEquipamento = c.IdEquipamento,
            EquipamentoDescricao = c.Equipamento?.Descricao,
            HoraInicio = c.HoraInicio, HoraFim = c.HoraFim,
            CriadoPor = c.CriadoPor,
            CriadoPorNome = c.UsuarioCriador?.NomeCompleto,
            CriadoEm = c.CriadoEm
        };
    }

    [HttpPost]
    public async Task<ActionResult<CalendarioProducaoDto>> Create(CalendarioProducaoCreateDto dto)
    {
        var e = new CalendarioProducao
        {
            Data = dto.Data, Tipo = dto.Tipo, Descricao = dto.Descricao,
            IdEquipamento = dto.IdEquipamento,
            HoraInicio = dto.HoraInicio, HoraFim = dto.HoraFim,
            CriadoPor = await GetCurrentUserId()
        };
        _db.CalendariosProducao.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id },
            new CalendarioProducaoDto
            {
                Id = e.Id, Data = e.Data, Tipo = e.Tipo, Descricao = e.Descricao,
                IdEquipamento = e.IdEquipamento, HoraInicio = e.HoraInicio, HoraFim = e.HoraFim,
                CriadoPor = e.CriadoPor, CriadoEm = e.CriadoEm
            });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, CalendarioProducaoUpdateDto dto)
    {
        var e = await _db.CalendariosProducao.FindAsync(id);
        if (e == null) return NotFound();
        e.Data = dto.Data;
        e.Tipo = dto.Tipo;
        e.Descricao = dto.Descricao;
        e.IdEquipamento = dto.IdEquipamento;
        e.HoraInicio = dto.HoraInicio;
        e.HoraFim = dto.HoraFim;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.CalendariosProducao.FindAsync(id);
        if (e == null) return NotFound();
        _db.CalendariosProducao.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private async Task<int?> GetCurrentUserId()
    {
        var login = Environment.UserName;
        var user = await _db.Usuarios.FirstOrDefaultAsync(u => u.LoginRede == login);
        return user?.Id;
    }
}
