using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EstoqueProducaoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public EstoqueProducaoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<EstoqueProducaoDto>>> GetAll([FromQuery] int? idProduto, [FromQuery] string? tipoMovimento)
    {
        var query = _db.EstoqueProducao
            .Include(e => e.Produto)
            .Include(e => e.OrdemProducao)
            .AsQueryable();
        if (idProduto.HasValue) query = query.Where(e => e.IdProduto == idProduto.Value);
        if (!string.IsNullOrEmpty(tipoMovimento)) query = query.Where(e => e.TipoMovimento == tipoMovimento);

        return await query.OrderByDescending(e => e.DataMovimento)
            .Select(e => new EstoqueProducaoDto
            {
                Id = e.Id, IdProduto = e.IdProduto,
                ProdutoDescricao = e.Produto != null ? e.Produto.Descricao : null,
                IdOp = e.IdOp, OpNumero = e.OrdemProducao != null ? e.OrdemProducao.Numero : null,
                Lote = e.Lote, Quantidade = e.Quantidade,
                TipoMovimento = e.TipoMovimento, DataMovimento = e.DataMovimento,
                ReferenciaOv = e.ReferenciaOv, Observacoes = e.Observacoes, CriadoPor = e.CriadoPor
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<EstoqueProducaoDto>> GetById(int id)
    {
        var e = await _db.EstoqueProducao
            .Include(x => x.Produto).Include(x => x.OrdemProducao)
            .FirstOrDefaultAsync(x => x.Id == id);
        if (e == null) return NotFound();
        return new EstoqueProducaoDto
        {
            Id = e.Id, IdProduto = e.IdProduto, ProdutoDescricao = e.Produto?.Descricao,
            IdOp = e.IdOp, OpNumero = e.OrdemProducao?.Numero,
            Lote = e.Lote, Quantidade = e.Quantidade,
            TipoMovimento = e.TipoMovimento, DataMovimento = e.DataMovimento,
            ReferenciaOv = e.ReferenciaOv, Observacoes = e.Observacoes, CriadoPor = e.CriadoPor
        };
    }

    [HttpPost]
    public async Task<ActionResult<EstoqueProducaoDto>> Create(EstoqueProducaoCreateDto dto)
    {
        var e = new EstoqueProducao
        {
            IdProduto = dto.IdProduto, IdOp = dto.IdOp, Lote = dto.Lote,
            Quantidade = dto.Quantidade, TipoMovimento = dto.TipoMovimento,
            DataMovimento = dto.DataMovimento ?? DateTime.Now,
            ReferenciaOv = dto.ReferenciaOv, Observacoes = dto.Observacoes, CriadoPor = dto.CriadoPor
        };
        _db.EstoqueProducao.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new EstoqueProducaoDto
        {
            Id = e.Id, IdProduto = e.IdProduto, IdOp = e.IdOp, Lote = e.Lote,
            Quantidade = e.Quantidade, TipoMovimento = e.TipoMovimento,
            DataMovimento = e.DataMovimento, ReferenciaOv = e.ReferenciaOv,
            Observacoes = e.Observacoes, CriadoPor = e.CriadoPor
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, EstoqueProducaoUpdateDto dto)
    {
        var e = await _db.EstoqueProducao.FindAsync(id);
        if (e == null) return NotFound();
        e.IdProduto = dto.IdProduto; e.IdOp = dto.IdOp; e.Lote = dto.Lote;
        e.Quantidade = dto.Quantidade; e.TipoMovimento = dto.TipoMovimento;
        if (dto.DataMovimento.HasValue) e.DataMovimento = dto.DataMovimento.Value;
        e.ReferenciaOv = dto.ReferenciaOv; e.Observacoes = dto.Observacoes;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.EstoqueProducao.FindAsync(id);
        if (e == null) return NotFound();
        _db.EstoqueProducao.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
