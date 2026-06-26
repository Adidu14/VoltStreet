import { Link } from "@tanstack/react-router";
import { Instagram, Youtube, Mail, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] bg-[#080808]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-4 md:px-8">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-4 text-sm text-zinc-500">
            High-performance e-scooters from China. Selezione, import e assistenza in un unico posto.
          </p>
        </div>
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#39ff14]">Shop</h4>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li><Link to="/catalogo" className="hover:text-white">Catalogo</Link></li>
            <li><Link to="/import" className="hover:text-white">Come funziona l'import</Link></li>
            <li><Link to="/assistenza" className="hover:text-white">Garanzia & assistenza</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#39ff14]">Brand</h4>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li><Link to="/chi-siamo" className="hover:text-white">Chi siamo</Link></li>
            <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link to="/contatti" className="hover:text-white">Contatti</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#39ff14]">Contatti</h4>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#39ff14]" /> ride@voltstreet.it</li>
            <li className="flex items-center gap-2"><MessageCircle className="h-4 w-4 text-[#39ff14]" /> +39 351 000 0000</li>
          </ul>
          <div className="mt-5 flex gap-3">
            <a href="#" className="rounded-sm border border-[#1f1f1f] p-2 text-zinc-400 hover:border-[#39ff14] hover:text-[#39ff14]"><Instagram className="h-4 w-4" /></a>
            <a href="#" className="rounded-sm border border-[#1f1f1f] p-2 text-zinc-400 hover:border-[#39ff14] hover:text-[#39ff14]"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-[#1a1a1a] px-4 py-5 text-center text-xs text-zinc-600 md:px-8">
        © {new Date().getFullYear()} VoltStreet — P.IVA 00000000000 — Tutti i prezzi includono dazi e IVA. I monopattini importati sono mezzi privati: l'utilizzo su strada pubblica deve rispettare la normativa locale.
      </div>
    </footer>
  );
}
