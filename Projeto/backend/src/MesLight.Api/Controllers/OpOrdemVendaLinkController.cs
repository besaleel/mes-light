using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OpOrdemVendaLinkController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public OpOrdemVendaLinkController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<OpOrdemVendaLinkDto>>> GetAll([FromQuery] int? idOp, [FromQuery] int? idOv)
    {
        var query = _db.OpOrdemVendaLinks
            .Include(l => l.OrdemProducao)
            .Include(l => l.OrdemVenda)
            .AsQueryable();
        if (idOp.HasValue) query = query.Where(l => l.IdOp == idOp.Value);
        if (idOv.HasValue) query = query.Where(l => l.IdOv == idOv.Value);

        return await query.OrderBy(l => l.Id)
            .Select(l => new OpOrdemVendaLinkDto
            {
                Id = l.Id, IdOp = l.IdOp,
                OpNumero = l.OrdemProducao != null ? l.OrdemProducao.Numero : null,
                IdOv = l.IdOv,
                OvNumero = l.OrdemVenda != null ? l.OrdemVenda.Numero : null,
                QuantidadeAlocadaKg = l.QuantidadeAlocadaKg
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<OpOrdemVendaLinkDto>> GetById(int id)
    {
        var l = await _db.OpOrdemVendaLinks
            .Include(x => x.OrdemProducao).Include(x => x.OrdemVenda)
            .FirstOrDefaultAsync(x => x.Id == id);
        if (l == null) return NotFound();
        return new OpOrdemVendaLinkDto
        {
            Id = l.Id, IdOp = l.IdOp, OpNumero = l.OrdemProducao?.Numero,
            IdOv = l.IdOv, OvNumero = l.OrdemVenda?.Numero,
            QuantidadeAlocadaKg = l.QuantidadeAlocadaKg
        };
    }

    [HttpPost]
    public async Task<ActionResult<OpOrdemVendaLinkDto>> Create(OpOrdemVendaLinkCreateDto dto)
    {
        var e = new OpOrdemVendaLink
        {
            IdOp = dto.IdOp, IdOv = dto.IdOv, QuantidadeAlocadaKg = dto.QuantidadeAlocadaKg
        };
        _db.OpOrdemVendaLinks.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new OpOrdemVendaLinkDto
        {
            Id = e.Id, IdOp = e.IdOp, IdOv = e.IdOv, QuantidadeAlocadaKg = e.QuantidadeAlocadaKg
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, OpOrdemVendaLinkUpdateDto dto)
    {
        var e = await _db.OpOrdemVendaLinks.FindAsync(id);
        if (e == null) return NotFound();
        e.IdOp = dto.IdOp; e.IdOv = dto.IdOv; e.QuantidadeAlocadaKg = dto.QuantidadeAlocadaKg;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.OpOrdemVendaLinks.FindAsync(id);
        if (e == null) return NotFound();
        _db.OpOrdemVendaLinks.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
