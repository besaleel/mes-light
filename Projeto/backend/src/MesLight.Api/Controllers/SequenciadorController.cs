using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SequenciadorController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public SequenciadorController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<SequenciadorEquipDto>>> Get()
    {
        // Buscar equipamentos que possuem operações alocadas
        var equipamentos = await _db.Equipamentos.Where(e => e.Ativo).OrderBy(e => e.Descricao).ToListAsync();

        // Buscar OPs ativas com operações, produto e família
        var opsAtivas = await _db.OpOperacoes
            .Include(o => o.OrdemProducao).ThenInclude(op => op!.Produto).ThenInclude(p => p!.FamiliaLiga)
            .Include(o => o.Equipamento)
            .Where(o => o.Status != "CONCLUIDA" && o.Status != "CANCELADA")
            .Where(o => o.IdEquipamento != null)
            .OrderBy(o => o.OrdemProducao!.Prioridade)
            .ThenBy(o => o.OrdemProducao!.DataPrevista)
            .ToListAsync();

        // Compatibilidade de famílias
        var compatibilidades = await _db.FamiliasLigaCompatibilidade.ToListAsync();

        var resultado = new List<SequenciadorEquipDto>();

        foreach (var equip in equipamentos)
        {
            var opsDoEquip = opsAtivas.Where(o => o.IdEquipamento == equip.Id).ToList();
            if (opsDoEquip.Count == 0) continue;

            var fila = new List<SequenciadorOpDto>();
            decimal setupTotal = 0;
            int? famAnterior = null;

            foreach (var op in opsDoEquip)
            {
                var produto = op.OrdemProducao?.Produto;
                var familia = produto?.FamiliaLiga;
                var idFam = produto?.IdFamiliaLiga ?? 0;

                decimal setupTransicao = 0;
                bool proibida = false;

                if (famAnterior.HasValue && famAnterior.Value != idFam)
                {
                    var compat = compatibilidades.FirstOrDefault(c =>
                        c.IdFamiliaDe == famAnterior.Value && c.IdFamiliaPara == idFam);
                    if (compat != null)
                    {
                        setupTransicao = compat.SetupMin;
                        proibida = !compat.Permitido;
                    }
                    else
                    {
                        // Se não há registro, assume setup da família de origem
                        setupTransicao = familia?.SetupTrocaMin ?? 0;
                    }
                }

                setupTotal += setupTransicao;

                fila.Add(new SequenciadorOpDto
                {
                    IdOp = op.OrdemProducao?.Id ?? 0,
                    Numero = op.OrdemProducao?.Numero ?? "",
                    ProdutoDescricao = produto?.Descricao ?? "",
                    FamiliaLiga = familia?.Descricao ?? "",
                    IdFamiliaLiga = idFam,
                    Quantidade = op.OrdemProducao?.Quantidade ?? 0,
                    Status = op.Status,
                    SetupTransicaoMin = setupTransicao,
                    TransicaoProibida = proibida
                });

                famAnterior = idFam;
            }

            var statusAtual = opsDoEquip.Any(o => o.Status == "EM_ANDAMENTO") ? "em_producao" : "livre";

            resultado.Add(new SequenciadorEquipDto
            {
                IdEquipamento = equip.Id,
                Descricao = equip.Descricao,
                StatusAtual = statusAtual,
                Fila = fila,
                SetupTotalMin = setupTotal
            });
        }

        return resultado;
    }
}
