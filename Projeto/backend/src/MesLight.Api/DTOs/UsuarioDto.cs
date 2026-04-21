namespace MesLight.Api.DTOs;

public class UsuarioDto
{
    public int Id { get; set; }
    public string LoginRede { get; set; } = string.Empty;
    public string NomeCompleto { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string Perfil { get; set; } = string.Empty;
    public bool Ativo { get; set; }
    public DateTime? UltimoAcesso { get; set; }
    public DateTime CriadoEm { get; set; }
}

public class UsuarioCreateDto
{
    public string LoginRede { get; set; } = string.Empty;
    public string NomeCompleto { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string Perfil { get; set; } = "OPERADOR";
    public bool Ativo { get; set; } = true;
}

public class UsuarioUpdateDto
{
    public string LoginRede { get; set; } = string.Empty;
    public string NomeCompleto { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string Perfil { get; set; } = string.Empty;
    public bool Ativo { get; set; }
}
