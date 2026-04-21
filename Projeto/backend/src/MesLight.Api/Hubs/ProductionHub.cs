using Microsoft.AspNetCore.SignalR;

namespace MesLight.Api.Hubs;

public class ProductionHub : Hub
{
    public async Task JoinEquipmentGroup(string equipmentCode)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, equipmentCode);
    }

    public async Task LeaveEquipmentGroup(string equipmentCode)
    {
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, equipmentCode);
    }

    public async Task NotifyProductionCompleted(string equipmentCode, string opNumber)
    {
        await Clients.Group(equipmentCode).SendAsync("ProductionCompleted", new { equipmentCode, opNumber });
    }

    public async Task NotifySequenceChanged(string equipmentCode)
    {
        await Clients.Group(equipmentCode).SendAsync("SequenceChanged", equipmentCode);
    }
}
