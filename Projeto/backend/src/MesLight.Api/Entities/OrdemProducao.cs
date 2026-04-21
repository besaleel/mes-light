using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("ordem_producao")]
public class OrdemProducao
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("numero")]
    [MaxLength(30)]
    public string Numero { get; set; } = string.Empty;

    [Column("id_ordem_venda")]
    public int? IdOrdemVenda { get; set; }

    [Column("id_produto")]
    public int IdProduto { get; set; }

    [Column("id_roteiro")]
    public int IdRoteiro { get; set; }

    [Column("id_lista_mat")]
    public int? IdListaMat { get; set; }

    [Column("quantidade")]
    public decimal Quantidade { get; set; }

    [Column("data_prevista")]
    public DateOnly DataPrevista { get; set; }

    [Column("data_inicio")]
    public DateTime? DataInicio { get; set; }

    [Column("data_fim")]
    public DateTime? DataFim { get; set; }

    [Column("status")]
    [MaxLength(20)]
    public string Status { get; set; } = "PLANEJADA";

    [Column("prioridade")]
    public short? Prioridade { get; set; } = 5;

    [Column("is_campaign")]
    public bool IsCampaign { get; set; }

    [Column("campaign_id")]
    public int? CampaignId { get; set; }

    [Column("observacoes")]
    public string? Observacoes { get; set; }

    [Column("criado_por")]
    public int? CriadoPor { get; set; }

    [Column("criado_em")]
    public DateTime CriadoEm { get; set; } = DateTime.Now;

    // Navigation
    [ForeignKey(nameof(IdOrdemVenda))]
    public virtual OrdemVenda? OrdemVenda { get; set; }

    [ForeignKey(nameof(IdProduto))]
    public virtual Produto? Produto { get; set; }

    [ForeignKey(nameof(IdRoteiro))]
    public virtual RoteiroProducao? Roteiro { get; set; }

    [ForeignKey(nameof(IdListaMat))]
    public virtual ListaMateriais? ListaMateriais { get; set; }

    [ForeignKey(nameof(CriadoPor))]
    public virtual Usuario? UsuarioCriador { get; set; }

    public virtual ICollection<OpOrdemVendaLink> Links { get; set; } = new List<OpOrdemVendaLink>();
    public virtual ICollection<OpOperacao> Operacoes { get; set; } = new List<OpOperacao>();
}
