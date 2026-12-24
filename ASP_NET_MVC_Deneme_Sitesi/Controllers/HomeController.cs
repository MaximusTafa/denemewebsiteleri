using Microsoft.AspNetCore.Mvc;
using DenemeSite.Models;
namespace DenemeSite.Controllers;
public class HomeController : Controller
{
    public IActionResult Index(string? q)
    {
        var liste = new List<Ogrenci> { new(101, "Deniz Kaya", "Bilgisayar Programcılığı"), new(102, "Ece Yılmaz", "Web Tasarımı"), new(103, "Arda Demir", "Bilgisayar Programcılığı") };
        if (!string.IsNullOrWhiteSpace(q)) liste = liste.Where(x => x.Ad.Contains(q, StringComparison.CurrentCultureIgnoreCase) || x.Bolum.Contains(q, StringComparison.CurrentCultureIgnoreCase) || x.No.ToString().Contains(q)).ToList();
        ViewBag.Sorgu = q;
        ViewBag.Zaman = DateTime.UtcNow.ToString("dd.MM.yyyy HH:mm:ss") + " UTC";
        return View(liste);
    }
}
