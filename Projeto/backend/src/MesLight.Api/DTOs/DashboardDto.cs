namespace MesLight.Api.DTOs;

// ── GANTT ──────────────────────────────────────────────
public class GanttOpDto
{
    public int Id { get; set; }
    public string Numero { get; set; } = string.Empty;
    public string ProdutoDescricao { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public decimal Quantidade { get; set; }
    public decimal QtdeProduzida { get; set; }
    public DateOnly DataPrevista { get; set; }
    public DateTime? DataInicio { get; set; }
    public DateTime? DataFim { get; set; }
    public short? Prioridade { get; set; }
    public List<GanttOperacaoDto> Operacoes { get; set; } = new();
}

public class GanttOperacaoDto
{
    public int Id { get; set; }
    public short Sequencia { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public string? EquipamentoDescricao { get; set; }
    public string Status { get; set; } = string.Empty;
    public decimal? TempoSetupMin { get; set; }
    public decimal? TempoCicloMin { get; set; }
    public DateTime? DataInicio { get; set; }
    public DateTime? DataFim { get; set; }
    public decimal QtdeApontada { get; set; }
}

// ── DASHBOARD OEE ──────────────────────────────────────
public class DashboardOeeDto
{
    public decimal Disponibilidade { get; set; }
    public decimal Desempenho { get; set; }
    public decimal Qualidade { get; set; }
    public decimal Oee { get; set; }
    public decimal ProducaoDia { get; set; }
    public decimal MetaDia { get; set; }
    public decimal TaxaRefugo { get; set; }
    public decimal TotalParadaMin { get; set; }
    public List<ProducaoEquipDto> ProducaoPorEquip { get; set; } = new();
    public List<ParadaTopDto> TopParadas { get; set; } = new();
    public List<ProducaoTurnoDto> ProducaoPorTurno { get; set; } = new();
}

public class ProducaoEquipDto
{
    public string Equipamento { get; set; } = string.Empty;
    public decimal Produzido { get; set; }
    public decimal Meta { get; set; }
    public decimal Percentual { get; set; }
}

public class ParadaTopDto
{
    public string Motivo { get; set; } = string.Empty;
    public decimal MinutosTotais { get; set; }
    public decimal Percentual { get; set; }
}

public class ProducaoTurnoDto
{
    public string Turno { get; set; } = string.Empty;
    public decimal Produzido { get; set; }
}

// ── SEQUENCIADOR ───────────────────────────────────────
public class SequenciadorEquipDto
{
    public int IdEquipamento { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public string StatusAtual { get; set; } = string.Empty; // livre, em_producao
    public List<SequenciadorOpDto> Fila { get; set; } = new();
    public decimal SetupTotalMin { get; set; }
}

public class SequenciadorOpDto
{
    public int IdOp { get; set; }
    public string Numero { get; set; } = string.Empty;
    public string ProdutoDescricao { get; set; } = string.Empty;
    public string FamiliaLiga { get; set; } = string.Empty;
    public int IdFamiliaLiga { get; set; }
    public decimal Quantidade { get; set; }
    public string Status { get; set; } = string.Empty;
    public decimal SetupTransicaoMin { get; set; }
    public bool TransicaoProibida { get; set; }
}
