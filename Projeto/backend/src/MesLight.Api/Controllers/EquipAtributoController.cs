using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EquipAtributoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public EquipAtributoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<EquipAtributoDto>>> GetAll([FromQuery] int? idEquipamento)
    {
        var query = _db.EquipAtributos.Include(a => a.Equipamento).AsQueryable();
        if (idEquipamento.HasValue) query = query.Where(a => a.IdEquipamento == idEquipamento.Value);

        return await query.OrderBy(a => a.IdEquipamento).ThenBy(a => a.Atributo)
            .Select(a => new EquipAtributoDto
            {
                Id = a.Id, IdEquipamento = a.IdEquipamento,
                EquipamentoDescricao = a.Equipamento != null ? a.Equipamento.Descricao : null,
                Atributo = a.Atributo, Valor = a.Valor
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<EquipAtributoDto>> GetById(int id)
    {
        var a = await _db.EquipAtributos.Include(x => x.Equipamento).FirstOrDefaultAsync(x => x.Id == id);
        if (a == null) return NotFound();
        return new EquipAtributoDto
        {
            Id = a.Id, IdEquipamento = a.IdEquipamento,
            EquipamentoDescricao = a.Equipamento?.Descricao,
            Atributo = a.Atributo, Valor = a.Valor
        };
    }

    [HttpPost]
    public async Task<ActionResult<EquipAtributoDto>> Create(EquipAtributoCreateDto dto)
    {
        var e = new EquipAtributo
        {
            IdEquipamento = dto.IdEquipamento, Atributo = dto.Atributo, Valor = dto.Valor
        };
        _db.EquipAtributos.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new EquipAtributoDto
        {
            Id = e.Id, IdEquipamento = e.IdEquipamento,
            Atributo = e.Atributo, Valor = e.Valor
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, EquipAtributoUpdateDto dto)
    {
        var e = await _db.EquipAtributos.FindAsync(id);
        if (e == null) return NotFound();
        e.IdEquipamento = dto.IdEquipamento; e.Atributo = dto.Atributo; e.Valor = dto.Valor;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.EquipAtributos.FindAsync(id);
        if (e == null) return NotFound();
        _db.EquipAtributos.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
