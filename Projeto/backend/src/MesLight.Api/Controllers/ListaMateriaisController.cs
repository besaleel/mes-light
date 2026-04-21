using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ListaMateriaisController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public ListaMateriaisController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ListaMateriaisDto>>> GetAll([FromQuery] int? idProduto)
    {
        var query = _db.ListasMateriais.Include(l => l.Produto).AsQueryable();
        if (idProduto.HasValue) query = query.Where(l => l.IdProduto == idProduto.Value);

        return await query.OrderBy(l => l.IdProduto).ThenByDescending(l => l.Versao)
            .Select(l => new ListaMateriaisDto
            {
                Id = l.Id, IdProduto = l.IdProduto,
                ProdutoDescricao = l.Produto != null ? l.Produto.Descricao : null,
                Versao = l.Versao, Vigente = l.Vigente,
                QuantidadeBase = l.QuantidadeBase, Observacoes = l.Observacoes
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ListaMateriaisDto>> GetById(int id)
    {
        var l = await _db.ListasMateriais.Include(x => x.Produto).FirstOrDefaultAsync(x => x.Id == id);
        if (l == null) return NotFound();
        return new ListaMateriaisDto
        {
            Id = l.Id, IdProduto = l.IdProduto, ProdutoDescricao = l.Produto?.Descricao,
            Versao = l.Versao, Vigente = l.Vigente,
            QuantidadeBase = l.QuantidadeBase, Observacoes = l.Observacoes
        };
    }

    [HttpPost]
    public async Task<ActionResult<ListaMateriaisDto>> Create(ListaMateriaisCreateDto dto)
    {
        var e = new ListaMateriais
        {
            IdProduto = dto.IdProduto, Versao = dto.Versao, Vigente = dto.Vigente,
            QuantidadeBase = dto.QuantidadeBase, Observacoes = dto.Observacoes
        };
        _db.ListasMateriais.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new ListaMateriaisDto
        {
            Id = e.Id, IdProduto = e.IdProduto, Versao = e.Versao, Vigente = e.Vigente,
            QuantidadeBase = e.QuantidadeBase, Observacoes = e.Observacoes
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, ListaMateriaisUpdateDto dto)
    {
        var e = await _db.ListasMateriais.FindAsync(id);
        if (e == null) return NotFound();
        e.IdProduto = dto.IdProduto; e.Versao = dto.Versao; e.Vigente = dto.Vigente;
        e.QuantidadeBase = dto.QuantidadeBase; e.Observacoes = dto.Observacoes;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.ListasMateriais.FindAsync(id);
        if (e == null) return NotFound();
        _db.ListasMateriais.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}

[ApiController]
[Route("api/[controller]")]
public class ListaMateriaisItemController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public ListaMateriaisItemController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ListaMateriaisItemDto>>> GetAll([FromQuery] int? idLista)
    {
        var query = _db.ListaMateriaisItens
            .Include(i => i.Insumo).Include(i => i.Operacao).AsQueryable();
        if (idLista.HasValue) query = query.Where(i => i.IdLista == idLista.Value);

        return await query.OrderBy(i => i.Id)
            .Select(i => new ListaMateriaisItemDto
            {
                Id = i.Id, IdLista = i.IdLista, IdInsumo = i.IdInsumo,
                InsumoDescricao = i.Insumo != null ? i.Insumo.Descricao : null,
                Quantidade = i.Quantidade, PercentualPerda = i.PercentualPerda,
                IdOperacao = i.IdOperacao,
                OperacaoDescricao = i.Operacao != null ? i.Operacao.Descricao : null,
                Observacoes = i.Observacoes
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ListaMateriaisItemDto>> GetById(int id)
    {
        var i = await _db.ListaMateriaisItens
            .Include(x => x.Insumo).Include(x => x.Operacao)
            .FirstOrDefaultAsync(x => x.Id == id);
        if (i == null) return NotFound();
        return new ListaMateriaisItemDto
        {
            Id = i.Id, IdLista = i.IdLista, IdInsumo = i.IdInsumo,
            InsumoDescricao = i.Insumo?.Descricao,
            Quantidade = i.Quantidade, PercentualPerda = i.PercentualPerda,
            IdOperacao = i.IdOperacao, OperacaoDescricao = i.Operacao?.Descricao,
            Observacoes = i.Observacoes
        };
    }

    [HttpPost]
    public async Task<ActionResult<ListaMateriaisItemDto>> Create(ListaMateriaisItemCreateDto dto)
    {
        var e = new ListaMateriaisItem
        {
            IdLista = dto.IdLista, IdInsumo = dto.IdInsumo, Quantidade = dto.Quantidade,
            PercentualPerda = dto.PercentualPerda, IdOperacao = dto.IdOperacao,
            Observacoes = dto.Observacoes
        };
        _db.ListaMateriaisItens.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new ListaMateriaisItemDto
        {
            Id = e.Id, IdLista = e.IdLista, IdInsumo = e.IdInsumo, Quantidade = e.Quantidade,
            PercentualPerda = e.PercentualPerda, IdOperacao = e.IdOperacao,
            Observacoes = e.Observacoes
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, ListaMateriaisItemUpdateDto dto)
    {
        var e = await _db.ListaMateriaisItens.FindAsync(id);
        if (e == null) return NotFound();
        e.IdLista = dto.IdLista; e.IdInsumo = dto.IdInsumo; e.Quantidade = dto.Quantidade;
        e.PercentualPerda = dto.PercentualPerda; e.IdOperacao = dto.IdOperacao;
        e.Observacoes = dto.Observacoes;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.ListaMateriaisItens.FindAsync(id);
        if (e == null) return NotFound();
        _db.ListaMateriaisItens.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}

[ApiController]
[Route("api/[controller]")]
public class ParametroQualidadeController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public ParametroQualidadeController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ParametroQualidadeDto>>> GetAll([FromQuery] int? idOperacao)
    {
        var query = _db.ParametrosQualidade.AsQueryable();
        if (idOperacao.HasValue) query = query.Where(p => p.IdOperacao == idOperacao.Value);

        return await query.OrderBy(p => p.Id)
            .Select(p => new ParametroQualidadeDto
            {
                Id = p.Id, IdOperacao = p.IdOperacao, Descricao = p.Descricao,
                TipoValor = p.TipoValor, ValorMinimo = p.ValorMinimo,
                ValorMaximo = p.ValorMaximo, ValorNominal = p.ValorNominal,
                Unidade = p.Unidade, OpcoesLista = p.OpcoesLista,
                Obrigatorio = p.Obrigatorio, Ativo = p.Ativo
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ParametroQualidadeDto>> GetById(int id)
    {
        var p = await _db.ParametrosQualidade.FindAsync(id);
        if (p == null) return NotFound();
        return new ParametroQualidadeDto
        {
            Id = p.Id, IdOperacao = p.IdOperacao, Descricao = p.Descricao,
            TipoValor = p.TipoValor, ValorMinimo = p.ValorMinimo,
            ValorMaximo = p.ValorMaximo, ValorNominal = p.ValorNominal,
            Unidade = p.Unidade, OpcoesLista = p.OpcoesLista,
            Obrigatorio = p.Obrigatorio, Ativo = p.Ativo
        };
    }

    [HttpPost]
    public async Task<ActionResult<ParametroQualidadeDto>> Create(ParametroQualidadeCreateDto dto)
    {
        var e = new ParametroQualidade
        {
            IdOperacao = dto.IdOperacao, Descricao = dto.Descricao, TipoValor = dto.TipoValor,
            ValorMinimo = dto.ValorMinimo, ValorMaximo = dto.ValorMaximo, ValorNominal = dto.ValorNominal,
            Unidade = dto.Unidade, OpcoesLista = dto.OpcoesLista,
            Obrigatorio = dto.Obrigatorio, Ativo = dto.Ativo
        };
        _db.ParametrosQualidade.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new ParametroQualidadeDto
        {
            Id = e.Id, IdOperacao = e.IdOperacao, Descricao = e.Descricao, TipoValor = e.TipoValor,
            ValorMinimo = e.ValorMinimo, ValorMaximo = e.ValorMaximo, ValorNominal = e.ValorNominal,
            Unidade = e.Unidade, OpcoesLista = e.OpcoesLista,
            Obrigatorio = e.Obrigatorio, Ativo = e.Ativo
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, ParametroQualidadeUpdateDto dto)
    {
        var e = await _db.ParametrosQualidade.FindAsync(id);
        if (e == null) return NotFound();
        e.IdOperacao = dto.IdOperacao; e.Descricao = dto.Descricao; e.TipoValor = dto.TipoValor;
        e.ValorMinimo = dto.ValorMinimo; e.ValorMaximo = dto.ValorMaximo; e.ValorNominal = dto.ValorNominal;
        e.Unidade = dto.Unidade; e.OpcoesLista = dto.OpcoesLista;
        e.Obrigatorio = dto.Obrigatorio; e.Ativo = dto.Ativo;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.ParametrosQualidade.FindAsync(id);
        if (e == null) return NotFound();
        _db.ParametrosQualidade.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
