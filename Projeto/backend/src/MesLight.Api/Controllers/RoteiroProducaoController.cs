using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RoteiroProducaoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public RoteiroProducaoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<RoteiroProducaoDto>>> GetAll([FromQuery] int? idProduto)
    {
        var query = _db.RoteirosProducao.Include(r => r.Produto).AsQueryable();
        if (idProduto.HasValue) query = query.Where(r => r.IdProduto == idProduto.Value);

        return await query.OrderBy(r => r.IdProduto).ThenByDescending(r => r.Versao)
            .Select(r => new RoteiroProducaoDto
            {
                Id = r.Id, IdProduto = r.IdProduto,
                ProdutoDescricao = r.Produto != null ? r.Produto.Descricao : null,
                Versao = r.Versao, Descricao = r.Descricao, Vigente = r.Vigente,
                DataVigencia = r.DataVigencia, Observacoes = r.Observacoes
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<RoteiroProducaoDto>> GetById(int id)
    {
        var r = await _db.RoteirosProducao.Include(x => x.Produto).FirstOrDefaultAsync(x => x.Id == id);
        if (r == null) return NotFound();
        return new RoteiroProducaoDto
        {
            Id = r.Id, IdProduto = r.IdProduto, ProdutoDescricao = r.Produto?.Descricao,
            Versao = r.Versao, Descricao = r.Descricao, Vigente = r.Vigente,
            DataVigencia = r.DataVigencia, Observacoes = r.Observacoes
        };
    }

    [HttpPost]
    public async Task<ActionResult<RoteiroProducaoDto>> Create(RoteiroProducaoCreateDto dto)
    {
        var e = new RoteiroProducao
        {
            IdProduto = dto.IdProduto, Versao = dto.Versao, Descricao = dto.Descricao,
            Vigente = dto.Vigente, DataVigencia = dto.DataVigencia, Observacoes = dto.Observacoes
        };
        _db.RoteirosProducao.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new RoteiroProducaoDto
        {
            Id = e.Id, IdProduto = e.IdProduto, Versao = e.Versao, Descricao = e.Descricao,
            Vigente = e.Vigente, DataVigencia = e.DataVigencia, Observacoes = e.Observacoes
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, RoteiroProducaoUpdateDto dto)
    {
        var e = await _db.RoteirosProducao.FindAsync(id);
        if (e == null) return NotFound();
        e.IdProduto = dto.IdProduto; e.Versao = dto.Versao; e.Descricao = dto.Descricao;
        e.Vigente = dto.Vigente; e.DataVigencia = dto.DataVigencia; e.Observacoes = dto.Observacoes;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.RoteirosProducao.FindAsync(id);
        if (e == null) return NotFound();
        _db.RoteirosProducao.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
