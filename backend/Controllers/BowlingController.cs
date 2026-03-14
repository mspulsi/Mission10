using backend.Context;
using backend.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[Route("Bowlers")]
public class BowlingController
{
    private readonly BowlingContext _context;
    
    public BowlingController(BowlingContext context)
    {
        _context = context;
    }
    
    [HttpGet(Name = "GetBowlers")]
    public IEnumerable<object> Get()
    {
        var bowlers = _context.Bowlers
            .Include(b => b.Team)
            .Select(b => new
            {
                bowlerId = b.BowlerId,
                bowlerLastName = b.BowlerLastName,
                bowlerFirstName = b.BowlerFirstName,
                bowlerMiddleInit = b.BowlerMiddleInit,
                bowlerAddress = b.BowlerAddress,
                bowlerCity = b.BowlerCity,
                bowlerState = b.BowlerState,
                bowlerZip = b.BowlerZip,
                bowlerPhoneNumber = b.BowlerPhoneNumber,
                bowlerTeam = b.Team.TeamName,
            })
            .Where(b => b.bowlerTeam == "Marlins" || b.bowlerTeam == "Sharks")
            .ToList();
        return bowlers;
    }
}