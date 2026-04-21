using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("produto_regra")]
public class ProdutoRegra
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_produto")]
    public int IdProduto { get; set; }

    [Column("tipo_regra")]
    [MaxLength(40)]
    public string TipoRegra { get; set; } = string.Empty;

    [Column("parametro")]
    [MaxLength(80)]
    public string Parametro { get; set; } = string.Empty;

    [Column("valor_min")]
    public decimal? ValorMin { get; set; }

    [Column("valor_max")]
    public decimal? ValorMax { get; set; }

    [Column("valor_nominal")]
    public decimal? ValorNominal { get; set; }

    [Column("unidade")]
    [MaxLength(20)]
    public string? Unidade { get; set; }

    [Column("aplicar_em")]
    [MaxLength(20)]
    public string AplicarEm { get; set; } = "EXPLOSAO";

    [Column("acao_violacao")]
    [MaxLength(20)]
    public string AcaoViolacao { get; set; } = "ALERTAR";

    [Column("mensagem")]
    [MaxLength(255)]
    public string? Mensagem { get; set; }

    [Column("ativo")]
    public bool Ativo { get; set; } = true;

    // Navigation
    [ForeignKey(nameof(IdProduto))]
    public virtual Produto? Produto { get; set; }
}
