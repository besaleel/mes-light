using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdemProducaoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public OrdemProducaoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<OrdemProducaoDto>>> GetAll([FromQuery] string? status, [FromQuery] int? idProduto)
    {
        var query = _db.OrdensProducao
            .Include(o => o.OrdemVenda)
            .Include(o => o.Produto)
            .Include(o => o.Roteiro)
            .AsQueryable();
        if (!string.IsNullOrEmpty(status)) query = query.Where(o => o.Status == status);
        if (idProduto.HasValue) query = query.Where(o => o.IdProduto == idProduto.Value);

        return await query.OrderByDescending(o => o.CriadoEm)
            .Select(o => new OrdemProducaoDto
            {
                Id = o.Id, Numero = o.Numero,
                IdOrdemVenda = o.IdOrdemVenda, OrdemVendaNumero = o.OrdemVenda != null ? o.OrdemVenda.Numero : null,
                IdProduto = o.IdProduto, ProdutoDescricao = o.Produto != null ? o.Produto.Descricao : null,
                IdRoteiro = o.IdRoteiro, RoteiroDescricao = o.Roteiro != null ? o.Roteiro.Descricao : null,
                IdListaMat = o.IdListaMat, Quantidade = o.Quantidade,
                DataPrevista = o.DataPrevista, DataInicio = o.DataInicio, DataFim = o.DataFim,
                Status = o.Status, Prioridade = o.Prioridade,
                IsCampaign = o.IsCampaign, CampaignId = o.CampaignId,
                Observacoes = o.Observacoes, CriadoPor = o.CriadoPor, CriadoEm = o.CriadoEm
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<OrdemProducaoDto>> GetById(int id)
    {
        var o = await _db.OrdensProducao
            .Include(x => x.OrdemVenda).Include(x => x.Produto).Include(x => x.Roteiro)
            .FirstOrDefaultAsync(x => x.Id == id);
        if (o == null) return NotFound();
        return new OrdemProducaoDto
        {
            Id = o.Id, Numero = o.Numero,
            IdOrdemVenda = o.IdOrdemVenda, OrdemVendaNumero = o.OrdemVenda?.Numero,
            IdProduto = o.IdProduto, ProdutoDescricao = o.Produto?.Descricao,
            IdRoteiro = o.IdRoteiro, RoteiroDescricao = o.Roteiro?.Descricao,
            IdListaMat = o.IdListaMat, Quantidade = o.Quantidade,
            DataPrevista = o.DataPrevista, DataInicio = o.DataInicio, DataFim = o.DataFim,
            Status = o.Status, Prioridade = o.Prioridade,
            IsCampaign = o.IsCampaign, CampaignId = o.CampaignId,
            Observacoes = o.Observacoes, CriadoPor = o.CriadoPor, CriadoEm = o.CriadoEm
        };
    }

    [HttpPost]
    public async Task<ActionResult<OrdemProducaoDto>> Create(OrdemProducaoCreateDto dto)
    {
        var e = new OrdemProducao
        {
            Numero = dto.Numero, IdOrdemVenda = dto.IdOrdemVenda,
            IdProduto = dto.IdProduto, IdRoteiro = dto.IdRoteiro, IdListaMat = dto.IdListaMat,
            Quantidade = dto.Quantidade, DataPrevista = dto.DataPrevista,
            Status = dto.Status, Prioridade = dto.Prioridade,
            IsCampaign = dto.IsCampaign, CampaignId = dto.CampaignId,
            Observacoes = dto.Observacoes, CriadoPor = dto.CriadoPor
        };
        _db.OrdensProducao.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new OrdemProducaoDto
        {
            Id = e.Id, Numero = e.Numero, IdOrdemVenda = e.IdOrdemVenda,
            IdProduto = e.IdProduto, IdRoteiro = e.IdRoteiro, IdListaMat = e.IdListaMat,
            Quantidade = e.Quantidade, DataPrevista = e.DataPrevista,
            Status = e.Status, Prioridade = e.Prioridade,
            IsCampaign = e.IsCampaign, CampaignId = e.CampaignId,
            Observacoes = e.Observacoes, CriadoPor = e.CriadoPor, CriadoEm = e.CriadoEm
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, OrdemProducaoUpdateDto dto)
    {
        var e = await _db.OrdensProducao.FindAsync(id);
        if (e == null) return NotFound();
        e.Numero = dto.Numero; e.IdOrdemVenda = dto.IdOrdemVenda;
        e.IdProduto = dto.IdProduto; e.IdRoteiro = dto.IdRoteiro; e.IdListaMat = dto.IdListaMat;
        e.Quantidade = dto.Quantidade; e.DataPrevista = dto.DataPrevista;
        e.DataInicio = dto.DataInicio; e.DataFim = dto.DataFim;
        e.Status = dto.Status; e.Prioridade = dto.Prioridade;
        e.IsCampaign = dto.IsCampaign; e.CampaignId = dto.CampaignId;
        e.Observacoes = dto.Observacoes;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.OrdensProducao.FindAsync(id);
        if (e == null) return NotFound();
        _db.OrdensProducao.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
