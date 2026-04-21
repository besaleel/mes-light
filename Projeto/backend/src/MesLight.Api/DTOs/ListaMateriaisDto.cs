namespace MesLight.Api.DTOs;

public class ListaMateriaisDto
{
    public int Id { get; set; }
    public int IdProduto { get; set; }
    public string? ProdutoDescricao { get; set; }
    public short Versao { get; set; }
    public bool Vigente { get; set; }
    public decimal QuantidadeBase { get; set; }
    public string? Observacoes { get; set; }
}

public class ListaMateriaisCreateDto
{
    public int IdProduto { get; set; }
    public short Versao { get; set; } = 1;
    public bool Vigente { get; set; }
    public decimal QuantidadeBase { get; set; } = 1;
    public string? Observacoes { get; set; }
}

public class ListaMateriaisUpdateDto
{
    public int IdProduto { get; set; }
    public short Versao { get; set; }
    public bool Vigente { get; set; }
    public decimal QuantidadeBase { get; set; }
    public string? Observacoes { get; set; }
}

public class ListaMateriaisItemDto
{
    public int Id { get; set; }
    public int IdLista { get; set; }
    public int IdInsumo { get; set; }
    public string? InsumoDescricao { get; set; }
    public decimal Quantidade { get; set; }
    public decimal? PercentualPerda { get; set; }
    public int? IdOperacao { get; set; }
    public string? OperacaoDescricao { get; set; }
    public string? Observacoes { get; set; }
}

public class ListaMateriaisItemCreateDto
{
    public int IdLista { get; set; }
    public int IdInsumo { get; set; }
    public decimal Quantidade { get; set; }
    public decimal? PercentualPerda { get; set; }
    public int? IdOperacao { get; set; }
    public string? Observacoes { get; set; }
}

public class ListaMateriaisItemUpdateDto
{
    public int IdLista { get; set; }
    public int IdInsumo { get; set; }
    public decimal Quantidade { get; set; }
    public decimal? PercentualPerda { get; set; }
    public int? IdOperacao { get; set; }
    public string? Observacoes { get; set; }
}

public class ParametroQualidadeDto
{
    public int Id { get; set; }
    public int IdOperacao { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public string TipoValor { get; set; } = string.Empty;
    public decimal? ValorMinimo { get; set; }
    public decimal? ValorMaximo { get; set; }
    public decimal? ValorNominal { get; set; }
    public string? Unidade { get; set; }
    public string? OpcoesLista { get; set; }
    public bool Obrigatorio { get; set; }
    public bool Ativo { get; set; }
}

public class ParametroQualidadeCreateDto
{
    public int IdOperacao { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public string TipoValor { get; set; } = string.Empty;
    public decimal? ValorMinimo { get; set; }
    public decimal? ValorMaximo { get; set; }
    public decimal? ValorNominal { get; set; }
    public string? Unidade { get; set; }
    public string? OpcoesLista { get; set; }
    public bool Obrigatorio { get; set; } = true;
    public bool Ativo { get; set; } = true;
}

public class ParametroQualidadeUpdateDto
{
    public int IdOperacao { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public string TipoValor { get; set; } = string.Empty;
    public decimal? ValorMinimo { get; set; }
    public decimal? ValorMaximo { get; set; }
    public decimal? ValorNominal { get; set; }
    public string? Unidade { get; set; }
    public string? OpcoesLista { get; set; }
    public bool Obrigatorio { get; set; }
    public bool Ativo { get; set; }
}
