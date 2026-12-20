"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { menu } from "@/data/content";
import { Icon } from "./icons";
import { Img } from "./Img";
import { Logo } from "./Logo";

export function Header() {
  const [drawer, setDrawer] = useState(false);
  const [sub, setSub] = useState<string | null>(null);

  // the drawer only exists on small screens, so never leave scrolling locked on a wide one
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const shut = () => wide.matches && setDrawer(false);
    wide.addEventListener("change", shut);
    return () => wide.removeEventListener("change", shut);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  // close menus after following a link inside them
  const close = () => {
    setDrawer(false);
    (document.activeElement as HTMLElement | null)?.blur();
  };

  return (
    <header className="border-line sticky top-0 z-40 border-b bg-white">
      <div className="wrap relative flex h-[60px] items-center gap-4 lg:h-[90px] lg:gap-10 xl:gap-14">
        <div className="flex flex-1 gap-4 lg:hidden">
          <button type="button" aria-label="Open menu" onClick={() => setDrawer(true)}><Icon name="menu" /></button>
        </div>
        <div className="shrink-0 lg:flex-1">
          <Link href="/" className="inline-block">
            <Logo className="h-8 lg:h-12" />
          </Link>
        </div>
        <nav className="hidden h-full gap-6 text-lg font-medium whitespace-nowrap lg:flex xl:gap-10">
          {menu.map((item) => (
            <div key={item.label} className="group flex h-full items-center">
              <Link href={item.href} onClick={close} className="flex items-center gap-2">
                <span className="underline-grow">{item.label}</span>
                {item.columns && <Icon name="down" size={16} />}
              </Link>
              {item.columns && (
                <div className="border-line invisible absolute inset-x-0 top-full z-50 translate-y-2 border-y bg-white text-base font-normal opacity-0 shadow-lg transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="wrap flex max-h-[calc(100vh-90px)] gap-8 overflow-y-auto py-8 whitespace-normal">
                    <div className="grid min-w-0 flex-1 grid-cols-4 content-start gap-x-4 gap-y-7 xl:gap-x-8">
                      {item.columns.map((col) => (
                        <div key={col.title}>
                          <Link href={col.href} onClick={close} className="mb-2 block text-lg font-medium"><span className="underline-grow">{col.title}</span></Link>
                          {col.links.map((l) => (
                            <Link key={l.href} href={l.href} onClick={close} className="text-muted hover:text-ink block py-1 text-[15px]"><span className="underline-grow">{l.label}</span></Link>
                          ))}
                        </div>
                      ))}
                    </div>
                    <Link href={item.promo.href} onClick={close} className="zoom rounded-card relative hidden min-h-72 w-64 shrink-0 xl:block overflow-hidden text-white">
                      <Img src={item.promo.image} alt="" sizes="520px" />
                      <span className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/75 via-black/25 to-transparent p-5">
                        <span className="text-2xl">{item.promo.title}</span>
                        <span className="text-sm">{item.promo.text}</span>
                        <span className="btn btn-light mt-3 self-start">{item.promo.cta}</span>
                      </span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end gap-10">
          <Link href="/contact" className="btn btn-solid hidden lg:inline-flex"><Icon name="chat" size={20} />Contact</Link>
          <Link href="/contact" className="btn btn-solid !min-h-9 !px-3 lg:hidden"><Icon name="chat" size={18} /><span className="sr-only">Contact</span></Link>
        </div>
      </div>

      <div className={`fixed inset-0 z-50 lg:hidden ${drawer ? "" : "invisible"} transition-[visibility] duration-300`}>
        <button type="button" aria-label="Close menu" onClick={close} className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${drawer ? "opacity-100" : "opacity-0"}`} />
        <div className={`absolute inset-y-0 left-0 flex w-[min(360px,85vw)] flex-col overflow-y-auto bg-white p-5 transition-transform duration-300 ${drawer ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="border-line mb-2 flex items-center justify-between border-b pb-3">
            <p className="text-xl font-medium">{sub ?? "Menu"}</p>
            <button type="button" aria-label="Close menu" onClick={close}><Icon name="close" /></button>
          </div>
          {sub && (
            <button type="button" onClick={() => setSub(null)} className="text-muted flex items-center gap-2 py-2"><Icon name="left" size={16} />Back</button>
          )}
          {menu.map((item) => {
            const children = item.columns ? [{ label: "All products", href: "/products" }, ...item.columns.map((c) => ({ label: c.title, href: c.href }))] : null;
            if (sub) {
              return sub === item.label ? children?.map((l) => (
                <Link key={l.label} href={l.href} onClick={close} className="border-line border-b py-3 text-lg">{l.label}</Link>
              )) : null;
            }
            return children ? (
              <button key={item.label} type="button" onClick={() => setSub(item.label)} className="border-line flex items-center justify-between border-b py-3 text-lg">
                {item.label}<Icon name="right" size={16} />
              </button>
            ) : (
              <Link key={item.label} href={item.href} onClick={close} className="border-line border-b py-3 text-lg">{item.label}</Link>
            );
          })}
          <div className="mt-auto pt-6"><Link href="/contact" onClick={close} className="btn btn-solid w-full">Contact</Link></div>
        </div>
      </div>
    </header>
  );
}
