namespace MesLight.Api.DTOs;

public class EquipAtributoDto
{
    public int Id { get; set; }
    public int IdEquipamento { get; set; }
    public string? EquipamentoDescricao { get; set; }
    public string Atributo { get; set; } = string.Empty;
    public string Valor { get; set; } = string.Empty;
}

public class EquipAtributoCreateDto
{
    public int IdEquipamento { get; set; }
    public string Atributo { get; set; } = string.Empty;
    public string Valor { get; set; } = string.Empty;
}

public class EquipAtributoUpdateDto
{
    public int IdEquipamento { get; set; }
    public string Atributo { get; set; } = string.Empty;
    public string Valor { get; set; } = string.Empty;
}
