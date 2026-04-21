using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProdutoRegraController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public ProdutoRegraController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ProdutoRegraDto>>> GetAll([FromQuery] int? idProduto)
    {
        var query = _db.ProdutoRegras.Include(r => r.Produto).AsQueryable();
        if (idProduto.HasValue) query = query.Where(r => r.IdProduto == idProduto.Value);

        return await query.OrderBy(r => r.IdProduto).ThenBy(r => r.TipoRegra)
            .Select(r => new ProdutoRegraDto
            {
                Id = r.Id, IdProduto = r.IdProduto,
                ProdutoDescricao = r.Produto != null ? r.Produto.Descricao : null,
                TipoRegra = r.TipoRegra, Parametro = r.Parametro,
                ValorMin = r.ValorMin, ValorMax = r.ValorMax, ValorNominal = r.ValorNominal,
                Unidade = r.Unidade, AplicarEm = r.AplicarEm,
                AcaoViolacao = r.AcaoViolacao, Mensagem = r.Mensagem, Ativo = r.Ativo
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ProdutoRegraDto>> GetById(int id)
    {
        var r = await _db.ProdutoRegras.Include(x => x.Produto).FirstOrDefaultAsync(x => x.Id == id);
        if (r == null) return NotFound();
        return new ProdutoRegraDto
        {
            Id = r.Id, IdProduto = r.IdProduto, ProdutoDescricao = r.Produto?.Descricao,
            TipoRegra = r.TipoRegra, Parametro = r.Parametro,
            ValorMin = r.ValorMin, ValorMax = r.ValorMax, ValorNominal = r.ValorNominal,
            Unidade = r.Unidade, AplicarEm = r.AplicarEm,
            AcaoViolacao = r.AcaoViolacao, Mensagem = r.Mensagem, Ativo = r.Ativo
        };
    }

    [HttpPost]
    public async Task<ActionResult<ProdutoRegraDto>> Create(ProdutoRegraCreateDto dto)
    {
        var e = new ProdutoRegra
        {
            IdProduto = dto.IdProduto, TipoRegra = dto.TipoRegra, Parametro = dto.Parametro,
            ValorMin = dto.ValorMin, ValorMax = dto.ValorMax, ValorNominal = dto.ValorNominal,
            Unidade = dto.Unidade, AplicarEm = dto.AplicarEm,
            AcaoViolacao = dto.AcaoViolacao, Mensagem = dto.Mensagem, Ativo = dto.Ativo
        };
        _db.ProdutoRegras.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new ProdutoRegraDto
        {
            Id = e.Id, IdProduto = e.IdProduto, TipoRegra = e.TipoRegra, Parametro = e.Parametro,
            ValorMin = e.ValorMin, ValorMax = e.ValorMax, ValorNominal = e.ValorNominal,
            Unidade = e.Unidade, AplicarEm = e.AplicarEm,
            AcaoViolacao = e.AcaoViolacao, Mensagem = e.Mensagem, Ativo = e.Ativo
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, ProdutoRegraUpdateDto dto)
    {
        var e = await _db.ProdutoRegras.FindAsync(id);
        if (e == null) return NotFound();
        e.IdProduto = dto.IdProduto; e.TipoRegra = dto.TipoRegra; e.Parametro = dto.Parametro;
        e.ValorMin = dto.ValorMin; e.ValorMax = dto.ValorMax; e.ValorNominal = dto.ValorNominal;
        e.Unidade = dto.Unidade; e.AplicarEm = dto.AplicarEm;
        e.AcaoViolacao = dto.AcaoViolacao; e.Mensagem = dto.Mensagem; e.Ativo = dto.Ativo;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.ProdutoRegras.FindAsync(id);
        if (e == null) return NotFound();
        _db.ProdutoRegras.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
