using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("calendario_producao")]
public class CalendarioProducao
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("data")]
    public DateOnly Data { get; set; }

    [Column("tipo")]
    [MaxLength(20)]
    public string Tipo { get; set; } = string.Empty;

    [Column("descricao")]
    [MaxLength(150)]
    public string Descricao { get; set; } = string.Empty;

    [Column("id_equipamento")]
    public int? IdEquipamento { get; set; }

    [Column("hora_inicio")]
    public TimeOnly? HoraInicio { get; set; }

    [Column("hora_fim")]
    public TimeOnly? HoraFim { get; set; }

    [Column("criado_por")]
    public int? CriadoPor { get; set; }

    [Column("criado_em")]
    public DateTime CriadoEm { get; set; } = DateTime.Now;

    // Navigation
    [ForeignKey(nameof(IdEquipamento))]
    public virtual Equipamento? Equipamento { get; set; }

    [ForeignKey(nameof(CriadoPor))]
    public virtual Usuario? UsuarioCriador { get; set; }
}
