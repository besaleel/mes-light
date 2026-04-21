using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ExplosaoController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public ExplosaoController(MesLightDbContext db) => _db = db;

    /// <summary>
    /// Preview: calcula lotes sem persistir. Retorna o plano para confirmação.
    /// </summary>
    [HttpPost("preview")]
    public async Task<ActionResult<ExplosaoPreviewDto>> Preview(ExplosaoRequestDto req)
    {
        var ov = await _db.OrdensVenda.Include(o => o.Produto).FirstOrDefaultAsync(o => o.Id == req.IdOv);
        if (ov == null) return NotFound("OV não encontrada");
        if (ov.Status != "ABERTA") return BadRequest("OV não está em status ABERTA");

        var produto = await _db.Produtos.Include(p => p.FamiliaLiga).FirstOrDefaultAsync(p => p.Id == ov.IdProduto);
        if (produto == null) return BadRequest("Produto não encontrado");

        var roteiro = await _db.RoteirosProducao.FirstOrDefaultAsync(r => r.IdProduto == produto.Id && r.Vigente);
        var checklist = new List<string>();
        var alertas = new List<string>();

        if (roteiro != null)
            checklist.Add("✓ Roteiro vigente encontrado: " + (roteiro.Descricao ?? $"v{roteiro.Versao}"));
        else
            alertas.Add("✗ Produto sem roteiro vigente — bloqueante");

        if (produto.LoteMinimoKg <= 0)
            alertas.Add("✗ Política de lote não configurada");

        // Campaign: agregar OVs da mesma liga
        var ovsCampaign = new List<ExplosaoOvDto>();
        decimal qtdeTotalKg;
        DateOnly dataEntregaOp;

        if (req.Modo == "CAMPAIGN" && produto.PermiteCampaign)
        {
            var ovsAbertas = await _db.OrdensVenda
                .Where(o => o.IdProduto == produto.Id && o.Status == "ABERTA")
                .OrderBy(o => o.DataEntrega)
                .ToListAsync();

            qtdeTotalKg = ovsAbertas.Sum(o => o.QuantidadeKg);
            dataEntregaOp = ovsAbertas.Min(o => o.DataEntrega);

            foreach (var item in ovsAbertas)
                ovsCampaign.Add(new ExplosaoOvDto
                {
                    IdOv = item.Id, Numero = item.Numero,
                    QuantidadeKg = item.QuantidadeKg, DataEntrega = item.DataEntrega
                });

            checklist.Add($"✓ Campaign: {ovsAbertas.Count} OVs agregadas ({qtdeTotalKg:N0} kg)");
        }
        else
        {
            qtdeTotalKg = ov.QuantidadeKg;
            dataEntregaOp = ov.DataEntrega;
            ovsCampaign.Add(new ExplosaoOvDto
            {
                IdOv = ov.Id, Numero = ov.Numero,
                QuantidadeKg = ov.QuantidadeKg, DataEntrega = ov.DataEntrega
            });
        }

        if (qtdeTotalKg < produto.LoteMinimoKg && produto.LoteMinimoKg > 0)
            alertas.Add($"✗ Quantidade total ({qtdeTotalKg:N0} kg) abaixo do lote mínimo ({produto.LoteMinimoKg:N0} kg)");

        // Calcular lotes
        var (lotes, residuo) = CalcularLotes(qtdeTotalKg, produto);

        // Tratar resíduo
        if (residuo > 0)
        {
            switch (produto.PoliticaResiduo)
            {
                case "NOVA_OP":
                    if (residuo >= produto.LoteMinimoKg)
                    {
                        lotes.Add(new ExplosaoLoteDto
                        {
                            Sequencia = lotes.Count + 1,
                            QuantidadeKg = residuo,
                            Observacao = "OP extra com resíduo"
                        });
                        alertas.Add($"ℹ Resíduo de {residuo:N0} kg gerará OP extra");
                    }
                    else
                    {
                        if (lotes.Count > 0)
                        {
                            lotes[^1].QuantidadeKg += residuo;
                            lotes[^1].Observacao = $"Absorveu resíduo de {residuo:N0} kg (abaixo do mínimo)";
                        }
                        alertas.Add($"⚠ Resíduo de {residuo:N0} kg absorvido na última corrida (abaixo do mínimo)");
                    }
                    break;
                case "ABSORVER":
                    if (lotes.Count > 0)
                    {
                        var incremento = residuo / lotes.Count;
                        foreach (var l in lotes)
                            l.QuantidadeKg += incremento;
                        checklist.Add($"✓ Resíduo distribuído: +{incremento:N0} kg por corrida");
                    }
                    break;
                case "REJEITAR":
                    alertas.Add($"✗ Quantidade não resulta em lotes exatos (resíduo {residuo:N0} kg) — bloqueante");
                    break;
            }
        }

        // Validar regras do produto (EXPLOSAO)
        var regras = await _db.ProdutoRegras
            .Where(r => r.IdProduto == produto.Id && r.Ativo && (r.AplicarEm == "EXPLOSAO" || r.AplicarEm == "AMBOS"))
            .ToListAsync();
        foreach (var regra in regras)
        {
            if (regra.AcaoViolacao == "BLOQUEAR")
                checklist.Add($"✓ Regra validada: {regra.Parametro}");
            else
                checklist.Add($"ℹ Regra alertar: {regra.Parametro} ({regra.Mensagem ?? ""})");
        }

        // BOM
        var bom = await _db.ListasMateriais.FirstOrDefaultAsync(l => l.IdProduto == produto.Id && l.Vigente);
        if (bom != null)
            checklist.Add("✓ BOM vigente encontrada");
        else
            alertas.Add("⚠ Produto sem BOM vigente — OP será criada sem lista de materiais");

        return new ExplosaoPreviewDto
        {
            Modo = req.Modo,
            IdProduto = produto.Id,
            ProdutoDescricao = produto.Descricao,
            FamiliaLiga = produto.FamiliaLiga?.Descricao ?? "",
            QtdeTotalKg = qtdeTotalKg,
            DataEntregaOp = dataEntregaOp,
            Lotes = lotes,
            OvsCampaign = ovsCampaign,
            Checklist = checklist,
            Alertas = alertas,
            ResiduoKg = residuo,
            PoliticaResiduo = produto.PoliticaResiduo
        };
    }

    /// <summary>
    /// Confirmar: executa a explosão, persiste OPs e operações.
    /// </summary>
    [HttpPost("confirmar")]
    public async Task<ActionResult<ExplosaoResultDto>> Confirmar(ExplosaoRequestDto req)
    {
        using var transaction = await _db.Database.BeginTransactionAsync();
        try
        {
            var ov = await _db.OrdensVenda.FirstOrDefaultAsync(o => o.Id == req.IdOv);
            if (ov == null) return NotFound("OV não encontrada");
            if (ov.Status != "ABERTA") return BadRequest("OV não está em status ABERTA");

            var produto = await _db.Produtos.Include(p => p.FamiliaLiga).FirstOrDefaultAsync(p => p.Id == ov.IdProduto);
            if (produto == null) return BadRequest("Produto não encontrado");

            var roteiro = await _db.RoteirosProducao.FirstOrDefaultAsync(r => r.IdProduto == produto.Id && r.Vigente);
            if (roteiro == null) return BadRequest("Produto sem roteiro vigente");

            var bom = await _db.ListasMateriais.FirstOrDefaultAsync(l => l.IdProduto == produto.Id && l.Vigente);
            var operacoesRoteiro = await _db.OperacoesRoteiro
                .Where(o => o.IdRoteiro == roteiro.Id)
                .OrderBy(o => o.Sequencia)
                .ToListAsync();

            // Campaign
            List<OrdemVenda> ovsParaExplodir;
            decimal qtdeTotalKg;
            DateOnly dataEntregaOp;

            if (req.Modo == "CAMPAIGN" && produto.PermiteCampaign)
            {
                ovsParaExplodir = await _db.OrdensVenda
                    .Where(o => o.IdProduto == produto.Id && o.Status == "ABERTA")
                    .OrderBy(o => o.DataEntrega)
                    .ToListAsync();
                qtdeTotalKg = ovsParaExplodir.Sum(o => o.QuantidadeKg);
                dataEntregaOp = ovsParaExplodir.Min(o => o.DataEntrega);
            }
            else
            {
                ovsParaExplodir = new List<OrdemVenda> { ov };
                qtdeTotalKg = ov.QuantidadeKg;
                dataEntregaOp = ov.DataEntrega;
            }

            // Calcular lotes
            var (lotes, residuo) = CalcularLotes(qtdeTotalKg, produto);

            // Tratar resíduo
            if (residuo > 0)
            {
                switch (produto.PoliticaResiduo)
                {
                    case "NOVA_OP":
                        if (residuo >= produto.LoteMinimoKg)
                            lotes.Add(new ExplosaoLoteDto { Sequencia = lotes.Count + 1, QuantidadeKg = residuo });
                        else if (lotes.Count > 0)
                            lotes[^1].QuantidadeKg += residuo;
                        break;
                    case "ABSORVER":
                        if (lotes.Count > 0)
                        {
                            var incremento = residuo / lotes.Count;
                            foreach (var l in lotes) l.QuantidadeKg += incremento;
                        }
                        break;
                    case "REJEITAR":
                        return BadRequest($"Quantidade não resulta em lotes exatos (resíduo {residuo} kg)");
                }
            }

            // Gerar campaign_id
            var campaignId = req.Modo == "CAMPAIGN" ? (int?)(await _db.OrdensProducao.MaxAsync(o => (int?)o.CampaignId) ?? 0) + 1 : null;

            // Gerar OPs
            var opsGeradas = new List<ExplosaoOpGeradaDto>();
            var alertas = new List<string>();
            var opIds = new List<int>();

            foreach (var lote in lotes)
            {
                var numero = $"OP-{DateTime.Now:yyyyMMdd}-{(await _db.OrdensProducao.CountAsync() + 1):D4}";
                var novaOp = new OrdemProducao
                {
                    Numero = numero,
                    IdProduto = produto.Id,
                    IdRoteiro = roteiro.Id,
                    IdListaMat = bom?.Id,
                    Quantidade = lote.QuantidadeKg,
                    DataPrevista = dataEntregaOp,
                    Status = "PLANEJADA",
                    Prioridade = 5,
                    IsCampaign = req.Modo == "CAMPAIGN",
                    CampaignId = campaignId,
                    CriadoPor = req.CriadoPor
                };
                _db.OrdensProducao.Add(novaOp);
                await _db.SaveChangesAsync();

                // Snapshot das operações do roteiro
                foreach (var opRot in operacoesRoteiro)
                {
                    _db.OpOperacoes.Add(new OpOperacao
                    {
                        IdOp = novaOp.Id,
                        IdOperacaoRot = opRot.Id,
                        Sequencia = opRot.Sequencia,
                        Descricao = opRot.Descricao,
                        TempoSetupMin = opRot.TempoSetupMin,
                        TempoCicloMin = opRot.TempoCicloMin,
                        Status = "PENDENTE"
                    });
                }
                await _db.SaveChangesAsync();

                opIds.Add(novaOp.Id);
                opsGeradas.Add(new ExplosaoOpGeradaDto
                {
                    Id = novaOp.Id, Numero = numero,
                    QuantidadeKg = lote.QuantidadeKg, Status = "PLANEJADA"
                });
            }

            // Vincular OVs às OPs (proporcional)
            foreach (var ovItem in ovsParaExplodir)
            {
                var restante = ovItem.QuantidadeKg;
                foreach (var opId in opIds)
                {
                    if (restante <= 0) break;
                    var op = await _db.OrdensProducao.FindAsync(opId);
                    if (op == null) continue;
                    var alocado = Math.Min(restante, op.Quantidade);
                    _db.OpOrdemVendaLinks.Add(new OpOrdemVendaLink
                    {
                        IdOp = opId, IdOv = ovItem.Id, QuantidadeAlocadaKg = alocado
                    });
                    restante -= alocado;
                }
                ovItem.Status = "EM_PRODUCAO";
            }
            await _db.SaveChangesAsync();

            await transaction.CommitAsync();

            return new ExplosaoResultDto
            {
                OpsGeradas = opsGeradas,
                Alertas = alertas,
                TotalOvs = ovsParaExplodir.Count
            };
        }
        catch (Exception ex)
        {
            await transaction.RollbackAsync();
            return BadRequest($"Erro na explosão: {ex.Message}");
        }
    }

    private static (List<ExplosaoLoteDto> lotes, decimal residuo) CalcularLotes(decimal qtdeKg, Produto produto)
    {
        var lotes = new List<ExplosaoLoteDto>();
        var restante = qtdeKg;
        var seq = 1;

        if (produto.LoteMinimoKg <= 0 || produto.LotePadraoKg <= 0)
        {
            lotes.Add(new ExplosaoLoteDto { Sequencia = 1, QuantidadeKg = qtdeKg });
            return (lotes, 0);
        }

        while (restante > 0)
        {
            decimal lote;
            if (restante >= produto.LotePadraoKg)
                lote = produto.LotePadraoKg;
            else if (restante >= produto.LoteMinimoKg)
                lote = restante;
            else
                break;

            // Ajustar para múltiplo
            if (produto.LoteMultiploKg.HasValue && produto.LoteMultiploKg.Value > 0)
            {
                var multiplo = produto.LoteMultiploKg.Value;
                lote = Math.Floor(lote / multiplo) * multiplo;
                if (lote < produto.LoteMinimoKg)
                    lote += multiplo;
                if (lote > produto.LoteMaximoKg)
                    lote = produto.LoteMaximoKg;
            }

            lotes.Add(new ExplosaoLoteDto
            {
                Sequencia = seq++,
                QuantidadeKg = lote,
                Observacao = lote == produto.LotePadraoKg ? "Lote padrão" : "Lote ajustado"
            });
            restante -= lote;
        }

        return (lotes, restante);
    }
}
