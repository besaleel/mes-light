using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProdutoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public ProdutoController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ProdutoDto>>> GetAll([FromQuery] bool? ativo)
    {
        var query = _db.Produtos
            .Include(p => p.TipoProduto)
            .Include(p => p.FamiliaLiga)
            .Include(p => p.Unidade)
            .AsQueryable();
        if (ativo.HasValue) query = query.Where(p => p.Ativo == ativo.Value);

        return await query.OrderBy(p => p.Codigo)
            .Select(p => new ProdutoDto
            {
                Id = p.Id, Codigo = p.Codigo, Descricao = p.Descricao, DescricaoCurta = p.DescricaoCurta,
                IdTipoProduto = p.IdTipoProduto, TipoProdutoDescricao = p.TipoProduto != null ? p.TipoProduto.Descricao : null,
                IdFamiliaLiga = p.IdFamiliaLiga, FamiliaLigaDescricao = p.FamiliaLiga != null ? p.FamiliaLiga.Descricao : null,
                IdUnidade = p.IdUnidade, UnidadeSigla = p.Unidade != null ? p.Unidade.Sigla : null,
                LoteMinimoKg = p.LoteMinimoKg, LoteMaximoKg = p.LoteMaximoKg, LotePadraoKg = p.LotePadraoKg,
                LoteMultiploKg = p.LoteMultiploKg, PoliticaResiduo = p.PoliticaResiduo,
                PermiteCampaign = p.PermiteCampaign, LeadTimeDias = p.LeadTimeDias,
                Observacoes = p.Observacoes, Ativo = p.Ativo
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ProdutoDto>> GetById(int id)
    {
        var p = await _db.Produtos
            .Include(x => x.TipoProduto).Include(x => x.FamiliaLiga).Include(x => x.Unidade)
            .FirstOrDefaultAsync(x => x.Id == id);
        if (p == null) return NotFound();
        return new ProdutoDto
        {
            Id = p.Id, Codigo = p.Codigo, Descricao = p.Descricao, DescricaoCurta = p.DescricaoCurta,
            IdTipoProduto = p.IdTipoProduto, TipoProdutoDescricao = p.TipoProduto?.Descricao,
            IdFamiliaLiga = p.IdFamiliaLiga, FamiliaLigaDescricao = p.FamiliaLiga?.Descricao,
            IdUnidade = p.IdUnidade, UnidadeSigla = p.Unidade?.Sigla,
            LoteMinimoKg = p.LoteMinimoKg, LoteMaximoKg = p.LoteMaximoKg, LotePadraoKg = p.LotePadraoKg,
            LoteMultiploKg = p.LoteMultiploKg, PoliticaResiduo = p.PoliticaResiduo,
            PermiteCampaign = p.PermiteCampaign, LeadTimeDias = p.LeadTimeDias,
            Observacoes = p.Observacoes, Ativo = p.Ativo
        };
    }

    [HttpPost]
    public async Task<ActionResult<ProdutoDto>> Create(ProdutoCreateDto dto)
    {
        var e = new Produto
        {
            Codigo = dto.Codigo, Descricao = dto.Descricao, DescricaoCurta = dto.DescricaoCurta,
            IdTipoProduto = dto.IdTipoProduto, IdFamiliaLiga = dto.IdFamiliaLiga, IdUnidade = dto.IdUnidade,
            LoteMinimoKg = dto.LoteMinimoKg, LoteMaximoKg = dto.LoteMaximoKg, LotePadraoKg = dto.LotePadraoKg,
            LoteMultiploKg = dto.LoteMultiploKg, PoliticaResiduo = dto.PoliticaResiduo,
            PermiteCampaign = dto.PermiteCampaign, LeadTimeDias = dto.LeadTimeDias,
            Observacoes = dto.Observacoes, Ativo = dto.Ativo
        };
        _db.Produtos.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new ProdutoDto
        {
            Id = e.Id, Codigo = e.Codigo, Descricao = e.Descricao, DescricaoCurta = e.DescricaoCurta,
            IdTipoProduto = e.IdTipoProduto, IdFamiliaLiga = e.IdFamiliaLiga, IdUnidade = e.IdUnidade,
            LoteMinimoKg = e.LoteMinimoKg, LoteMaximoKg = e.LoteMaximoKg, LotePadraoKg = e.LotePadraoKg,
            LoteMultiploKg = e.LoteMultiploKg, PoliticaResiduo = e.PoliticaResiduo,
            PermiteCampaign = e.PermiteCampaign, LeadTimeDias = e.LeadTimeDias,
            Observacoes = e.Observacoes, Ativo = e.Ativo
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, ProdutoUpdateDto dto)
    {
        var e = await _db.Produtos.FindAsync(id);
        if (e == null) return NotFound();
        e.Codigo = dto.Codigo; e.Descricao = dto.Descricao; e.DescricaoCurta = dto.DescricaoCurta;
        e.IdTipoProduto = dto.IdTipoProduto; e.IdFamiliaLiga = dto.IdFamiliaLiga; e.IdUnidade = dto.IdUnidade;
        e.LoteMinimoKg = dto.LoteMinimoKg; e.LoteMaximoKg = dto.LoteMaximoKg; e.LotePadraoKg = dto.LotePadraoKg;
        e.LoteMultiploKg = dto.LoteMultiploKg; e.PoliticaResiduo = dto.PoliticaResiduo;
        e.PermiteCampaign = dto.PermiteCampaign; e.LeadTimeDias = dto.LeadTimeDias;
        e.Observacoes = dto.Observacoes; e.Ativo = dto.Ativo;
        e.AtualizadoEm = DateTime.Now;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.Produtos.FindAsync(id);
        if (e == null) return NotFound();
        _db.Produtos.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
