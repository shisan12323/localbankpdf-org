#!/usr/bin/env python3
"""
Generate 40 unique high-resolution native-language assets for the 10 EU & Nordic
LocalBankPDF localized converter pages:
  - 10 unique 1200x630 PNG OG images at public/og/eu/<locale>-<slug>.png
  - 30 unique 1200x750 WebP walkthrough visuals at public/img-eu/<locale>-<slug>/{ledger,reconcile,export}.webp
Plus 7 unique 1200x630 PNG OG images for the newly added locale homepages:
  - public/og/locale-{pl,nl,it,sv,nb,da,fi}.png

Uses Pillow + /System/Library/Fonts/Supplemental/Arial Unicode.ttf for full native diacritics
(äöüß, éèêç, ñáíóú, ąćęłńóśźż, åäö, æøå) and verifies 100% unique SHA-256 hashes.
"""

import hashlib
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OG_DIR = ROOT / "public" / "og"
OG_EU_DIR = OG_DIR / "eu"
IMG_EU_DIR = ROOT / "public" / "img-eu"
OG_EU_DIR.mkdir(parents=True, exist_ok=True)
IMG_EU_DIR.mkdir(parents=True, exist_ok=True)

FONT_PATH = "/System/Library/Fonts/Supplemental/Arial Unicode.ttf"
if not os.path.exists(FONT_PATH):
    raise SystemExit(f"Required Unicode font not found: {FONT_PATH}")


def load_font(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(FONT_PATH, size=size)


F_BRAND = load_font(22)
F_BADGE = load_font(16)
F_H1 = load_font(38)
F_H2 = load_font(30)
F_SUB = load_font(20)
F_BODY = load_font(17)
F_SMALL = load_font(15)
F_MONO = load_font(16)
F_TINY = load_font(13)

BG_LIGHT = (245, 248, 246)
INK_DARK = (14, 22, 19)
INK_MUTED = (70, 84, 78)
WHITE = (255, 255, 255)
BORDER = (205, 219, 212)
EMERALD = (4, 120, 87)
EMERALD_SOFT = (232, 246, 239)


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font, max_w: int, max_lines: int = 3) -> list[str]:
    words = text.split()
    lines: list[str] = []
    cur = ""
    for w in words:
        test = f"{cur} {w}".strip()
        if draw.textlength(test, font=font) <= max_w:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines[:max_lines]


def draw_vault_header(draw: ImageDraw.ImageDraw, width: int, primary: tuple[int, int, int], secondary: tuple[int, int, int], right_pill: str):
    draw.rectangle([(0, 0), (width, 72)], fill=INK_DARK)
    draw.rounded_rectangle([(40, 16), (80, 56)], radius=9, fill=primary)
    draw.rectangle([(48, 24), (72, 48)], outline=WHITE, width=2)
    draw.ellipse([(59, 34), (71, 46)], fill=secondary)
    draw.text((94, 22), "LocalBankPDF  ·  localbankpdf.org", fill=WHITE, font=F_BRAND)

    pw = int(draw.textlength(right_pill, font=F_BADGE)) + 34
    draw.rounded_rectangle([(width - pw - 40, 18), (width - 40, 54)], radius=18, fill=primary)
    draw.text((width - pw - 23, 25), right_pill, fill=WHITE, font=F_BADGE)


def draw_grid_bg(draw: ImageDraw.ImageDraw, width: int, height: int, seed_bytes: bytes, tint: tuple[int, int, int]):
    step = 42 + (seed_bytes[0] % 18)
    ox = seed_bytes[1] % 22
    oy = seed_bytes[2] % 22
    line_col = (
        min(242, 230 + (tint[0] % 10)),
        min(244, 234 + (tint[1] % 10)),
        min(242, 232 + (tint[2] % 10)),
    )
    for x in range(ox, width, step):
        draw.line([(x, 72), (x, height)], fill=line_col, width=1)
    for y in range(72 + oy, height, step):
        draw.line([(0, y), (width, y)], fill=line_col, width=1)


EU_SPECS = [
    {
        "locale": "de",
        "slug": "kontoauszug-pdf-in-datev-excel",
        "country": "DEUTSCHLAND · EUR",
        "law": "DSGVO Art. 32 · GoBD",
        "format_badge": "DATEV EXTF v700 · MT940",
        "currency": "EUR",
        "primary": (4, 120, 87),
        "secondary": (217, 119, 6),
        "soft": (230, 245, 238),
        "og_title": "Kontoauszug PDF → DATEV & Excel",
        "og_sub": "Sparkasse, Deutsche Bank & Commerzbank 100 % lokal mit Saldenprüfung.",
        "pill": "0 BYTES UPLOAD · DSGVO",
        "bank_header": "Sparkasse KölnBonn · Kontoauszug 2026/11",
        "audit_title": "SALDENPRÜFUNG · Δ 0,00 EUR",
        "reconciled_tag": "ABGESTIMMT",
        "cols": ("DATUM", "BUCHUNGSTEXT", "BETRAG", "PRÜF"),
        "rows": [
            ("02.11.2026", "SEPA Müller GmbH", "+4.820,00", "OK"),
            ("04.11.2026", "AWS EMEA Cloud", "-642,35", "OK"),
            ("07.11.2026", "Büromiete Nov.", "-1.850,00", "OK"),
            ("15.11.2026", "Nordlicht Design", "+2.950,00", "OK"),
            ("24.11.2026", "Finanzamt USt", "-1.120,40", "PASS"),
        ],
        "ledger_h": "Sparkasse & Deutsche Bank: Strukturierte Buchungszeilen",
        "ledger_sub": "Anfangssaldo 12.450,80 EUR + Haben − Soll = Endsaldo 16.444,65 EUR (Δ 0,00)",
        "reconcile_h": "DSGVO Zero-Upload Tresor & Lokale IBAN-Schwärzung",
        "reconcile_steps": [
            ("01 · Browser-RAM", "PDF-Koordinaten lokal per pdfjs-dist extrahiert — 0 Bytes ins Netz"),
            ("02 · IBAN-Schild", "DE89 3704 **** **** 0130 00 wird vor SKR03/SKR04-KI lokal maskiert"),
            ("03 · GoBD-Hinweis", "Original-Kontoauszug 8–10 Jahre unverändert archivieren (§ 147 AO)"),
        ],
        "export_h": "Exportformate für deutsche Steuerkanzleien & GmbHs",
        "exports": [
            ("DATEV EXTF v700", "Semikolon (;), UTF-8 BOM, S/H-Kennzeichen & deutsches Kommaformat"),
            ("SWIFT MT940 (.sta)", "Standard-Tags :20:, :25:, :60F:, :61:, :86:, :62F: für DATEV & SAP"),
            ("Excel (.xlsx) / CSV", "Echte numerische EUR-Spalten für Lexoffice, sevDesk & Controlling"),
        ],
    },
    {
        "locale": "fr",
        "slug": "releve-bancaire-pdf-en-fec-excel",
        "country": "FRANCE · EUR",
        "law": "RGPD / CNIL · Art. A47 A-1 LPF",
        "format_badge": "FEC 18 COLONNES · XLSX",
        "currency": "EUR",
        "primary": (29, 78, 216),
        "secondary": (4, 120, 87),
        "soft": (232, 240, 254),
        "og_title": "Relevé Bancaire PDF → FEC & Excel",
        "og_sub": "BNP Paribas, Société Générale & Crédit Agricole 100 % local conforme RGPD.",
        "pill": "0 OCTET ENVOYÉ · RGPD",
        "bank_header": "BNP Paribas Pro · Relevé 2026/11",
        "audit_title": "CONTRÔLE SOLDE · Δ 0,00 EUR",
        "reconciled_tag": "VÉRIFIÉ",
        "cols": ("DATE", "LIBELLÉ", "MONTANT", "STATUT"),
        "rows": [
            ("03/11/2026", "VIR Atelier Lumière", "+6.400,00", "OK"),
            ("06/11/2026", "PRLV URSSAF IDF", "-2.185,50", "OK"),
            ("10/11/2026", "CB SNCF Voyages", "-134,00", "OK"),
            ("18/11/2026", "VIR Maison Verne", "+3.750,00", "OK"),
            ("27/11/2026", "Frais Tenue Cpt", "-29,00", "PASS"),
        ],
        "ledger_h": "BNP Paribas & Société Générale : Journal de banque 512000",
        "ledger_sub": "Ancien solde 19.320,00 EUR + Crédits − Débits = Nouveau solde 26.827,30 EUR",
        "reconcile_h": "Coffre Local RGPD / CNIL & Vérification du Solde",
        "reconcile_steps": [
            ("01 · Zéro Upload", "Extraction locale pdfjs-dist dans la mémoire du navigateur (0 octet)"),
            ("02 · Masquage IBAN", "FR76 3000 **** **** 7891 masqué localement avant toute suggestion"),
            ("03 · Conservation", "Conservez vos relevés PDF originaux 6 ans (LPF) / 10 ans (C.com)"),
        ],
        "export_h": "Exports natifs DGFiP FEC 18 colonnes & logiciels français",
        "exports": [
            ("DGFiP FEC (.txt)", "18 colonnes réglementaires séparées par | (JournalCode BQ · 512000)"),
            ("Excel (.xlsx) & CSV", "Décimales virgule et UTF-8 BOM pour Pennylane, Sage, Cegid & ACD"),
            ("SWIFT MT940 (.sta)", "Rapprochement bancaire structuré pour ERP & trésorerie groupe"),
        ],
    },
    {
        "locale": "es",
        "slug": "extracto-bancario-pdf-a-excel",
        "country": "ESPAÑA · EUR",
        "law": "RGPD / LOPDGDD · AEAT",
        "format_badge": "EXCEL · NORMA 43 READY",
        "currency": "EUR",
        "primary": (185, 28, 28),
        "secondary": (217, 119, 6),
        "soft": (254, 240, 240),
        "og_title": "Extracto Bancario PDF → Excel",
        "og_sub": "Santander, BBVA y CaixaBank 100 % local con cuadre matemático de saldo.",
        "pill": "0 BYTES SUBIDOS · RGPD",
        "bank_header": "Banco Santander Empresas · Extracto 2026/11",
        "audit_title": "CUADRE DE SALDO · Δ 0,00 EUR",
        "reconciled_tag": "CUADRADO",
        "cols": ("FECHA", "CONCEPTO", "IMPORTE", "CONTROL"),
        "rows": [
            ("03/11/2026", "Estudio Sol Fact.", "+5.400,00", "OK"),
            ("07/11/2026", "Alquiler Madrid", "-1.250,00", "OK"),
            ("14/11/2026", "Seguridad Social", "-1.480,25", "OK"),
            ("19/11/2026", "Cliente Levante", "+3.100,00", "OK"),
            ("28/11/2026", "Comisión Cuenta", "-18,00", "PASS"),
        ],
        "ledger_h": "Santander, BBVA y CaixaBank: Movimientos conciliados",
        "ledger_sub": "Saldo inicial 14.850,00 EUR + Abonos − Cargos = Saldo final 20.266,35 EUR",
        "reconcile_h": "Privacidad RGPD / LOPDGDD sin subir PDFs a la nube",
        "reconcile_steps": [
            ("01 · Solo Navegador", "Análisis local con pdfjs-dist: 0 bytes enviados a servidores externos"),
            ("02 · Escudo IBAN", "ES91 0049 **** **** 7892 ocultado localmente antes de sugerir cuentas"),
            ("03 · Plazo Legal", "Conserva los PDF originales 4 años (AEAT) y 6 años (Art. 30 C.Com)"),
        ],
        "export_h": "Exportación lista para gestorías, Holded, A3 y Sage 50",
        "exports": [
            ("Excel (.xlsx) Nativo", "Columnas numéricas reales con formato europeo 1.234,56 EUR"),
            ("CSV UTF-8 BOM", "Eñes (ñ) y tildes intactas para Holded, A3asesor, ContaSol y Sage"),
            ("SWIFT MT940 / OFX", "Alternativa estructurada cuando falta el fichero bancario Norma 43"),
        ],
    },
    {
        "locale": "pl",
        "slug": "wyciag-bankowy-pdf-do-excel",
        "country": "POLSKA · PLN",
        "law": "RODO Art. 32 · JPK_WB",
        "format_badge": "EXCEL · MT940 · OPTIMA",
        "currency": "PLN",
        "primary": (159, 18, 57),
        "secondary": (4, 120, 87),
        "soft": (253, 240, 244),
        "og_title": "Wyciąg Bankowy PDF → Excel",
        "og_sub": "PKO BP, mBank i ING w 100% lokalnie w przeglądarce — RODO & kontrola PLN.",
        "pill": "0 BAJTÓW UPLOADU · RODO",
        "bank_header": "PKO BP iPKO Biznes · Wyciąg 2026/11",
        "audit_title": "KONTROLA SALDA · Δ 0,00 PLN",
        "reconciled_tag": "ZGODNE",
        "cols": ("DATA", "OPIS OPERACJI", "KWOTA PLN", "STAN"),
        "rows": [
            ("03.11.2026", "Studio Kraków FV", "+18.450,00", "OK"),
            ("06.11.2026", "ZUS Składki 10/26", "-4.920,50", "OK"),
            ("10.11.2026", "Najem Biura W-wa", "-6.200,00", "OK"),
            ("19.11.2026", "Nordic Logistics", "+12.300,00", "OK"),
            ("25.11.2026", "Urząd Skarbowy VAT", "-3.180,00", "PASS"),
        ],
        "ledger_h": "PKO BP, mBank & ING: Tabela transakcji PLN bez błędów",
        "ledger_sub": "Saldo początkowe 38.500,00 PLN + Uznania − Obciążenia = 53.583,70 PLN",
        "reconcile_h": "Lokalny Skarbiec RODO & Weryfikacja Salda co do grosza",
        "reconcile_steps": [
            ("01 · 100% Lokalnie", "Odczyt współrzędnych PDF w pamięci RAM przeglądarki (0 bajtów w sieci)"),
            ("02 · Tarcza IBAN", "PL61 1090 **** **** 2874 maskowany lokalnie przed kategoryzacją"),
            ("03 · Archiwizacja", "Zachowaj oryginalne wyciągi PDF przez 5 lat (Ustawa o rachunkowości)"),
        ],
        "export_h": "Eksport dla Comarch Optima, Symfonii, Enovy i JPK_WB",
        "exports": [
            ("Excel (.xlsx) PLN", "Prawdziwe kolumny liczbowe i pełne polskie znaki ą ć ę ł ń ó ś ź ż"),
            ("SWIFT MT940 (.sta)", "Standardowy import wyciągów do Comarch Optima, Rewizora i Symfonii"),
            ("CSV UTF-8 BOM", "Bez krzaków w polskim Excelu — gotowe zestawienie pod JPK_WB"),
        ],
    },
    {
        "locale": "nl",
        "slug": "bankafschrift-pdf-naar-excel",
        "country": "NEDERLAND · EUR",
        "law": "AVG Art. 32 · Art. 52 AWR",
        "format_badge": "MT940 · EXACT ONLINE",
        "currency": "EUR",
        "primary": (194, 65, 12),
        "secondary": (15, 118, 110),
        "soft": (255, 244, 237),
        "og_title": "Bankafschrift PDF → MT940 & Excel",
        "og_sub": "ING, Rabobank & ABN AMRO 100% lokaal omzetten voor Exact Online & Twinfield.",
        "pill": "0 BYTES GEÜPLOAD · AVG",
        "bank_header": "ING Zakelijk · Rekeningafschrift 2026/11",
        "audit_title": "SALDOCONTROLE · Δ 0,00 EUR",
        "reconciled_tag": "SLUITEND",
        "cols": ("DATUM", "OMSCHRIJVING", "BEDRAG", "CHECK"),
        "rows": [
            ("03-11-2026", "Noordzee Studio", "+7.260,00", "OK"),
            ("06-11-2026", "Belastingdienst", "-2.450,00", "OK"),
            ("10-11-2026", "Kantoorhuur AMS", "-1.825,40", "OK"),
            ("19-11-2026", "Delft Eng. BV", "+4.180,00", "OK"),
            ("28-11-2026", "Zakelijk Pakket", "-19,90", "PASS"),
        ],
        "ledger_h": "ING, Rabobank & ABN AMRO: Sluitende transactietabel",
        "ledger_sub": "Beginsaldo 22.140,60 EUR + Bij − Af = Eindsaldo 28.823,00 EUR (Δ 0,00)",
        "reconcile_h": "AVG Zero-Upload Kluis & Automatische Saldocontrole",
        "reconcile_steps": [
            ("01 · Browser-RAM", "PDF-extractie draait lokaal via pdfjs-dist met 0 bytes serverupload"),
            ("02 · IBAN-Masker", "NL91 INGB **** **** 88 wordt lokaal afgeschermd vóór AI-suggesties"),
            ("03 · Bewaarplicht", "Bewaar originele bank-PDF's 7 jaar volgens Art. 52 AWR"),
        ],
        "export_h": "Direct inleesbaar in Exact Online, Twinfield & SnelStart",
        "exports": [
            ("SWIFT MT940 (.sta)", "Geldige :20:, :25:, :60F:, :61:, :86:, :62F: records voor Exact Online"),
            ("Excel (.xlsx) NL", "Nederlandse komma-decimalen genormaliseerd naar echte getallen"),
            ("CSV UTF-8 BOM", "Klaar voor Twinfield, Moneybird, SnelStart en btw-aansluiting"),
        ],
    },
    {
        "locale": "it",
        "slug": "estratto-conto-pdf-in-excel",
        "country": "ITALIA · EUR",
        "law": "GDPR · Art. 2220 c.c.",
        "format_badge": "EXCEL · PRIMA NOTA",
        "currency": "EUR",
        "primary": (15, 118, 110),
        "secondary": (4, 120, 87),
        "soft": (232, 248, 246),
        "og_title": "Estratto Conto PDF → Excel",
        "og_sub": "Intesa Sanpaolo & UniCredit 100% locale nel browser per Prima Nota e GDPR.",
        "pill": "0 BYTE CARICATI · GDPR",
        "bank_header": "Intesa Sanpaolo Imprese · Estratto 2026/11",
        "audit_title": "QUADRATURA SALDO · Δ 0,00 EUR",
        "reconciled_tag": "QUADRATO",
        "cols": ("DATA", "CAUSALE", "IMPORTO", "ESITO"),
        "rows": [
            ("03/11/2026", "Studio Milano Fatt.", "+6.100,00", "OK"),
            ("06/11/2026", "Delega F24 Entrate", "-2.340,80", "OK"),
            ("10/11/2026", "Canone Ufficio TO", "-1.450,00", "OK"),
            ("19/11/2026", "Cliente Verona Srl", "+3.660,00", "OK"),
            ("28/11/2026", "Canone Conto Impr.", "-24,50", "PASS"),
        ],
        "ledger_h": "Intesa Sanpaolo & UniCredit: Movimenti in Prima Nota",
        "ledger_sub": "Saldo iniziale 16.920,40 EUR + Avere − Dare = Saldo finale 22.385,30 EUR",
        "reconcile_h": "Privacy GDPR Locale & Quadratura Automatica",
        "reconcile_steps": [
            ("01 · Solo Browser", "Estrazione PDF locale con pdfjs-dist — 0 byte inviati a server terzi"),
            ("02 · Scudo IBAN", "IT60 X054 **** **** 456 oscurato localmente prima di ogni codice IA"),
            ("03 · Art. 2220 c.c.", "Conserva sempre gli estratti conto PDF originali per 10 anni"),
        ],
        "export_h": "Esportazione per TeamSystem, Zucchetti & Fatture in Cloud",
        "exports": [
            ("Excel (.xlsx) Nativo", "Importi europei 1.234,56 EUR pronti per Prima Nota e riconciliazione"),
            ("CSV UTF-8 BOM", "Lettere accentate italiane intatte per importazione nei gestionali"),
            ("SWIFT MT940 (.sta)", "Tracciato standard internazionale per tesoreria e gruppi aziendali"),
        ],
    },
    {
        "locale": "sv",
        "slug": "kontoutdrag-pdf-till-excel",
        "country": "SVERIGE · SEK",
        "law": "GDPR · Bokföringslagen 7 år",
        "format_badge": "EXCEL · FORTNOX / SIE",
        "currency": "SEK",
        "primary": (3, 105, 161),
        "secondary": (202, 138, 4),
        "soft": (232, 245, 253),
        "og_title": "Kontoutdrag PDF → Excel (SEK)",
        "og_sub": "Swedbank, SEB & Handelsbanken 100% lokalt i webbläsaren — GDPR & Fortnox.",
        "pill": "0 BYTE UPPLADDADE · GDPR",
        "bank_header": "Swedbank Företag · Kontoutdrag 2026-11",
        "audit_title": "SALDOKONTROLL · Δ 0,00 SEK",
        "reconciled_tag": "AVSTÄMT",
        "cols": ("DATUM", "TEXT / BANKGIRO", "BELOPP SEK", "KOLL"),
        "rows": [
            ("2026-11-03", "Nordic Studio AB", "+62.500,00", "OK"),
            ("2026-11-06", "Skatteverket Moms", "-24.800,00", "OK"),
            ("2026-11-10", "Kontorshyra Sthlm", "-18.450,50", "OK"),
            ("2026-11-19", "Göteborg Design", "+41.250,00", "OK"),
            ("2026-11-25", "Löneutbetalning", "-14.600,00", "PASS"),
        ],
        "ledger_h": "Swedbank, SEB & Handelsbanken: Verifierad SEK-tabell",
        "ledger_sub": "Ingående balans 148.200,00 SEK + In − Ut = Utgående 190.659,50 SEK",
        "reconcile_h": "GDPR-säker Lokal Tolkning & Bokföringslagen (7 år)",
        "reconcile_steps": [
            ("01 · Webbläsar-RAM", "All PDF-läsning körs lokalt med pdfjs-dist — 0 byte till molnet"),
            ("02 · IBAN-Maskering", "SE45 8000 **** **** 5678 döljs lokalt innan eventuell AI-kategorisering"),
            ("03 · BFL 7 kap.", "Spara ursprungligt PDF-kontoutdrag i 7 år efter räkenskapsårets slut"),
        ],
        "export_h": "Underlag för Fortnox, Visma eEkonomi, Bokio & Excel",
        "exports": [
            ("Excel (.xlsx) SEK", "Riktiga numeriska kolumner och korrekta å, ä och ö utan makron"),
            ("CSV UTF-8 BOM", "Smidig avstämning mot konto 1930 och BAS-kontoplan i Fortnox/Visma"),
            ("SWIFT MT940 (.sta)", "Strukturerat bankutdrag för affärssystem och koncernredovisning"),
        ],
    },
    {
        "locale": "nb",
        "slug": "kontoutskrift-pdf-til-excel",
        "country": "NORGE · NOK",
        "law": "GDPR · Bokføringsloven 5 år",
        "format_badge": "EXCEL · TRIPLETEX / FIKEN",
        "currency": "NOK",
        "primary": (55, 48, 163),
        "secondary": (4, 120, 87),
        "soft": (238, 240, 254),
        "og_title": "Kontoutskrift PDF → Excel (NOK)",
        "og_sub": "DNB, Nordea & SpareBank 1 100% lokalt — GDPR-trygt for Tripletex & Fiken.",
        "pill": "0 BYTE LASTET OPP · GDPR",
        "bank_header": "DNB Bedrift · Kontoutskrift 2026/11",
        "audit_title": "SALDOKONTROLL · Δ 0,00 NOK",
        "reconciled_tag": "AVSTEMT",
        "cols": ("DATO", "FORKLARING", "BELØP NOK", "SJEKK"),
        "rows": [
            ("03.11.2026", "Fjord Studio AS", "+58.750,00", "OK"),
            ("06.11.2026", "Skatteetaten MVA", "-28.400,00", "OK"),
            ("10.11.2026", "Kontorleie Oslo", "-16.920,50", "OK"),
            ("19.11.2026", "Bergen Maritim", "+37.500,00", "OK"),
            ("25.11.2026", "Lønnsutbetaling", "-12.800,00", "PASS"),
        ],
        "ledger_h": "DNB & Nordea Bedrift: Strukturert NOK-avstemming",
        "ledger_sub": "Inngående saldo 164.500,00 NOK + Inn − Ut = Utgående 198.304,50 NOK",
        "reconcile_h": "Lokal GDPR-sikkerhet & Bokføringsloven § 13 (5 år)",
        "reconcile_steps": [
            ("01 · Null Opplasting", "PDF-koordinater leses lokalt i nettleseren — 0 byte til server"),
            ("02 · Kontomaskering", "NO93 8601 **** 947 sladdes lokalt før valgfri AI-kontering"),
            ("03 · Bfl. § 13 (5 år)", "Oppbevar alltid original bank-PDF i 5 år etter regnskapsårets slutt"),
        ],
        "export_h": "Klar for Tripletex, Fiken, PowerOffice & norsk Excel",
        "exports": [
            ("Excel (.xlsx) NOK", "Rene tallkolonner og feilfrie æ, ø og å uten manuell rydding"),
            ("CSV UTF-8 BOM", "Rask bankavstemming mot konto 1920 i Tripletex, Fiken & PowerOffice"),
            ("SWIFT MT940 (.sta)", "Standardisert bankformat for ERP og større regnskapskontorer"),
        ],
    },
    {
        "locale": "da",
        "slug": "kontoudtog-pdf-til-excel",
        "country": "DANMARK · DKK",
        "law": "GDPR · Bogføringsloven 5 år",
        "format_badge": "EXCEL · E-CONOMIC / DINERO",
        "currency": "DKK",
        "primary": (190, 18, 60),
        "secondary": (30, 41, 59),
        "soft": (254, 240, 244),
        "og_title": "Kontoudtog PDF → Excel (DKK)",
        "og_sub": "Danske Bank & Nordea 100% lokalt i browseren — e-conomic, Dinero & GDPR.",
        "pill": "0 BYTES UPLOADET · GDPR",
        "bank_header": "Danske Bank Erhverv · Kontoudtog 2026/11",
        "audit_title": "SALDOKONTROL · Δ 0,00 DKK",
        "reconciled_tag": "AFSTEMT",
        "cols": ("DATO", "POSTERINGSTEKST", "BELØB DKK", "TJEK"),
        "rows": [
            ("03.11.2026", "København Design", "+46.250,00", "OK"),
            ("06.11.2026", "Skattestyrelsen", "-19.500,00", "OK"),
            ("10.11.2026", "Kontorleje Aarhus", "-14.280,75", "OK"),
            ("19.11.2026", "Odense Teknik A/S", "+31.800,00", "OK"),
            ("25.11.2026", "Lønoverførsel", "-9.450,00", "PASS"),
        ],
        "ledger_h": "Danske Bank & Nordea: Afstemte DKK-posteringer",
        "ledger_sub": "Primo saldo 112.400,00 DKK + Ind − Ud = Ultimo 144.454,25 DKK",
        "reconcile_h": "GDPR Lokal Behandling & Bogføringsloven (5 år)",
        "reconcile_steps": [
            ("01 · 0 Bytes Upload", "Al PDF-udtrækning kører lokalt i browserens hukommelse"),
            ("02 · IBAN-Skjold", "DK50 0040 **** **** 43 maskeres lokalt før valgfri AI-hjælp"),
            ("03 · BFL 5 år", "Gem altid bankens originale PDF-kontoudtog i 5 år efter regnskabsåret"),
        ],
        "export_h": "Klar til e-conomic, Dinero, Billy & dansk Excel",
        "exports": [
            ("Excel (.xlsx) DKK", "Danske kommatal og fejlfri æ, ø og å i rigtige numeriske kolonner"),
            ("CSV UTF-8 BOM", "Hurtig indlæsning og bankafstemning i e-conomic, Dinero & Billy"),
            ("SWIFT MT940 (.sta)", "Standardiseret bankudtog til Uniconta, Business Central og ERP"),
        ],
    },
    {
        "locale": "fi",
        "slug": "tiliote-pdf-exceliksi",
        "country": "SUOMI · EUR",
        "law": "GDPR · Kirjanpitolaki 6 v",
        "format_badge": "EXCEL · PROCOUNTOR / NETVISOR",
        "currency": "EUR",
        "primary": (2, 132, 199),
        "secondary": (6, 95, 70),
        "soft": (232, 246, 254),
        "og_title": "Tiliote PDF → Excel (EUR)",
        "og_sub": "OP & Nordea 100 % paikallisesti selaimessa — GDPR & Procountor/Netvisor.",
        "pill": "0 TAVUA LÄHETETTY · GDPR",
        "bank_header": "OP Yrityspankki · Tiliote 2026/11",
        "audit_title": "SALDOTÄSMÄYTYS · Δ 0,00 EUR",
        "reconciled_tag": "TÄSMÄÄ",
        "cols": ("PÄIVÄYS", "MAKSUNSAAJA", "SUMMA EUR", "TILA"),
        "rows": [
            ("03.11.2026", "Helsinki Studio Oy", "+5.820,00", "OK"),
            ("06.11.2026", "Verohallinto ALV", "-2.140,00", "OK"),
            ("10.11.2026", "Toimistovuokra", "-1.695,30", "OK"),
            ("19.11.2026", "Tampere Tech Oy", "+4.340,00", "OK"),
            ("25.11.2026", "Elisa Yritysliitt.", "-312,50", "PASS"),
        ],
        "ledger_h": "OP & Nordea: Jäsennelty tilitapahtumataulukko (EUR)",
        "ledger_sub": "Alkusaldo 18.640,50 EUR + Panot − Otot = Loppusaldo 24.387,00 EUR",
        "reconcile_h": "GDPR Paikallinen Suojaus & Kirjanpitolaki (6 v)",
        "reconcile_steps": [
            ("01 · Selaimen RAM", "PDF-purku suoritetaan 100 % paikallisesti ilman palvelinlatausta"),
            ("02 · IBAN-Peitto", "FI21 1234 **** **** 85 peitetään paikallisesti ennen tekoälyehdotusta"),
            ("03 · KPL 2:10 §", "Säilytä pankin alkuperäinen PDF-tiliote vähintään 6 vuotta"),
        ],
        "export_h": "Valmiit tiedostot Procountoriin, Netvisoriin & Exceliin",
        "exports": [
            ("Excel (.xlsx) EUR", "Oikeat ääkköset (ä, ö) ja pilkkudesimaalit puhtaina lukuina"),
            ("CSV UTF-8 BOM", "Vaivaton täsmäytys Procountor-, Netvisor- ja Fennoa-työnkulkuihin"),
            ("SWIFT MT940 (.sta)", "Kansainvälinen tilioteformaatti taloushallinnon järjestelmiin"),
        ],
    },
]


def render_og_png(spec: dict, out_path: Path, seed_suffix: str = "og"):
    W, H = 1200, 630
    seed = hashlib.sha256(f"{spec['locale']}-{spec['slug']}-{seed_suffix}".encode("utf-8")).digest()
    img = Image.new("RGB", (W, H), BG_LIGHT)
    draw = ImageDraw.Draw(img)
    primary = spec["primary"]
    secondary = spec["secondary"]
    soft = spec["soft"]

    draw_grid_bg(draw, W, H, seed, primary)
    draw_vault_header(draw, W, primary, secondary, spec["pill"])

    lx = 46
    top_badge_txt = f"{spec['country']}  ·  {spec['law']}"
    tb_w = min(540, int(draw.textlength(top_badge_txt, font=F_BADGE)) + 34)
    draw.rounded_rectangle([(lx, 102), (lx + tb_w, 138)], radius=18, fill=soft, outline=primary, width=2)
    draw.text((lx + 16, 109), top_badge_txt, fill=primary, font=F_BADGE)

    ty = 158
    for line in wrap_text(draw, spec["og_title"], F_H1, 535, 3):
        draw.text((lx, ty), line, fill=INK_DARK, font=F_H1)
        ty += 48

    sy = ty + 14
    for line in wrap_text(draw, spec["og_sub"], F_SUB, 535, 3):
        draw.text((lx, sy), line, fill=INK_MUTED, font=F_SUB)
        sy += 30

    by = 478
    fb_w = min(320, int(draw.textlength(spec["format_badge"], font=F_BADGE)) + 34)
    draw.rounded_rectangle([(lx, by), (lx + fb_w, by + 48)], radius=10, fill=primary)
    draw.text((lx + 16, by + 13), spec["format_badge"], fill=WHITE, font=F_BADGE)

    curr_txt = f"{spec['currency']} · Δ 0,00 OK"
    cw = int(draw.textlength(curr_txt, font=F_BADGE)) + 32
    draw.rounded_rectangle([(lx + fb_w + 14, by), (lx + fb_w + 14 + cw, by + 48)], radius=10, fill=EMERALD_SOFT, outline=EMERALD, width=2)
    draw.text((lx + fb_w + 30, by + 13), curr_txt, fill=EMERALD, font=F_BADGE)

    draw.text((lx, 552), f"{spec['law']}  ·  ID #{seed[3]:02X}{seed[4]:02X}", fill=INK_MUTED, font=F_SMALL)

    # Right column verified ledger card
    cx1, cy1, cx2, cy2 = 620, 100, 1156, 580
    draw.rounded_rectangle([(cx1, cy1), (cx2, cy2)], radius=16, fill=WHITE, outline=BORDER, width=2)
    draw.rounded_rectangle([(cx1, cy1), (cx2, cy1 + 56)], radius=16, fill=soft)
    draw.rectangle([(cx1, cy1 + 36), (cx2, cy1 + 56)], fill=soft)
    draw.line([(cx1, cy1 + 56), (cx2, cy1 + 56)], fill=BORDER, width=2)
    draw.text((cx1 + 18, cy1 + 17), spec["audit_title"], fill=primary, font=F_BADGE)

    tw = int(draw.textlength(spec["reconciled_tag"], font=F_TINY)) + 24
    draw.rounded_rectangle([(cx2 - tw - 14, cy1 + 14), (cx2 - 14, cy1 + 42)], radius=12, fill=EMERALD)
    draw.text((cx2 - tw - 2, cy1 + 19), spec["reconciled_tag"], fill=WHITE, font=F_TINY)

    ry = cy1 + 72
    c0, c1, c2, c3 = spec["cols"]
    draw.text((cx1 + 16, ry), c0, fill=INK_MUTED, font=F_TINY)
    draw.text((cx1 + 122, ry), c1, fill=INK_MUTED, font=F_TINY)
    draw.text((cx1 + 324, ry), c2, fill=INK_MUTED, font=F_TINY)
    draw.text((cx1 + 448, ry), c3, fill=INK_MUTED, font=F_TINY)
    draw.line([(cx1 + 12, ry + 24), (cx2 - 12, ry + 24)], fill=BORDER, width=1)

    ry += 36
    for idx, (dt, desc, amt, st) in enumerate(spec["rows"]):
        if idx % 2 == 1:
            draw.rectangle([(cx1 + 10, ry - 5), (cx2 - 10, ry + 35)], fill=(247, 250, 248))
        draw.text((cx1 + 16, ry + 4), dt[:10], fill=INK_DARK, font=F_SMALL)
        draw.text((cx1 + 122, ry + 4), desc[:18], fill=INK_DARK, font=F_SMALL)
        acol = EMERALD if amt.startswith("+") else INK_DARK
        draw.text((cx1 + 318, ry + 4), amt[:11], fill=acol, font=F_MONO)
        draw.rounded_rectangle([(cx1 + 446, ry), (cx2 - 16, ry + 28)], radius=10, fill=EMERALD_SOFT)
        draw.text((cx1 + 458, ry + 5), st, fill=EMERALD, font=F_TINY)
        ry += 48

    sy_foot = cy2 - 74
    draw.line([(cx1 + 12, sy_foot - 10), (cx2 - 12, sy_foot - 10)], fill=BORDER, width=2)
    draw.text((cx1 + 18, sy_foot), spec["bank_header"][:44], fill=INK_DARK, font=F_BODY)
    draw.text((cx1 + 18, sy_foot + 28), f"LOCAL PDFJS-DIST  ·  {spec['format_badge']}", fill=INK_MUTED, font=F_SMALL)

    # Right edge unique accent bar
    bar_h = 90 + (seed[5] % 160)
    bar_y = 110 + (seed[6] % 220)
    draw.rectangle([(W - 10, bar_y), (W, bar_y + bar_h)], fill=secondary)

    img.save(out_path, format="PNG", optimize=True)


def render_walkthrough_ledger(spec: dict, out_path: Path):
    W, H = 1200, 750
    seed = hashlib.sha256(f"{spec['locale']}-ledger".encode("utf-8")).digest()
    img = Image.new("RGB", (W, H), BG_LIGHT)
    draw = ImageDraw.Draw(img)
    primary, secondary, soft = spec["primary"], spec["secondary"], spec["soft"]

    draw_grid_bg(draw, W, H, seed, primary)
    draw_vault_header(draw, W, primary, secondary, f"01 · {spec['country']}")

    draw.text((48, 98), spec["ledger_h"], fill=INK_DARK, font=F_H2)
    draw.text((48, 142), spec["ledger_sub"], fill=INK_MUTED, font=F_BODY)

    # Full-width Ledger Table Card
    x1, y1, x2, y2 = 48, 188, 1152, 688
    draw.rounded_rectangle([(x1, y1), (x2, y2)], radius=18, fill=WHITE, outline=BORDER, width=2)
    draw.rounded_rectangle([(x1, y1), (x2, y1 + 60)], radius=18, fill=INK_DARK)
    draw.rectangle([(x1, y1 + 40), (x2, y1 + 60)], fill=INK_DARK)
    draw.text((x1 + 24, y1 + 18), spec["bank_header"], fill=WHITE, font=F_BODY)
    at_w = int(draw.textlength(spec["audit_title"], font=F_TINY)) + 32
    draw.rounded_rectangle([(x2 - at_w - 20, y1 + 14), (x2 - 20, y1 + 46)], radius=14, fill=EMERALD)
    draw.text((x2 - at_w - 4, y1 + 20), spec["audit_title"], fill=WHITE, font=F_TINY)

    ry = y1 + 80
    c0, c1, c2, c3 = spec["cols"]
    draw.text((x1 + 26, ry), c0, fill=INK_MUTED, font=F_BADGE)
    draw.text((x1 + 200, ry), c1, fill=INK_MUTED, font=F_BADGE)
    draw.text((x1 + 690, ry), c2, fill=INK_MUTED, font=F_BADGE)
    draw.text((x1 + 920, ry), c3, fill=INK_MUTED, font=F_BADGE)
    draw.line([(x1 + 20, ry + 30), (x2 - 20, ry + 30)], fill=BORDER, width=2)

    ry += 46
    for idx, (dt, desc, amt, st) in enumerate(spec["rows"]):
        if idx % 2 == 1:
            draw.rectangle([(x1 + 16, ry - 8), (x2 - 16, ry + 48)], fill=soft)
        draw.text((x1 + 26, ry + 6), dt, fill=INK_DARK, font=F_BODY)
        draw.text((x1 + 200, ry + 6), desc, fill=INK_DARK, font=F_BODY)
        acol = EMERALD if amt.startswith("+") else INK_DARK
        draw.text((x1 + 690, ry + 6), f"{amt} {spec['currency']}", fill=acol, font=F_MONO)
        draw.rounded_rectangle([(x1 + 920, ry + 2), (x1 + 1045, ry + 36)], radius=12, fill=EMERALD_SOFT, outline=EMERALD, width=1)
        draw.text((x1 + 946, ry + 8), f"✓ {st}", fill=EMERALD, font=F_SMALL)
        ry += 66

    # Bottom footer inside card
    draw.line([(x1 + 20, y2 - 64), (x2 - 20, y2 - 64)], fill=BORDER, width=2)
    draw.text((x1 + 26, y2 - 46), f"{spec['reconciled_tag']} · {spec['law']} · {spec['format_badge']}", fill=primary, font=F_BADGE)
    draw.text((48, 706), f"LocalBankPDF Client-Side Table Proof · {spec['locale'].upper()} #{seed[2]:02X}{seed[3]:02X}", fill=INK_MUTED, font=F_SMALL)

    img.save(out_path, format="WEBP", quality=90, method=6)


def render_walkthrough_reconcile(spec: dict, out_path: Path):
    W, H = 1200, 750
    seed = hashlib.sha256(f"{spec['locale']}-reconcile".encode("utf-8")).digest()
    img = Image.new("RGB", (W, H), (14, 23, 19))
    draw = ImageDraw.Draw(img)
    primary, secondary, soft = spec["primary"], spec["secondary"], spec["soft"]

    # Subtle dark vault grid
    step = 48 + (seed[0] % 14)
    for x in range(0, W, step):
        draw.line([(x, 72), (x, H)], fill=(23, 36, 30), width=1)
    for y in range(72, H, step):
        draw.line([(0, y), (W, y)], fill=(23, 36, 30), width=1)

    draw_vault_header(draw, W, primary, secondary, f"02 · {spec['law']}")

    draw.text((48, 102), spec["reconcile_h"], fill=WHITE, font=F_H2)
    draw.text((48, 146), f"{spec['country']}  ·  {spec['pill']}", fill=(167, 243, 208), font=F_BODY)

    # 3 architectural step cards
    cy = 206
    for idx, (st_title, st_desc) in enumerate(spec["reconcile_steps"]):
        draw.rounded_rectangle([(48, cy), (1152, cy + 126)], radius=16, fill=(22, 35, 29), outline=primary if idx == 0 else (55, 78, 68), width=2)
        draw.rounded_rectangle([(72, cy + 26), (296, cy + 68)], radius=10, fill=primary if idx != 1 else secondary)
        draw.text((88, cy + 36), st_title, fill=WHITE, font=F_BADGE)
        draw.text((322, cy + 34), st_desc, fill=WHITE, font=F_BODY)
        draw.text((322, cy + 72), f"{spec['reconciled_tag']} · {spec['audit_title']}", fill=(110, 231, 183), font=F_SMALL)
        cy += 150

    # Bottom status banner
    draw.rounded_rectangle([(48, 660), (1152, 714)], radius=12, fill=EMERALD)
    draw.text((74, 676), f"✓  {spec['pill']}  ·  {spec['audit_title']}  ·  localbankpdf.org/{spec['locale']}/{spec['slug']}", fill=WHITE, font=F_BADGE)

    img.save(out_path, format="WEBP", quality=90, method=6)


def render_walkthrough_export(spec: dict, out_path: Path):
    W, H = 1200, 750
    seed = hashlib.sha256(f"{spec['locale']}-export".encode("utf-8")).digest()
    img = Image.new("RGB", (W, H), BG_LIGHT)
    draw = ImageDraw.Draw(img)
    primary, secondary, soft = spec["primary"], spec["secondary"], spec["soft"]

    draw_grid_bg(draw, W, H, seed, primary)
    draw_vault_header(draw, W, primary, secondary, f"03 · {spec['format_badge']}")

    draw.text((48, 98), spec["export_h"], fill=INK_DARK, font=F_H2)
    draw.text((48, 142), f"{spec['country']} · {spec['law']} · {spec['audit_title']}", fill=INK_MUTED, font=F_BODY)

    # 3 Column Export Cards
    card_w = 348
    gap = 30
    sx = 48
    for idx, (ex_title, ex_desc) in enumerate(spec["exports"]):
        x1 = sx + idx * (card_w + gap)
        x2 = x1 + card_w
        y1, y2 = 196, 560
        draw.rounded_rectangle([(x1, y1), (x2, y2)], radius=18, fill=WHITE, outline=primary if idx == 0 else BORDER, width=3 if idx == 0 else 2)
        draw.rounded_rectangle([(x1, y1), (x2, y1 + 66)], radius=18, fill=primary if idx == 0 else soft)
        draw.rectangle([(x1, y1 + 42), (x2, y1 + 66)], fill=primary if idx == 0 else soft)
        draw.text((x1 + 20, y1 + 20), ex_title, fill=WHITE if idx == 0 else primary, font=F_BODY)

        ty = y1 + 92
        for line in wrap_text(draw, ex_desc, F_BODY, card_w - 40, 5):
            draw.text((x1 + 20, ty), line, fill=INK_DARK, font=F_BODY)
            ty += 28

        # Mini schema preview box
        draw.rounded_rectangle([(x1 + 18, y2 - 118), (x2 - 18, y2 - 22)], radius=10, fill=(247, 250, 248), outline=BORDER, width=1)
        draw.text((x1 + 30, y2 - 102), f"FORMAT 0{idx + 1} · {spec['currency']}", fill=primary, font=F_TINY)
        r0 = spec["rows"][idx % len(spec["rows"])]
        draw.text((x1 + 30, y2 - 74), f"{r0[0]} | {r0[2]}", fill=INK_DARK, font=F_MONO)
        draw.text((x1 + 30, y2 - 48), f"STATUS: {spec['reconciled_tag']} (0,00)", fill=EMERALD, font=F_TINY)

    # Bottom verification bar
    draw.rounded_rectangle([(48, 596), (1152, 694)], radius=16, fill=INK_DARK)
    draw.text((76, 616), f"{spec['reconciled_tag']}  ·  {spec['format_badge']}", fill=(110, 231, 183), font=F_BADGE)
    draw.text((76, 648), f"{spec['bank_header']}  ·  {spec['ledger_sub']}", fill=WHITE, font=F_SMALL)
    draw.text((48, 710), f"LocalBankPDF Native Export Schema · {spec['locale'].upper()} #{seed[4]:02X}{seed[5]:02X}", fill=INK_MUTED, font=F_SMALL)

    img.save(out_path, format="WEBP", quality=90, method=6)


def main():
    eu_files: list[Path] = []
    locale_og_files: list[Path] = []

    for spec in EU_SPECS:
        key = f"{spec['locale']}-{spec['slug']}"

        # 1) 1200x630 PNG OG image for the localized inner page
        og_path = OG_EU_DIR / f"{key}.png"
        render_og_png(spec, og_path, seed_suffix="eu-inner-og")
        eu_files.append(og_path)

        # 2) 3 unique 1200x750 WebP walkthrough visuals
        vis_dir = IMG_EU_DIR / key
        vis_dir.mkdir(parents=True, exist_ok=True)
        p_ledger = vis_dir / "ledger.webp"
        p_reconcile = vis_dir / "reconcile.webp"
        p_export = vis_dir / "export.webp"
        render_walkthrough_ledger(spec, p_ledger)
        render_walkthrough_reconcile(spec, p_reconcile)
        render_walkthrough_export(spec, p_export)
        eu_files.extend([p_ledger, p_reconcile, p_export])

        # 3) Also generate missing locale homepage OG PNGs for the 7 new locales
        if spec["locale"] in {"pl", "nl", "it", "sv", "nb", "da", "fi"}:
            loc_og_path = OG_DIR / f"locale-{spec['locale']}.png"
            home_spec = dict(spec)
            home_spec["og_title"] = f"LocalBankPDF {spec['country'].split('·')[0].strip()}"
            render_og_png(home_spec, loc_og_path, seed_suffix="locale-homepage-og")
            locale_og_files.append(loc_og_path)

    # Verify exact dimensions & 100% unique SHA-256 across all 40 EU assets + 7 locale OGs + existing OGs
    seen_hashes: dict[str, Path] = {}
    for f in eu_files:
        data = f.read_bytes()
        h = hashlib.sha256(data).hexdigest()
        with Image.open(f) as im:
            if f.suffix == ".png":
                assert im.size == (1200, 630), f"Expected 1200x630 PNG, got {im.size} for {f}"
            else:
                assert im.size == (1200, 750), f"Expected 1200x750 WebP, got {im.size} for {f}"
        if h in seen_hashes:
            raise SystemExit(f"DUPLICATE HASH: {f} == {seen_hashes[h]}")
        seen_hashes[h] = f

    for f in locale_og_files:
        data = f.read_bytes()
        h = hashlib.sha256(data).hexdigest()
        with Image.open(f) as im:
            assert im.size == (1200, 630), f"Expected 1200x630 PNG, got {im.size} for {f}"
        if h in seen_hashes:
            raise SystemExit(f"DUPLICATE HASH: {f} == {seen_hashes[h]}")
        seen_hashes[h] = f

    print(f"Verified {len(eu_files)}/40 unique EU & Nordic converter assets (10 PNG 1200x630 + 30 WebP 1200x750).")
    print(f"Verified {len(locale_og_files)}/7 unique new locale homepage OG PNGs (1200x630).")
    print(f"Total unique SHA-256 hashes generated: {len(seen_hashes)}/{len(eu_files) + len(locale_og_files)}.")


if __name__ == "__main__":
    main()
