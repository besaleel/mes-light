using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OperadorController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public OperadorController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<OperadorDto>>> GetAll([FromQuery] bool? ativo)
    {
        var query = _db.Operadores.Include(o => o.TurnoPadrao).AsQueryable();
        if (ativo.HasValue) query = query.Where(o => o.Ativo == ativo.Value);

        return await query.OrderBy(o => o.Nome)
            .Select(o => new OperadorDto
            {
                Id = o.Id, Matricula = o.Matricula, Nome = o.Nome,
                IdTurnoPadrao = o.IdTurnoPadrao,
                TurnoDescricao = o.TurnoPadrao != null ? o.TurnoPadrao.Descricao : null,
                Funcao = o.Funcao, Ativo = o.Ativo
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<OperadorDto>> GetById(int id)
    {
        var o = await _db.Operadores.Include(x => x.TurnoPadrao).FirstOrDefaultAsync(x => x.Id == id);
        if (o == null) return NotFound();
        return new OperadorDto
        {
            Id = o.Id, Matricula = o.Matricula, Nome = o.Nome,
            IdTurnoPadrao = o.IdTurnoPadrao, TurnoDescricao = o.TurnoPadrao?.Descricao,
            Funcao = o.Funcao, Ativo = o.Ativo
        };
    }

    [HttpPost]
    public async Task<ActionResult<OperadorDto>> Create(OperadorCreateDto dto)
    {
        var e = new Operador
        {
            Matricula = dto.Matricula, Nome = dto.Nome,
            IdTurnoPadrao = dto.IdTurnoPadrao, Funcao = dto.Funcao, Ativo = dto.Ativo
        };
        _db.Operadores.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new OperadorDto
        {
            Id = e.Id, Matricula = e.Matricula, Nome = e.Nome,
            IdTurnoPadrao = e.IdTurnoPadrao, Funcao = e.Funcao, Ativo = e.Ativo
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, OperadorUpdateDto dto)
    {
        var e = await _db.Operadores.FindAsync(id);
        if (e == null) return NotFound();
        e.Matricula = dto.Matricula; e.Nome = dto.Nome;
        e.IdTurnoPadrao = dto.IdTurnoPadrao; e.Funcao = dto.Funcao; e.Ativo = dto.Ativo;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.Operadores.FindAsync(id);
        if (e == null) return NotFound();
        _db.Operadores.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
