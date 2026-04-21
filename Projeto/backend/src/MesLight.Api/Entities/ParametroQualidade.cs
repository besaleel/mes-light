using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("parametro_qualidade")]
public class ParametroQualidade
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_operacao")]
    public int IdOperacao { get; set; }

    [Column("descricao")]
    [MaxLength(150)]
    public string Descricao { get; set; } = string.Empty;

    [Column("tipo_valor")]
    [MaxLength(20)]
    public string TipoValor { get; set; } = string.Empty;

    [Column("valor_minimo")]
    public decimal? ValorMinimo { get; set; }

    [Column("valor_maximo")]
    public decimal? ValorMaximo { get; set; }

    [Column("valor_nominal")]
    public decimal? ValorNominal { get; set; }

    [Column("unidade")]
    [MaxLength(20)]
    public string? Unidade { get; set; }

    [Column("opcoes_lista")]
    public string? OpcoesLista { get; set; }

    [Column("obrigatorio")]
    public bool Obrigatorio { get; set; } = true;

    [Column("ativo")]
    public bool Ativo { get; set; } = true;

    // Navigation
    [ForeignKey(nameof(IdOperacao))]
    public virtual OperacaoRoteiro? Operacao { get; set; }
}
