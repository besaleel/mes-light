using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;
using System.Globalization;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdemVendaController : ControllerBase
{
    private readonly MesLightDbContext _db;
    private readonly IHttpClientFactory _httpFactory;
    public OrdemVendaController(MesLightDbContext db, IHttpClientFactory httpFactory)
    {
        _db = db;
        _httpFactory = httpFactory;
    }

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

    // ── IMPORTAÇÃO CSV ────────────────────────────────────────────
    [HttpPost("importar-csv")]
    [RequestSizeLimit(10 * 1024 * 1024)]
    public async Task<ActionResult<ImportacaoResultadoDto>> ImportarCsv(IFormFile arquivo)
    {
        if (arquivo == null || arquivo.Length == 0)
            return BadRequest("Arquivo não enviado");

        var resultado = new ImportacaoResultadoDto();
        var numerosExistentes = await _db.OrdensVenda.Select(o => o.Numero).ToHashSetAsync();
        var produtos = await _db.Produtos.Where(p => p.Ativo).ToDictionaryAsync(p => p.Codigo, p => p.Id);

        using var reader = new StreamReader(arquivo.OpenReadStream(), Encoding.UTF8);
        var linhaNum = 0;

        while (!reader.EndOfStream)
        {
            var linha = await reader.ReadLineAsync();
            linhaNum++;
            if (linhaNum == 1 || string.IsNullOrWhiteSpace(linha)) continue; // header

            var cols = linha.Split(';');
            if (cols.Length < 8)
            {
                resultado.Erros++;
                resultado.ListaErros.Add(new ImportacaoErroDto { Linha = linhaNum, Motivo = $"Linha com {cols.Length} colunas (mínimo 8)" });
                continue;
            }

            var numero = cols[0].Trim();
            var produtoCodigo = cols[1].Trim();
            var quantidadeStr = cols[2].Trim();
            var clienteNome = cols[3].Trim();
            var clienteCnpj = cols[4].Trim();
            var clienteRef = cols[5].Trim();
            var emissaoStr = cols[6].Trim();
            var entregaStr = cols[7].Trim();
            var obs = cols.Length > 8 ? cols[8].Trim() : null;

            // Duplicata
            if (numerosExistentes.Contains(numero))
            {
                resultado.Duplicadas++;
                continue;
            }

            // Produto
            if (!produtos.TryGetValue(produtoCodigo, out var idProduto))
            {
                resultado.Erros++;
                resultado.ListaErros.Add(new ImportacaoErroDto { Linha = linhaNum, Motivo = $"Produto '{produtoCodigo}' não encontrado" });
                continue;
            }

            // Quantidade
            if (!decimal.TryParse(quantidadeStr, NumberStyles.Any, CultureInfo.InvariantCulture, out var qtd) || qtd <= 0)
            {
                resultado.Erros++;
                resultado.ListaErros.Add(new ImportacaoErroDto { Linha = linhaNum, Motivo = $"Quantidade inválida: '{quantidadeStr}'" });
                continue;
            }

            // Datas
            if (!DateOnly.TryParse(emissaoStr, out var emissao))
            {
                resultado.Erros++;
                resultado.ListaErros.Add(new ImportacaoErroDto { Linha = linhaNum, Motivo = $"Data emissão inválida: '{emissaoStr}'" });
                continue;
            }
            if (!DateOnly.TryParse(entregaStr, out var entrega))
            {
                resultado.Erros++;
                resultado.ListaErros.Add(new ImportacaoErroDto { Linha = linhaNum, Motivo = $"Data entrega inválida: '{entregaStr}'" });
                continue;
            }

            var ov = new OrdemVenda
            {
                Numero = numero,
                IdProduto = idProduto,
                QuantidadeKg = qtd,
                ClienteNome = clienteNome,
                ClienteCnpj = string.IsNullOrEmpty(clienteCnpj) ? null : clienteCnpj,
                ClienteRef = string.IsNullOrEmpty(clienteRef) ? null : clienteRef,
                DataEmissao = emissao,
                DataEntrega = entrega,
                Observacoes = obs,
                Status = "ABERTA"
            };
            _db.OrdensVenda.Add(ov);
            numerosExistentes.Add(numero);
            resultado.Importadas++;
        }

        if (resultado.Importadas > 0)
            await _db.SaveChangesAsync();

        return Ok(resultado);
    }

    // ── IMPORTAÇÃO VIA API EXTERNA ────────────────────────────────
    [HttpPost("importar-api")]
    public async Task<ActionResult<ImportacaoResultadoDto>> ImportarApi()
    {
        var cfg = await _db.ConfiguracaoIntegracao.FindAsync(1);
        if (cfg == null || cfg.ModalidadeAtiva != "API")
            return BadRequest("Integração API não está configurada/ativa");

        if (string.IsNullOrEmpty(cfg.ApiUrl))
            return BadRequest("URL da API não configurada");

        var resultado = new ImportacaoResultadoDto();

        try
        {
            var client = _httpFactory.CreateClient();
            client.Timeout = TimeSpan.FromSeconds(30);

            // Auth header
            if (!string.IsNullOrEmpty(cfg.ApiHeaderAuthTipo) && !string.IsNullOrEmpty(cfg.ApiHeaderAuthValor))
            {
                switch (cfg.ApiHeaderAuthTipo.ToUpper())
                {
                    case "BEARER":
                        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", cfg.ApiHeaderAuthValor);
                        break;
                    case "API_KEY":
                        client.DefaultRequestHeaders.Add("X-Api-Key", cfg.ApiHeaderAuthValor);
                        break;
                    case "BASIC":
                        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Basic", cfg.ApiHeaderAuthValor);
                        break;
                }
            }

            HttpResponseMessage response;
            if (cfg.ApiMetodo?.ToUpper() == "POST")
            {
                var bodyContent = cfg.ApiBodyParams ?? "{}";
                response = await client.PostAsync(cfg.ApiUrl, new StringContent(bodyContent, Encoding.UTF8, "application/json"));
            }
            else
            {
                response = await client.GetAsync(cfg.ApiUrl);
            }

            if (!response.IsSuccessStatusCode)
                return BadRequest($"API retornou status {(int)response.StatusCode}: {response.ReasonPhrase}");

            var json = await response.Content.ReadAsStringAsync();
            var options = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };
            var items = JsonSerializer.Deserialize<List<OvApiItem>>(json, options);

            if (items == null || items.Count == 0)
                return Ok(resultado);

            var numerosExistentes = await _db.OrdensVenda.Select(o => o.Numero).ToHashSetAsync();
            var produtos = await _db.Produtos.Where(p => p.Ativo).ToDictionaryAsync(p => p.Codigo, p => p.Id);

            var linhaNum = 0;
            foreach (var item in items)
            {
                linhaNum++;

                if (string.IsNullOrEmpty(item.Numero))
                {
                    resultado.Erros++;
                    resultado.ListaErros.Add(new ImportacaoErroDto { Linha = linhaNum, Motivo = "Número da OV vazio" });
                    continue;
                }

                if (numerosExistentes.Contains(item.Numero))
                {
                    resultado.Duplicadas++;
                    continue;
                }

                if (!produtos.TryGetValue(item.ProdutoCodigo ?? "", out var idProduto))
                {
                    resultado.Erros++;
                    resultado.ListaErros.Add(new ImportacaoErroDto { Linha = linhaNum, Motivo = $"Produto '{item.ProdutoCodigo}' não encontrado" });
                    continue;
                }

                if (item.QuantidadeKg <= 0)
                {
                    resultado.Erros++;
                    resultado.ListaErros.Add(new ImportacaoErroDto { Linha = linhaNum, Motivo = "Quantidade inválida" });
                    continue;
                }

                var ov = new OrdemVenda
                {
                    Numero = item.Numero,
                    IdProduto = idProduto,
                    QuantidadeKg = item.QuantidadeKg,
                    ClienteNome = item.ClienteNome ?? "N/I",
                    ClienteCnpj = item.ClienteCnpj,
                    ClienteRef = item.ClienteRef,
                    DataEmissao = item.DataEmissao,
                    DataEntrega = item.DataEntrega,
                    Observacoes = item.Observacoes,
                    Status = "ABERTA"
                };
                _db.OrdensVenda.Add(ov);
                numerosExistentes.Add(item.Numero);
                resultado.Importadas++;
            }

            if (resultado.Importadas > 0)
                await _db.SaveChangesAsync();
        }
        catch (TaskCanceledException)
        {
            return BadRequest("Timeout ao conectar na API externa (limite: 30s)");
        }
        catch (HttpRequestException ex)
        {
            return BadRequest($"Erro ao conectar na API externa: {ex.Message}");
        }

        return Ok(resultado);
    }

    private class OvApiItem
    {
        public string? Numero { get; set; }
        public string? ProdutoCodigo { get; set; }
        public decimal QuantidadeKg { get; set; }
        public string? ClienteNome { get; set; }
        public string? ClienteCnpj { get; set; }
        public string? ClienteRef { get; set; }
        public DateOnly DataEmissao { get; set; }
        public DateOnly DataEntrega { get; set; }
        public string? Observacoes { get; set; }
    }
}
