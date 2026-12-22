import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Neck } from "@/components/ui/neck";
import { GITHUB_URL, WHATSAPP_URL } from "@/lib/site";

import { GithubIcon, WhatsappIcon } from "./brand-icons";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { NAV_LINKS } from "./nav-links";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 container-page h-header pt-4">
      <div className="flex items-stretch text-white drop-shadow-header">
        <div className="flex min-w-0 flex-1 items-center gap-4 rounded-[1.25rem] bg-current py-3 pr-3 pl-4">
          <span className="text-ink">
            <Logo />
          </span>
          <NavigationMenu aria-label="Principal" className="hidden text-ink lg:block">
            <NavigationMenuList>
              {NAV_LINKS.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink asChild className="text-sm">
                    {link.external ? (
                      <a href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href}>{link.label}</Link>
                    )}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
          <Button
            asChild
            variant="ghost"
            size="icon-sm"
            className="ml-auto hidden text-ink sm:inline-flex"
          >
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
          </Button>
        </div>
        <Neck />
        <div className="flex items-center rounded-[1.25rem] bg-current px-3">
          <div className="flex items-center gap-3 text-ink">
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <WhatsappIcon width={16} height={16} />
                Receber vagas
              </a>
            </Button>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
