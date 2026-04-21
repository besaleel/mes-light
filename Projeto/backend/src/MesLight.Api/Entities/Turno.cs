using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("turno")]
public class Turno
{
    [Key]
    [Column("id")]
    public short Id { get; set; }

    [Column("codigo")]
    [MaxLength(20)]
    public string Codigo { get; set; } = string.Empty;

    [Column("descricao")]
    [MaxLength(80)]
    public string Descricao { get; set; } = string.Empty;

    [Column("hora_inicio")]
    public TimeOnly HoraInicio { get; set; }

    [Column("hora_fim")]
    public TimeOnly HoraFim { get; set; }

    [Column("horas_disponiveis")]
    public decimal HorasDisponiveis { get; set; }

    [Column("ativo")]
    public bool Ativo { get; set; } = true;

    // Navigation
    public virtual ICollection<Operador> Operadores { get; set; } = new List<Operador>();
}
