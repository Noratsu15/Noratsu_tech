import { Logo } from "./Sidebar";
import { FaInstagram, FaWhatsapp, FaHeart } from "react-icons/fa";
import { CONTACT } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 px-6 border-t border-ocean-700/30">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Logo size={32} />
          <div>
            <div className="font-display font-bold text-ocean-50">Noratsu Tech</div>
            <div className="text-xs text-ocean-100/60">Desarrollo e Innovación</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" 
            className="text-ocean-100/60 hover:text-ocean-300 transition-colors">
            <FaInstagram size={18} />
          </a>
          <a href={`https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, "")}`} 
            target="_blank" rel="noopener noreferrer"
            className="text-ocean-100/60 hover:text-ocean-300 transition-colors">
            <FaWhatsapp size={18} />
          </a>
        </div>

        <div className="text-xs text-ocean-100/50 flex items-center gap-1">
          © {year} Noratsu Tech · Hecho con <FaHeart className="text-ocean-300" /> por Aarón Moreno
        </div>
      </div>
    </footer>
  );
}