namespace MesLight.Api.DTOs;

public class RoteiroProducaoDto
{
    public int Id { get; set; }
    public int IdProduto { get; set; }
    public string? ProdutoDescricao { get; set; }
    public short Versao { get; set; }
    public string? Descricao { get; set; }
    public bool Vigente { get; set; }
    public DateOnly? DataVigencia { get; set; }
    public string? Observacoes { get; set; }
}

public class RoteiroProducaoCreateDto
{
    public int IdProduto { get; set; }
    public short Versao { get; set; } = 1;
    public string? Descricao { get; set; }
    public bool Vigente { get; set; }
    public DateOnly? DataVigencia { get; set; }
    public string? Observacoes { get; set; }
}

public class RoteiroProducaoUpdateDto
{
    public int IdProduto { get; set; }
    public short Versao { get; set; }
    public string? Descricao { get; set; }
    public bool Vigente { get; set; }
    public DateOnly? DataVigencia { get; set; }
    public string? Observacoes { get; set; }
}

public class OperacaoRoteiroDto
{
    public int Id { get; set; }
    public int IdRoteiro { get; set; }
    public short Sequencia { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public short? IdTipoEquip { get; set; }
    public string? TipoEquipDescricao { get; set; }
    public decimal? TempoSetupMin { get; set; }
    public decimal TempoCicloMin { get; set; }
    public bool? RequerOperador { get; set; }
    public string? Instrucoes { get; set; }
    public bool Ativo { get; set; }
}

public class OperacaoRoteiroCreateDto
{
    public int IdRoteiro { get; set; }
    public short Sequencia { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public short? IdTipoEquip { get; set; }
    public decimal? TempoSetupMin { get; set; }
    public decimal TempoCicloMin { get; set; }
    public bool? RequerOperador { get; set; } = true;
    public string? Instrucoes { get; set; }
    public bool Ativo { get; set; } = true;
}

public class OperacaoRoteiroUpdateDto
{
    public int IdRoteiro { get; set; }
    public short Sequencia { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public short? IdTipoEquip { get; set; }
    public decimal? TempoSetupMin { get; set; }
    public decimal TempoCicloMin { get; set; }
    public bool? RequerOperador { get; set; }
    public string? Instrucoes { get; set; }
    public bool Ativo { get; set; }
}
