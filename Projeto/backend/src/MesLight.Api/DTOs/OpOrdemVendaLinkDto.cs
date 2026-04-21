namespace MesLight.Api.DTOs;

public class OpOrdemVendaLinkDto
{
    public int Id { get; set; }
    public int IdOp { get; set; }
    public string? OpNumero { get; set; }
    public int IdOv { get; set; }
    public string? OvNumero { get; set; }
    public decimal QuantidadeAlocadaKg { get; set; }
}

public class OpOrdemVendaLinkCreateDto
{
    public int IdOp { get; set; }
    public int IdOv { get; set; }
    public decimal QuantidadeAlocadaKg { get; set; }
}

public class OpOrdemVendaLinkUpdateDto
{
    public int IdOp { get; set; }
    public int IdOv { get; set; }
    public decimal QuantidadeAlocadaKg { get; set; }
}
