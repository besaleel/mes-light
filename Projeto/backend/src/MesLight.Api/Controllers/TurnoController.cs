using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

/// <summary>Cadastro de Turnos (T04)</summary>
[ApiController]
[Route("api/[controller]")]
public class TurnoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public TurnoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<TurnoDto>>> GetAll([FromQuery] bool? ativo)
    {
        var query = _db.Turnos.AsQueryable();
        if (ativo.HasValue) query = query.Where(t => t.Ativo == ativo.Value);

        return await query.OrderBy(t => t.HoraInicio)
            .Select(t => new TurnoDto
            {
                Id = t.Id, Codigo = t.Codigo, Descricao = t.Descricao,
                HoraInicio = t.HoraInicio, HoraFim = t.HoraFim,
                HorasDisponiveis = t.HorasDisponiveis, Ativo = t.Ativo
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<TurnoDto>> GetById(short id)
    {
        var e = await _db.Turnos.FindAsync(id);
        if (e == null) return NotFound();
        return new TurnoDto
        {
            Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao,
            HoraInicio = e.HoraInicio, HoraFim = e.HoraFim,
            HorasDisponiveis = e.HorasDisponiveis, Ativo = e.Ativo
        };
    }

    [HttpPost]
    public async Task<ActionResult<TurnoDto>> Create(TurnoCreateDto dto)
    {
        var e = new Turno
        {
            Codigo = dto.Codigo, Descricao = dto.Descricao,
            HoraInicio = dto.HoraInicio, HoraFim = dto.HoraFim,
            HorasDisponiveis = dto.HorasDisponiveis, Ativo = dto.Ativo
        };
        _db.Turnos.Add(e);
        await _db.SaveChangesAsync();
        var result = new TurnoDto
        {
            Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao,
            HoraInicio = e.HoraInicio, HoraFim = e.HoraFim,
            HorasDisponiveis = e.HorasDisponiveis, Ativo = e.Ativo
        };
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(short id, TurnoUpdateDto dto)
    {
        var e = await _db.Turnos.FindAsync(id);
        if (e == null) return NotFound();
        e.Codigo = dto.Codigo;
        e.Descricao = dto.Descricao;
        e.HoraInicio = dto.HoraInicio;
        e.HoraFim = dto.HoraFim;
        e.HorasDisponiveis = dto.HorasDisponiveis;
        e.Ativo = dto.Ativo;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(short id)
    {
        var e = await _db.Turnos.FindAsync(id);
        if (e == null) return NotFound();
        _db.Turnos.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
