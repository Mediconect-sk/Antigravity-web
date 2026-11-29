"use client";

import { useEffect } from "react";

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

declare global {
    interface Window {
        fbq?: ((...args: unknown[]) => void) & {
            callMethod?: (...args: unknown[]) => void;
            queue?: unknown[][];
            loaded?: boolean;
            version?: string;
            push?: unknown;
        };
        _fbq?: Window["fbq"];
    }
}

function marketingAllowed(): boolean {
    try {
        const raw = localStorage.getItem("cookie_consent");
        return raw ? JSON.parse(raw).marketing === true : false;
    } catch {
        return false;
    }
}

function loadPixel(id: string) {
    if (window.fbq) return;
    const fbq = function (...args: unknown[]) {
        if (fbq.callMethod) fbq.callMethod(...args);
        else (fbq.queue ??= []).push(args);
    } as NonNullable<Window["fbq"]>;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.push = fbq;
    window.fbq = fbq;
    window._fbq = fbq;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
    window.fbq("init", id);
    window.fbq("track", "PageView");
}

/**
 * Meta Pixel – načíta sa VÝHRADNE po súhlase s marketingovými cookies
 * (rovnaký kľúč `cookie_consent` ako Google Analytics a Clarity).
 * Bez súhlasu sa nestiahne žiadny skript a neodíde žiadna udalosť.
 *
 * Zapnutie: NEXT_PUBLIC_META_PIXEL_ID v prostredí. Bez premennej sa nenačíta nič.
 * Posielajú sa len anonymné udalosti (PageView, Lead) – nikdy meno, e-mail,
 * telefón ani obsah formulára či zdravotný údaj.
 */
export default function MetaPixel() {
    useEffect(() => {
        if (!PIXEL_ID) return;

        const apply = () => {
            if (marketingAllowed()) {
                loadPixel(PIXEL_ID);
                window.fbq?.("consent", "grant");
            } else {
                window.fbq?.("consent", "revoke");
            }
        };

        apply();
        window.addEventListener("cookie_consent_updated", apply);
        return () => window.removeEventListener("cookie_consent_updated", apply);
    }, []);

    return null;
}
