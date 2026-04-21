using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("roteiro_producao")]
public class RoteiroProducao
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_produto")]
    public int IdProduto { get; set; }

    [Column("versao")]
    public short Versao { get; set; } = 1;

    [Column("descricao")]
    [MaxLength(150)]
    public string? Descricao { get; set; }

    [Column("vigente")]
    public bool Vigente { get; set; }

    [Column("data_vigencia")]
    public DateOnly? DataVigencia { get; set; }

    [Column("observacoes")]
    public string? Observacoes { get; set; }

    [Column("criado_por")]
    public int? CriadoPor { get; set; }

    [Column("criado_em")]
    public DateTime CriadoEm { get; set; } = DateTime.Now;

    // Navigation
    [ForeignKey(nameof(IdProduto))]
    public virtual Produto? Produto { get; set; }

    [ForeignKey(nameof(CriadoPor))]
    public virtual Usuario? UsuarioCriador { get; set; }

    public virtual ICollection<OperacaoRoteiro> Operacoes { get; set; } = new List<OperacaoRoteiro>();
}
