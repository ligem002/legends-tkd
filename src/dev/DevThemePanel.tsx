import { useEffect, useState } from "react";

const COLOUR_TOKENS = [
    ["ink", "Text"],
    ["ink-soft", "Text soft"],
    ["paper", "Page background"],
    ["paper-2", "Background 2"],
    ["surface", "Card surface"],
    ["navy", "Panel"],
    ["navy-l", "Panel light"],
    ["navy-d", "Panel dark"],
    ["crimson", "Accent"],
    ["crimson-d", "Accent dark"],
    ["gold", "Accent 2"],
    ["muted", "Muted text"],
    ["cream", "Text on panel"],
    ["on-cream", "Text on light btn"],
] as const;

type Token = (typeof COLOUR_TOKENS)[number][0];
type Palette = Record<Token, string>;
type Theme = { colors: Palette; serif: string; sans: string };

const THEMES: Record<string, Theme> = {
    Original: {
        colors: {
            ink: "13 27 42",
            "ink-soft": "27 42 58",
            paper: "247 242 232",
            "paper-2": "239 230 213",
            surface: "255 255 255",
            navy: "20 66 122",
            "navy-l": "28 76 138",
            "navy-d": "14 42 77",
            crimson: "193 18 31",
            "crimson-d": "163 15 26",
            gold: "201 162 39",
            muted: "100 112 125",
            cream: "247 242 232",
            "on-cream": "13 27 42",
        },
        serif: "Cormorant Garamond",
        sans: "Inter",
    },

    "Modern Clean": {
        colors: {
            ink: "15 23 42",
            "ink-soft": "51 65 85",
            paper: "250 250 251",
            "paper-2": "241 243 246",
            surface: "255 255 255",
            navy: "15 23 42",
            "navy-l": "30 41 59",
            "navy-d": "2 6 23",
            crimson: "37 99 235",
            "crimson-d": "29 78 216",
            gold: "100 116 139",
            muted: "100 116 139",
            cream: "255 255 255",
            "on-cream": "15 23 42",
        },
        serif: "Sora",
        sans: "Inter",
    },
    "Bronze Age": {
        colors: {
            ink: "24 20 16",
            "ink-soft": "58 48 36",
            paper: "242 236 222",
            "paper-2": "226 218 200",
            surface: "252 248 240",
            navy: "62 46 32",
            "navy-l": "86 64 44",
            "navy-d": "32 22 14",
            crimson: "152 42 30",
            "crimson-d": "122 30 22",
            gold: "184 144 62",
            muted: "112 100 84",
            cream: "242 236 222",
            "on-cream": "24 20 16",
        },
        serif: "Cinzel",
        sans: "Inter",
    },

    "Jade Temple": {
        colors: {
            ink: "16 28 22",
            "ink-soft": "46 66 54",
            paper: "244 240 230",
            "paper-2": "228 224 210",
            surface: "255 252 245",
            navy: "28 76 58",
            "navy-l": "44 102 78",
            "navy-d": "16 50 38",
            crimson: "180 64 44",
            "crimson-d": "148 48 30",
            gold: "200 162 68",
            muted: "96 110 100",
            cream: "244 240 230",
            "on-cream": "16 28 22",
        },
        serif: "Fraunces",
        sans: "Work Sans",
    },

    Hanbok: {
        colors: {
            ink: "32 28 48",
            "ink-soft": "62 56 88",
            paper: "250 246 240",
            "paper-2": "236 232 226",
            surface: "255 252 248",
            navy: "42 64 122",
            "navy-l": "64 90 152",
            "navy-d": "26 42 88",
            crimson: "198 76 96",
            "crimson-d": "166 54 76",
            gold: "198 158 72",
            muted: "118 112 122",
            cream: "250 246 240",
            "on-cream": "32 28 48",
        },
        serif: "EB Garamond",
        sans: "DM Sans",
    },

    "Iron & Ember": {
        colors: {
            ink: "236 230 222",
            "ink-soft": "196 190 180",
            paper: "14 14 16",
            "paper-2": "24 24 28",
            surface: "30 30 34",
            navy: "46 46 52",
            "navy-l": "70 70 78",
            "navy-d": "24 24 28",
            crimson: "218 88 60",
            "crimson-d": "184 66 40",
            gold: "196 168 88",
            muted: "138 136 142",
            cream: "236 230 222",
            "on-cream": "14 14 16",
        },
        serif: "Spectral",
        sans: "Karla",
    },

    Editorial: {
        colors: {
            ink: "42 28 24",
            "ink-soft": "74 56 48",
            paper: "248 240 226",
            "paper-2": "236 224 202",
            surface: "255 252 245",
            navy: "84 44 28",
            "navy-l": "110 62 40",
            "navy-d": "46 22 14",
            crimson: "176 74 42",
            "crimson-d": "146 56 28",
            gold: "196 154 72",
            muted: "122 106 94",
            cream: "248 240 226",
            "on-cream": "42 28 24",
        },
        serif: "Playfair Display",
        sans: "Source Sans 3",
    },

    Midnight: {
        colors: {
            ink: "232 238 246",
            "ink-soft": "196 206 220",
            paper: "10 14 20",
            "paper-2": "20 26 36",
            surface: "22 28 38",
            navy: "70 100 160",
            "navy-l": "96 128 190",
            "navy-d": "26 40 68",
            crimson: "224 82 79",
            "crimson-d": "186 60 58",
            gold: "226 185 59",
            muted: "138 150 166",
            cream: "244 241 232",
            "on-cream": "13 27 42",
        },
        serif: "Instrument Serif",
        sans: "Manrope",
    },
};

const FONT_URLS: Record<string, string> = {
    "Cormorant Garamond": "Cormorant+Garamond:wght@400;500;600;700",
    "Playfair Display": "Playfair+Display:wght@400;600;700",
    Fraunces: "Fraunces:wght@400;600;700",
    "Instrument Serif": "Instrument+Serif",
    "DM Serif Display": "DM+Serif+Display",
    Sora: "Sora:wght@400;500;600;700",
    "Space Grotesk": "Space+Grotesk:wght@400;500;600;700",
    Inter: "Inter:wght@400;500;600;700",
    Manrope: "Manrope:wght@400;500;600;700",
    "Source Sans 3": "Source+Sans+3:wght@400;600;700",
    "DM Sans": "DM+Sans:wght@400;500;600;700",
    "Work Sans": "Work+Sans:wght@400;500;600;700",
    Cinzel: "Cinzel:wght@400;500;600;700", "EB Garamond": "EB+Garamond:wght@400;500;600;700",
    Spectral: "Spectral:wght@400;500;600;700",
    Karla: "Karla:wght@400;500;600;700",
};

const FONT_NAMES = Object.keys(FONT_URLS);

const hexToTriplet = (hex: string) => {
    const h = hex.replace("#", "");
    return `${parseInt(h.slice(0, 2), 16)} ${parseInt(h.slice(2, 4), 16)} ${parseInt(h.slice(4, 6), 16)}`;
};

const tripletToHex = (t: string) =>
    "#" +
    t
        .split(" ")
        .map((n) => Number(n).toString(16).padStart(2, "0"))
        .join("");

function loadFont(name: string) {
    const slug = name.replace(/\s+/g, "-");
    if (document.getElementById(`devfont-${slug}`)) return;
    const query = FONT_URLS[name] ?? name.replace(/\s+/g, "+");
    const link = document.createElement("link");
    link.id = `devfont-${slug}`;
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${query}&display=swap`;
    document.head.appendChild(link);
}

export default function DevThemePanel() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState<string>("Original");
    const [palette, setPalette] = useState<Palette>(THEMES.Original.colors);
    const [serif, setSerif] = useState(THEMES.Original.serif);
    const [sans, setSans] = useState(THEMES.Original.sans);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const root = document.documentElement;
        (Object.entries(palette) as [Token, string][]).forEach(([k, v]) =>
            root.style.setProperty(`--c-${k}`, v)
        );
    }, [palette]);

    useEffect(() => {
        loadFont(serif);
        loadFont(sans);
        const root = document.documentElement;
        root.style.setProperty("--font-serif", `"${serif}", Georgia, serif`);
        root.style.setProperty("--font-sans", `"${sans}", system-ui, sans-serif`);
    }, [serif, sans]);

    function applyTheme(name: string) {
        const t = THEMES[name];
        setActive(name);
        setPalette({ ...t.colors });
        setSerif(t.serif);
        setSans(t.sans);
    }

    async function copyCss() {
        const colourLines = COLOUR_TOKENS.map(
            ([k]) => `    --c-${k}: ${palette[k]};`
        ).join("\n");
        const css =
            `/* Fonts — update the @import in global.css if these change */\n` +
            `:root {\n` +
            colourLines +
            `\n\n` +
            `    --font-serif: "${serif}", Georgia, serif;\n` +
            `    --font-sans:  "${sans}", system-ui, sans-serif;\n` +
            `  }`;
        await navigator.clipboard.writeText(css);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
    }

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="fixed bottom-5 right-5 z-[9999] rounded-full border border-ink/20 bg-white px-4 py-3 text-sm font-semibold text-ink shadow-lg transition-all hover:-translate-y-0.5"
            >
                🎨 Theme
            </button>

            {open && (
                <aside className="fixed bottom-20 right-5 z-[9999] max-h-[82vh] w-[360px] overflow-y-auto rounded-2xl border border-ink/10 bg-white p-5 text-sm shadow-2xl">
                    <h2 className="mb-4 font-serif text-lg font-semibold text-ink">
                        Theme playground
                    </h2>

                    <div className="mb-5">
                        <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-wider text-muted">
                            Presets
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                            {Object.keys(THEMES).map((name) => (
                                <button
                                    key={name}
                                    type="button"
                                    onClick={() => applyTheme(name)}
                                    className={
                                        "rounded-lg border px-3 py-2 text-xs font-medium transition-all " +
                                        (active === name
                                            ? "border-ink bg-ink text-white"
                                            : "border-ink/15 hover:border-ink")
                                    }
                                >
                                    {name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mb-5 space-y-2.5">
                        <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-muted">
                            Colours
                        </p>
                        {COLOUR_TOKENS.map(([key, label]) => (
                            <label key={key} className="flex items-center gap-3">
                                <input
                                    type="color"
                                    value={tripletToHex(palette[key])}
                                    onChange={(e) =>
                                        setPalette((p) => ({ ...p, [key]: hexToTriplet(e.target.value) }))
                                    }
                                    className="h-7 w-11 cursor-pointer rounded border border-ink/10"
                                />
                                <span className="flex-1 text-xs text-ink-soft">{label}</span>
                                <code className="text-[0.65rem] text-muted">--c-{key}</code>
                            </label>
                        ))}
                    </div>

                    <div className="mb-5 space-y-3">
                        <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-muted">
                            Fonts
                        </p>
                        <label className="block">
                            <span className="mb-1 block text-xs text-ink-soft">
                                Headings (<code>font-serif</code>)
                            </span>
                            <select
                                value={serif}
                                onChange={(e) => setSerif(e.target.value)}
                                className="w-full rounded-lg border border-ink/15 px-2 py-1.5 text-xs"
                            >
                                {FONT_NAMES.map((f) => (
                                    <option key={f}>{f}</option>
                                ))}
                            </select>
                        </label>
                        <label className="block">
                            <span className="mb-1 block text-xs text-ink-soft">
                                Body (<code>font-sans</code>)
                            </span>
                            <select
                                value={sans}
                                onChange={(e) => setSans(e.target.value)}
                                className="w-full rounded-lg border border-ink/15 px-2 py-1.5 text-xs"
                            >
                                {FONT_NAMES.map((f) => (
                                    <option key={f}>{f}</option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={copyCss}
                            className="flex-1 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white hover:bg-ink-soft"
                        >
                            {copied ? "Copied ✓" : "Copy CSS vars"}
                        </button>
                        <button
                            type="button"
                            onClick={() => applyTheme("Original")}
                            className="rounded-full border border-ink/15 px-4 py-2 text-xs hover:border-ink"
                        >
                            Reset
                        </button>
                    </div>
                    <p className="mt-3 text-[0.7rem] leading-relaxed text-muted">
                        Inline overrides clear on reload. <strong>Copy CSS vars</strong> gives
                        you the block to paste into <code>global.css</code>.
                    </p>
                </aside>
            )}
        </>
    );
}