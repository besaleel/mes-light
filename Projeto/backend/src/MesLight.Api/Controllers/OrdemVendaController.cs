using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdemVendaController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public OrdemVendaController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<OrdemVendaDto>>> GetAll([FromQuery] string? status)
    {
        var query = _db.OrdensVenda.Include(o => o.Produto).AsQueryable();
        if (!string.IsNullOrEmpty(status)) query = query.Where(o => o.Status == status);

        return await query.OrderByDescending(o => o.DataEmissao)
            .Select(o => new OrdemVendaDto
            {
                Id = o.Id, Numero = o.Numero, IdProduto = o.IdProduto,
                ProdutoDescricao = o.Produto != null ? o.Produto.Descricao : null,
                QuantidadeKg = o.QuantidadeKg, ClienteNome = o.ClienteNome,
                ClienteCnpj = o.ClienteCnpj, ClienteRef = o.ClienteRef,
                DataEmissao = o.DataEmissao, DataEntrega = o.DataEntrega,
                Status = o.Status, Observacoes = o.Observacoes,
                CriadoPor = o.CriadoPor, CriadoEm = o.CriadoEm
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<OrdemVendaDto>> GetById(int id)
    {
        var o = await _db.OrdensVenda.Include(x => x.Produto).FirstOrDefaultAsync(x => x.Id == id);
        if (o == null) return NotFound();
        return new OrdemVendaDto
        {
            Id = o.Id, Numero = o.Numero, IdProduto = o.IdProduto,
            ProdutoDescricao = o.Produto?.Descricao,
            QuantidadeKg = o.QuantidadeKg, ClienteNome = o.ClienteNome,
            ClienteCnpj = o.ClienteCnpj, ClienteRef = o.ClienteRef,
            DataEmissao = o.DataEmissao, DataEntrega = o.DataEntrega,
            Status = o.Status, Observacoes = o.Observacoes,
            CriadoPor = o.CriadoPor, CriadoEm = o.CriadoEm
        };
    }

    [HttpPost]
    public async Task<ActionResult<OrdemVendaDto>> Create(OrdemVendaCreateDto dto)
    {
        var e = new OrdemVenda
        {
            Numero = dto.Numero, IdProduto = dto.IdProduto, QuantidadeKg = dto.QuantidadeKg,
            ClienteNome = dto.ClienteNome, ClienteCnpj = dto.ClienteCnpj, ClienteRef = dto.ClienteRef,
            DataEmissao = dto.DataEmissao, DataEntrega = dto.DataEntrega,
            Status = dto.Status, Observacoes = dto.Observacoes, CriadoPor = dto.CriadoPor
        };
        _db.OrdensVenda.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, new OrdemVendaDto
        {
            Id = e.Id, Numero = e.Numero, IdProduto = e.IdProduto,
            QuantidadeKg = e.QuantidadeKg, ClienteNome = e.ClienteNome,
            ClienteCnpj = e.ClienteCnpj, ClienteRef = e.ClienteRef,
            DataEmissao = e.DataEmissao, DataEntrega = e.DataEntrega,
            Status = e.Status, Observacoes = e.Observacoes,
            CriadoPor = e.CriadoPor, CriadoEm = e.CriadoEm
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, OrdemVendaUpdateDto dto)
    {
        var e = await _db.OrdensVenda.FindAsync(id);
        if (e == null) return NotFound();
        e.Numero = dto.Numero; e.IdProduto = dto.IdProduto; e.QuantidadeKg = dto.QuantidadeKg;
        e.ClienteNome = dto.ClienteNome; e.ClienteCnpj = dto.ClienteCnpj; e.ClienteRef = dto.ClienteRef;
        e.DataEmissao = dto.DataEmissao; e.DataEntrega = dto.DataEntrega;
        e.Status = dto.Status; e.Observacoes = dto.Observacoes;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.OrdensVenda.FindAsync(id);
        if (e == null) return NotFound();
        _db.OrdensVenda.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
