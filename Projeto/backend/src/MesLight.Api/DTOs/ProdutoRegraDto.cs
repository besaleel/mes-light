namespace MesLight.Api.DTOs;

public class ProdutoRegraDto
{
    public int Id { get; set; }
    public int IdProduto { get; set; }
    public string? ProdutoDescricao { get; set; }
    public string TipoRegra { get; set; } = string.Empty;
    public string Parametro { get; set; } = string.Empty;
    public decimal? ValorMin { get; set; }
    public decimal? ValorMax { get; set; }
    public decimal? ValorNominal { get; set; }
    public string? Unidade { get; set; }
    public string AplicarEm { get; set; } = "EXPLOSAO";
    public string AcaoViolacao { get; set; } = "ALERTAR";
    public string? Mensagem { get; set; }
    public bool Ativo { get; set; }
}

public class ProdutoRegraCreateDto
{
    public int IdProduto { get; set; }
    public string TipoRegra { get; set; } = string.Empty;
    public string Parametro { get; set; } = string.Empty;
    public decimal? ValorMin { get; set; }
    public decimal? ValorMax { get; set; }
    public decimal? ValorNominal { get; set; }
    public string? Unidade { get; set; }
    public string AplicarEm { get; set; } = "EXPLOSAO";
    public string AcaoViolacao { get; set; } = "ALERTAR";
    public string? Mensagem { get; set; }
    public bool Ativo { get; set; } = true;
}

public class ProdutoRegraUpdateDto
{
    public int IdProduto { get; set; }
    public string TipoRegra { get; set; } = string.Empty;
    public string Parametro { get; set; } = string.Empty;
    public decimal? ValorMin { get; set; }
    public decimal? ValorMax { get; set; }
    public decimal? ValorNominal { get; set; }
    public string? Unidade { get; set; }
    public string AplicarEm { get; set; } = "EXPLOSAO";
    public string AcaoViolacao { get; set; } = "ALERTAR";
    public string? Mensagem { get; set; }
    public bool Ativo { get; set; }
}
