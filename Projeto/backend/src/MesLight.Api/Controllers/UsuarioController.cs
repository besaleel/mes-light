using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MesLight.Api.Data;
using MesLight.Api.DTOs;
using MesLight.Api.Entities;

namespace MesLight.Api.Controllers;

/// <summary>Cadastro de Usuários (T10)</summary>
[ApiController]
[Route("api/[controller]")]
public class UsuarioController : ControllerBase
{
    private readonly MesLightDbContext _db;
    public UsuarioController(MesLightDbContext db) => _db = db;

    /// <summary>Retorna o usuário logado na rede Windows</summary>
    [HttpGet("me")]
    public async Task<ActionResult<UsuarioDto>> GetCurrentUser()
    {
        var login = Environment.UserName;
        var user = await _db.Usuarios.FirstOrDefaultAsync(u => u.LoginRede == login);
        if (user == null) return NotFound(new { message = $"Usuário '{login}' não encontrado." });
        user.UltimoAcesso = DateTime.Now;
        await _db.SaveChangesAsync();
        return MapToDto(user);
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<UsuarioDto>>> GetAll([FromQuery] bool? ativo)
    {
        var query = _db.Usuarios.AsQueryable();
        if (ativo.HasValue) query = query.Where(u => u.Ativo == ativo.Value);

        return await query.OrderBy(u => u.NomeCompleto)
            .Select(u => new UsuarioDto
            {
                Id = u.Id, LoginRede = u.LoginRede, NomeCompleto = u.NomeCompleto,
                Email = u.Email, Perfil = u.Perfil, Ativo = u.Ativo,
                UltimoAcesso = u.UltimoAcesso, CriadoEm = u.CriadoEm
            }).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<UsuarioDto>> GetById(int id)
    {
        var e = await _db.Usuarios.FindAsync(id);
        if (e == null) return NotFound();
        return MapToDto(e);
    }

    [HttpPost]
    public async Task<ActionResult<UsuarioDto>> Create(UsuarioCreateDto dto)
    {
        var e = new Usuario
        {
            LoginRede = dto.LoginRede, NomeCompleto = dto.NomeCompleto,
            Email = dto.Email, Perfil = dto.Perfil, Ativo = dto.Ativo
        };
        _db.Usuarios.Add(e);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = e.Id }, MapToDto(e));
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, UsuarioUpdateDto dto)
    {
        var e = await _db.Usuarios.FindAsync(id);
        if (e == null) return NotFound();
        e.LoginRede = dto.LoginRede;
        e.NomeCompleto = dto.NomeCompleto;
        e.Email = dto.Email;
        e.Perfil = dto.Perfil;
        e.Ativo = dto.Ativo;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var e = await _db.Usuarios.FindAsync(id);
        if (e == null) return NotFound();
        _db.Usuarios.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static UsuarioDto MapToDto(Usuario e) => new()
    {
        Id = e.Id, LoginRede = e.LoginRede, NomeCompleto = e.NomeCompleto,
        Email = e.Email, Perfil = e.Perfil, Ativo = e.Ativo,
        UltimoAcesso = e.UltimoAcesso, CriadoEm = e.CriadoEm
    };
}
