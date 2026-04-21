using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class GanttController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public GanttController(MesLightDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<GanttOpDto>>> Get([FromQuery] string? status, [FromQuery] int? dias)
    {
        var query = _db.OrdensProducao
            .Include(o => o.Produto)
            .Include(o => o.Operacoes).ThenInclude(op => op.Equipamento)
            .AsQueryable();

        if (!string.IsNullOrEmpty(status))
            query = query.Where(o => o.Status == status);
        else
            query = query.Where(o => o.Status != "CANCELADA");

        if (dias.HasValue)
        {
            var desde = DateOnly.FromDateTime(DateTime.Now.AddDays(-dias.Value));
            query = query.Where(o => o.DataPrevista >= desde);
        }

        var ops = await query.OrderBy(o => o.Prioridade).ThenBy(o => o.DataPrevista).ToListAsync();

        // Pre-fetch apontamentos para calcular qtde produzida por op_operacao
        var opIds = ops.Select(o => o.Id).ToList();
        var opOperacaoIds = ops.SelectMany(o => o.Operacoes).Select(op => op.Id).ToList();
        var apontamentos = await _db.Apontamentos
            .Where(a => opOperacaoIds.Contains(a.IdOpOperacao))
            .GroupBy(a => a.IdOpOperacao)
            .Select(g => new { IdOpOperacao = g.Key, TotalProd = g.Sum(a => a.QtdeProduzida) })
            .ToListAsync();
        var aptDict = apontamentos.ToDictionary(a => a.IdOpOperacao, a => a.TotalProd);

        return ops.Select(o => new GanttOpDto
        {
            Id = o.Id,
            Numero = o.Numero,
            ProdutoDescricao = o.Produto?.Descricao ?? "",
            Status = o.Status,
            Quantidade = o.Quantidade,
            QtdeProduzida = o.Operacoes.Sum(op => aptDict.GetValueOrDefault(op.Id, 0)),
            DataPrevista = o.DataPrevista,
            DataInicio = o.DataInicio,
            DataFim = o.DataFim,
            Prioridade = o.Prioridade,
            Operacoes = o.Operacoes.OrderBy(op => op.Sequencia).Select(op => new GanttOperacaoDto
            {
                Id = op.Id,
                Sequencia = op.Sequencia,
                Descricao = op.Descricao,
                EquipamentoDescricao = op.Equipamento?.Descricao,
                Status = op.Status,
                TempoSetupMin = op.TempoSetupMin,
                TempoCicloMin = op.TempoCicloMin,
                DataInicio = op.DataInicio,
                DataFim = op.DataFim,
                QtdeApontada = aptDict.GetValueOrDefault(op.Id, 0)
            }).ToList()
        }).ToList();
    }
}
