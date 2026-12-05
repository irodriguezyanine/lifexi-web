"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AdminBack } from "@/components/admin/back";
import { AdminStore } from "@/components/admin/store";
import {
  IconBall,
  IconBook,
  IconCal,
  IconCard,
  IconClose,
  IconCog,
  IconHome,
  IconImage,
  IconMenu,
  IconPeople,
  IconShield,
  IconSite,
  IconStar,
  IconTable,
  IconUser,
} from "@/components/admin/icons";

const GROUPS = [
  {
    label: "Competencia",
    items: [
      { href: "/admin", label: "Inicio", icon: IconHome },
      { href: "/admin/partidos", label: "Partidos", icon: IconBall },
      { href: "/admin/fechas", label: "Fechas", icon: IconCal },
      { href: "/admin/tabla", label: "Tabla", icon: IconTable },
      { href: "/admin/goleadores", label: "Goleadores", icon: IconStar },
      { href: "/admin/fair-play", label: "Fair Play", icon: IconCard },
      { href: "/admin/sanciones", label: "Sanciones", icon: IconCard },
    ],
  },
  {
    label: "Clubes",
    items: [
      { href: "/admin/equipos", label: "Equipos", icon: IconShield },
      { href: "/admin/jugadores", label: "Jugadores", icon: IconPeople },
    ],
  },
  {
    label: "Liga",
    items: [
      { href: "/admin/home", label: "Portada", icon: IconHome },
      { href: "/admin/campeones", label: "Campeones", icon: IconStar },
      { href: "/admin/historia", label: "Historia", icon: IconBook },
      { href: "/admin/media", label: "Medios", icon: IconImage },
      { href: "/admin/ajustes", label: "Ajustes", icon: IconCog },
    ],
  },
];

const MOBILE_MQ = "(max-width: 900px)";

function current(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function pageTitle(pathname: string) {
  for (const group of GROUPS) {
    for (const item of group.items) {
      if (current(pathname, item.href)) return item.label;
    }
  }
  if (pathname.startsWith("/admin/partidos/")) return "Partido";
  return "Admin";
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_MQ);
    const sync = () => {
      setMobile(mq.matches);
      if (!mq.matches) setOpen(false);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open || !mobile) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const first = drawerRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      toggleRef.current?.focus();
    };
  }, [open, mobile]);

  const drawerHidden = mobile && !open;

  return (
    <div className={`adm${open && mobile ? " adm-nav-open" : ""}`}>
      <header className="adm-mobile-bar">
        <button
          ref={toggleRef}
          type="button"
          className="adm-menu-btn"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          title={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
        <div className="adm-mobile-brand">
          <img src="/img/logo-lifexi.png" alt="" width={32} height={32} />
          <div>
            <strong>LIFEXI</strong>
            <span>{pageTitle(pathname)}</span>
          </div>
        </div>
        <form action="/admin/logout?to=public" method="post" className="adm-mobile-site">
          <button className="adm-iconbtn" type="submit" title="Sitio" aria-label="Sitio">
            <IconSite />
          </button>
        </form>
      </header>

      <button
        type="button"
        className="adm-scrim"
        aria-label="Cerrar menú"
        tabIndex={open && mobile ? 0 : -1}
        onClick={() => setOpen(false)}
      />

      <div className="adm-shell">
        <aside
          ref={drawerRef}
          id={menuId}
          className="adm-side"
          aria-hidden={drawerHidden || undefined}
          {...(drawerHidden ? { inert: true } : {})}
        >
          <div className="adm-side-head">
            <form action="/admin/logout?to=public" method="post">
              <button className="adm-brand" type="submit" title="Sitio" aria-label="Sitio">
                <img src="/img/logo-lifexi.png" alt="" width={42} height={42} />
                <span>
                  <strong>LIFEXI</strong>
                  <span>Match Center</span>
                </span>
              </button>
            </form>
            <button
              type="button"
              className="adm-drawer-close"
              title="Cerrar"
              aria-label="Cerrar"
              onClick={() => setOpen(false)}
            >
              <IconClose />
            </button>
          </div>
          {GROUPS.map((group) => (
            <nav key={group.label} className="adm-nav" aria-label={group.label}>
              <p className="adm-k">{group.label}</p>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={current(pathname, item.href) ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <Icon />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          ))}
          <div className="adm-side-foot">
            <form action="/admin/logout?to=public" method="post">
              <button className="adm-btn ghost" type="submit" title="Sitio" aria-label="Sitio">
                <IconSite />
                Sitio
              </button>
            </form>
            <form action="/admin/logout" method="post">
              <button className="adm-btn ghost" type="submit" title="Salir" aria-label="Salir">
                <IconUser />
                Salir
              </button>
            </form>
          </div>
        </aside>
        <div className="adm-main">
          <AdminBack />
          <AdminStore>{children}</AdminStore>
        </div>
      </div>
    </div>
  );
}
