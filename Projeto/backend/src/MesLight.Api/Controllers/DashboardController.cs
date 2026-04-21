using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;

namespace MesLight.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public DashboardController(MesLightDbContext db) => _db = db;

    [HttpGet("oee")]
    public async Task<ActionResult<DashboardOeeDto>> GetOee([FromQuery] DateOnly? data)
    {
        var dia = data ?? DateOnly.FromDateTime(DateTime.Now);
        var diaInicio = dia.ToDateTime(TimeOnly.MinValue);
        var diaFim = dia.ToDateTime(TimeOnly.MaxValue);

        // Apontamentos do dia
        var apts = await _db.Apontamentos
            .Include(a => a.Equipamento)
            .Include(a => a.Turno)
            .Where(a => a.DataApontamento == dia)
            .ToListAsync();

        var totalProd = apts.Sum(a => a.QtdeProduzida);
        var totalRefugo = apts.Sum(a => a.QtdeRefugo);
        var totalRetrabalho = apts.Sum(a => a.QtdeRetrabalho);
        var totalBom = totalProd - totalRefugo;

        // Paradas do dia
        var paradas = await _db.ParadasProducao
            .Include(p => p.MotivoParada)
            .Include(p => p.Equipamento)
            .Where(p => p.HoraInicio >= diaInicio && p.HoraInicio <= diaFim)
            .ToListAsync();

        var totalParadaMin = paradas.Sum(p => p.DuracaoMin ?? 0);

        // OEE: D x P x Q
        // Disponibilidade = (Tempo disponível - Paradas) / Tempo disponível
        // Assumindo 24h para cálculo do POC (1440 min)
        decimal tempoDisponivel = 1440;
        var disponibilidade = tempoDisponivel > 0
            ? Math.Max(0, (tempoDisponivel - totalParadaMin) / tempoDisponivel * 100)
            : 0;

        // Desempenho = Produção real / Produção esperada (baseada em tempo de ciclo)
        // Para o POC, se não houver meta, assume 100%
        var opOperacoes = await _db.OpOperacoes
            .Where(o => o.DataInicio >= diaInicio && o.DataInicio <= diaFim)
            .ToListAsync();
        var metaCalc = opOperacoes.Where(o => o.TempoCicloMin > 0)
            .Sum(o => (tempoDisponivel - totalParadaMin) / o.TempoCicloMin.GetValueOrDefault(1));
        var desempenho = metaCalc > 0 ? Math.Min(100, totalProd / metaCalc * 100) : (totalProd > 0 ? 100 : 0);

        // Qualidade = Bons / Total produzido
        var qualidade = totalProd > 0 ? totalBom / totalProd * 100 : 100;

        var oee = disponibilidade / 100 * desempenho / 100 * qualidade / 100 * 100;

        // Produção por equipamento
        var prodPorEquip = apts
            .GroupBy(a => a.Equipamento?.Descricao ?? "Sem equip.")
            .Select(g => new ProducaoEquipDto
            {
                Equipamento = g.Key,
                Produzido = g.Sum(a => a.QtdeProduzida),
                Meta = 0, // POC: sem meta por equip
                Percentual = totalProd > 0 ? g.Sum(a => a.QtdeProduzida) / totalProd * 100 : 0
            }).OrderByDescending(p => p.Produzido).ToList();

        // Top paradas
        var topParadas = paradas
            .GroupBy(p => p.MotivoParada?.Descricao ?? "Desconhecido")
            .Select(g => new ParadaTopDto
            {
                Motivo = g.Key,
                MinutosTotais = g.Sum(p => p.DuracaoMin ?? 0),
                Percentual = totalParadaMin > 0 ? g.Sum(p => p.DuracaoMin ?? 0) / totalParadaMin * 100 : 0
            }).OrderByDescending(p => p.MinutosTotais).Take(5).ToList();

        // Produção por turno
        var prodPorTurno = apts
            .GroupBy(a => a.Turno?.Descricao ?? "Sem turno")
            .Select(g => new ProducaoTurnoDto
            {
                Turno = g.Key,
                Produzido = g.Sum(a => a.QtdeProduzida)
            }).ToList();

        return new DashboardOeeDto
        {
            Disponibilidade = Math.Round(disponibilidade, 1),
            Desempenho = Math.Round(desempenho, 1),
            Qualidade = Math.Round(qualidade, 1),
            Oee = Math.Round(oee, 1),
            ProducaoDia = totalProd,
            MetaDia = metaCalc,
            TaxaRefugo = totalProd > 0 ? Math.Round(totalRefugo / totalProd * 100, 1) : 0,
            TotalParadaMin = totalParadaMin,
            ProducaoPorEquip = prodPorEquip,
            TopParadas = topParadas,
            ProducaoPorTurno = prodPorTurno
        };
    }
}
