using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("ordem_venda")]
public class OrdemVenda
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("numero")]
    [MaxLength(30)]
    public string Numero { get; set; } = string.Empty;

    [Column("id_produto")]
    public int IdProduto { get; set; }

    [Column("quantidade_kg")]
    public decimal QuantidadeKg { get; set; }

    [Column("cliente_nome")]
    [MaxLength(200)]
    public string ClienteNome { get; set; } = string.Empty;

    [Column("cliente_cnpj")]
    [MaxLength(20)]
    public string? ClienteCnpj { get; set; }

    [Column("cliente_ref")]
    [MaxLength(80)]
    public string? ClienteRef { get; set; }

    [Column("data_emissao")]
    public DateOnly DataEmissao { get; set; }

    [Column("data_entrega")]
    public DateOnly DataEntrega { get; set; }

    [Column("status")]
    [MaxLength(20)]
    public string Status { get; set; } = "ABERTA";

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

    public virtual ICollection<OpOrdemVendaLink> Links { get; set; } = new List<OpOrdemVendaLink>();
}
