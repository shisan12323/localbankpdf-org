#!/usr/bin/env python3
"""
Generate 100% unique 1200x630 original PNGs for LocalBankPDF (localbankpdf.org).
Swiss Vault Emerald (#047857) & High-Contrast Charcoal (#111815) + Alabaster (#f4f7f5) + Amber (#d97706).
Verifies 100% unique SHA-256 hashes across all generated images.
"""

import hashlib
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OG_DIR = ROOT / "public" / "og"
CONV_DIR = OG_DIR / "converters"
OG_DIR.mkdir(parents=True, exist_ok=True)
CONV_DIR.mkdir(parents=True, exist_ok=True)

WIDTH, HEIGHT = 1200, 630

BG_ALABASTER = (244, 247, 245)
INK_CHARCOAL = (17, 24, 21)
INK_MUTED = (69, 83, 77)
EMERALD = (4, 120, 87)
EMERALD_DARK = (6, 95, 70)
EMERALD_SOFT = (230, 244, 238)
AMBER = (217, 119, 6)
AMBER_SOFT = (254, 243, 199)
WHITE = (255, 255, 255)
BORDER = (206, 220, 213)


def load_font(size: int, bold: bool = False):
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
        "/Library/Fonts/Arial Bold.ttf" if bold else "/Library/Fonts/Arial.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size=size)
            except Exception:
                pass
    return ImageFont.load_default()


FONT_BRAND = load_font(22, bold=True)
FONT_BADGE = load_font(17, bold=True)
FONT_TITLE = load_font(42, bold=True)
FONT_SUB = load_font(22, bold=False)
FONT_MONO = load_font(18, bold=True)
FONT_SMALL = load_font(16, bold=False)


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font, max_w: int) -> list[str]:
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
    return lines[:3]


def render_card(
    out_path: Path,
    slug_seed: str,
    eyebrow: str,
    title: str,
    subtitle: str,
    currency: str,
    format_badge: str,
    sample_rows: list[tuple[str, str, str, str]],
    accent_variant: int = 0,
):
    digest = hashlib.sha256(slug_seed.encode("utf-8")).digest()
    img = Image.new("RGB", (WIDTH, HEIGHT), BG_ALABASTER)
    draw = ImageDraw.Draw(img)

    # Subtle unique geometric vault grid seeded by slug digest
    step = 44 + (digest[0] % 16)
    offset_x = digest[1] % 24
    offset_y = digest[2] % 24
    for x in range(offset_x, WIDTH, step):
        draw.line([(x, 0), (x, HEIGHT)], fill=(234, 240, 237), width=1)
    for y in range(offset_y, HEIGHT, step):
        draw.line([(0, y), (WIDTH, y)], fill=(234, 240, 237), width=1)

    # Top Obsidian Vault Bar
    draw.rectangle([(0, 0), (WIDTH, 76)], fill=INK_CHARCOAL)
    # Vault emblem
    draw.rounded_rectangle([(44, 18), (84, 58)], radius=9, fill=EMERALD)
    draw.rectangle([(52, 26), (76, 50)], outline=WHITE, width=2)
    draw.ellipse([(63, 36), (75, 48)], fill=AMBER)
    draw.text((98, 25), "LocalBankPDF  ·  localbankpdf.org", fill=WHITE, font=FONT_BRAND)

    # Zero-upload pill on right
    pill_text = "0 BYTES UPLOADED  ·  100% LOCAL"
    pw = int(draw.textlength(pill_text, font=FONT_BADGE)) + 34
    draw.rounded_rectangle([(WIDTH - pw - 44, 20), (WIDTH - 44, 56)], radius=18, fill=EMERALD_DARK)
    draw.text((WIDTH - pw - 27, 28), pill_text, fill=(209, 250, 229), font=FONT_BADGE)

    # Left Column: Eyebrow + Headline + Subtitle + Format Badges
    left_x = 52
    draw.rounded_rectangle([(left_x, 108), (left_x + 360, 144)], radius=18, fill=EMERALD_SOFT, outline=(167, 243, 208), width=2)
    draw.text((left_x + 16, 116), eyebrow[:34], fill=EMERALD_DARK, font=FONT_BADGE)

    title_lines = wrap_text(draw, title, FONT_TITLE, 540)
    ty = 166
    for line in title_lines:
        draw.text((left_x, ty), line, fill=INK_CHARCOAL, font=FONT_TITLE)
        ty += 52

    sub_lines = wrap_text(draw, subtitle, FONT_SUB, 540)
    sy = ty + 14
    for line in sub_lines[:3]:
        draw.text((left_x, sy), line, fill=INK_MUTED, font=FONT_SUB)
        sy += 32

    # Format & Currency Pills at bottom-left
    by = 485
    badge_bg = EMERALD if accent_variant % 2 == 0 else INK_CHARCOAL
    draw.rounded_rectangle([(left_x, by), (left_x + 250, by + 50)], radius=10, fill=badge_bg)
    draw.text((left_x + 18, by + 14), format_badge[:22], fill=WHITE, font=FONT_BADGE)

    draw.rounded_rectangle([(left_x + 266, by), (left_x + 410, by + 50)], radius=10, fill=AMBER_SOFT, outline=AMBER, width=2)
    draw.text((left_x + 286, by + 14), f"{currency} · 0.00 OK", fill=(146, 64, 14), font=FONT_BADGE)

    # Unique micro-fingerprint bar at bottom-left
    draw.text((left_x, 558), f"DSGVO / GDPR Local Engine  ·  Preset #{digest[3]:02X}{digest[4]:02X}", fill=INK_MUTED, font=FONT_SMALL)

    # Right Column: Bespoke Verified Ledger Card
    card_x1, card_y1, card_x2, card_y2 = 626, 106, 1152, 578
    draw.rounded_rectangle([(card_x1, card_y1), (card_x2, card_y2)], radius=16, fill=WHITE, outline=BORDER, width=2)

    # Card header bar
    draw.rounded_rectangle([(card_x1, card_y1), (card_x2, card_y1 + 56)], radius=16, fill=EMERALD_SOFT)
    draw.rectangle([(card_x1, card_y1 + 36), (card_x2, card_y1 + 56)], fill=EMERALD_SOFT)
    draw.line([(card_x1, card_y1 + 56), (card_x2, card_y1 + 56)], fill=BORDER, width=2)
    draw.text((card_x1 + 20, card_y1 + 17), "RUNNING-BALANCE AUDIT", fill=EMERALD_DARK, font=FONT_BADGE)
    draw.rounded_rectangle([(card_x2 - 156, card_y1 + 12), (card_x2 - 16, card_y1 + 44)], radius=14, fill=EMERALD)
    draw.text((card_x2 - 142, card_y1 + 18), "RECONCILED", fill=WHITE, font=FONT_SMALL)

    # Table column header
    row_y = card_y1 + 72
    draw.text((card_x1 + 18, row_y), "DATE", fill=INK_MUTED, font=FONT_SMALL)
    draw.text((card_x1 + 128, row_y), "ENTRY", fill=INK_MUTED, font=FONT_SMALL)
    draw.text((card_x1 + 322, row_y), "AMOUNT", fill=INK_MUTED, font=FONT_SMALL)
    draw.text((card_x1 + 432, row_y), "CHECK", fill=INK_MUTED, font=FONT_SMALL)
    draw.line([(card_x1 + 14, row_y + 26), (card_x2 - 14, row_y + 26)], fill=BORDER, width=1)

    row_y += 38
    for idx, (dt, desc, amt, chk) in enumerate(sample_rows[:5]):
        if idx % 2 == 1:
            draw.rectangle([(card_x1 + 10, row_y - 6), (card_x2 - 10, row_y + 34)], fill=(248, 251, 249))
        draw.text((card_x1 + 18, row_y + 4), dt[:10], fill=INK_CHARCOAL, font=FONT_SMALL)
        draw.text((card_x1 + 128, row_y + 4), desc[:17], fill=INK_CHARCOAL, font=FONT_SMALL)
        amt_color = EMERALD_DARK if amt.startswith("+") else INK_CHARCOAL
        draw.text((card_x1 + 318, row_y + 4), amt[:11], fill=amt_color, font=FONT_MONO)
        draw.rounded_rectangle([(card_x1 + 432, row_y), (card_x2 - 18, row_y + 28)], radius=12, fill=EMERALD_SOFT)
        draw.text((card_x1 + 444, row_y + 4), chk, fill=EMERALD_DARK, font=FONT_SMALL)
        row_y += 48

    # Bottom summary bar inside card
    sum_y = card_y2 - 76
    draw.line([(card_x1 + 14, sum_y - 12), (card_x2 - 14, sum_y - 12)], fill=BORDER, width=2)
    draw.text((card_x1 + 20, sum_y), "DISCREPANCY: 0.00 " + currency, fill=EMERALD_DARK, font=FONT_MONO)
    draw.text((card_x1 + 20, sum_y + 30), f"OUTPUT: {format_badge}  ·  CLIENT-SIDE VERIFIED", fill=INK_MUTED, font=FONT_SMALL)

    # Unique accent stripe along right edge
    stripe_h = 80 + (digest[5] % 180)
    stripe_y = 120 + (digest[6] % 220)
    draw.rectangle([(WIDTH - 10, stripe_y), (WIDTH, stripe_y + stripe_h)], fill=AMBER if accent_variant % 3 == 0 else EMERALD)

    img.save(out_path, format="PNG", optimize=True)


CORE_PAGES = [
    ("home.png", "home", "ZERO-UPLOAD BANK PDF ENGINE", "Bank Statement PDF to Excel, CSV & DATEV", "100% in-browser local parsing with automatic running-balance verification.", "MULTI", "XLSX · CSV · QBO", [
        ("2026-11-02", "SEPA Credit", "+4,820.00", "OK"),
        ("2026-11-05", "Cloud Hosting", "-642.35", "OK"),
        ("2026-11-08", "Office Lease", "-1,850.00", "OK"),
        ("2026-11-15", "Client Invoice", "+2,950.00", "OK"),
        ("2026-11-28", "Closing Audit", "0.00", "PASS"),
    ]),
    ("pricing.png", "pricing", "ONE-TIME CREDIT PACKS", "Pay Once. Zero Subscriptions.", "Starter $9 (50 pages) · Bookkeeper $24 (200 pages) · CPA Firm $59 (750 pages).", "USD", "NO SUBSCRIPTION", [
        ("FREE TIER", "First 15 Rows", "$0.00", "FREE"),
        ("STARTER", "50 PDF Pages", "$9.00", "1-TIME"),
        ("BOOKKEEP", "200 PDF Pages", "$24.00", "POPULAR"),
        ("CPA FIRM", "750 PDF Pages", "$59.00", "VALUE"),
        ("EXPIRY", "Never Expires", "0.00", "VALID"),
    ]),
    ("about.png", "about", "ZERO-UPLOAD ARCHITECTURE", "DSGVO & GDPR Local Security", "PDF coordinate extraction runs inside your browser tab so sensitive IBANs stay private.", "GDPR", "0 BYTES SENT", [
        ("PDF LAYER", "Local Memory", "0 B Net", "SAFE"),
        ("IBAN/ACCT", "Never Uploaded", "Local", "SAFE"),
        ("MATH CHK", "Row-by-Row", "0.00", "PASS"),
        ("EXPORTS", "10 Formats", "Native", "READY"),
        ("ARCHIVE", "Opt-In Only", "R2 Vault", "CTRL"),
    ]),
    ("contact.png", "contact", "DIRECT ENGINEERING DESK", "Contact LocalBankPDF Support", "Reach support@localbankpdf.org for bank presets, accounting schemas, and receipts.", "SLA", "SUPPORT DESK", [
        ("EMAIL", "support@", "1 Day", "OPEN"),
        ("PRESETS", "28 Global Banks", "Custom", "READY"),
        ("SCHEMAS", "DATEV/FEC/QBO", "Verified", "READY"),
        ("BILLING", "Credit Packs", "Receipts", "READY"),
        ("PRIVACY", "Redact Samples", "Strict", "SAFE"),
    ]),
    ("privacy.png", "privacy", "DATA MINIMIZATION POLICY", "LocalBankPDF Privacy Policy", "Zero server upload of raw bank statement PDFs. Full DSGVO, GDPR, and LGPD transparency.", "GDPR", "PRIVACY FIRST", [
        ("RAW PDFS", "Browser Only", "0 Bytes", "LOCAL"),
        ("PASSWORDS", "PBKDF2-SHA256", "Hashed", "SAFE"),
        ("COOKIES", "lb_session", "HttpOnly", "MIN"),
        ("TRACKERS", "Zero Ad Pixels", "None", "CLEAN"),
        ("DELETION", "On Request", "Full", "RIGHTS"),
    ]),
    ("terms.png", "terms", "SERVICE TERMS", "LocalBankPDF Terms of Service", "Clear terms for local PDF bank statement conversion and non-expiring page credit packs.", "LEGAL", "TERMS OF USE", [
        ("FREE USE", "15 Rows / File", "$0.00", "OPEN"),
        ("CREDITS", "No Expiration", "1-Time", "FAIR"),
        ("FORMATS", "10 Ledgers", "Included", "ALL"),
        ("AUDIT", "User Review", "0.00", "CHECK"),
        ("SUPPORT", "Direct Email", "Active", "READY"),
    ]),
    ("refund-policy.png", "refund-policy", "14-DAY FAIR REFUND", "LocalBankPDF Refund Policy", "Test 15 rows free first. Full 14-day refund on unused credit packs or parsing defects.", "14-DAY", "FAIR REFUND", [
        ("TRY FIRST", "15 Free Rows", "$0.00", "FREE"),
        ("WINDOW", "14 Days Full", "100%", "FAIR"),
        ("DEFECTS", "Full Credit", "100%", "FAIR"),
        ("PROCESS", "5 Bus. Days", "Direct", "FAST"),
        ("CONTACT", "Order Ref ID", "Email", "OPEN"),
    ]),
    ("cookie-policy.png", "cookie-policy", "STRICTLY NECESSARY COOKIE", "LocalBankPDF Cookie Policy", "Single HMAC-SHA256 signed HttpOnly session cookie with zero third-party ad trackers.", "CLEAN", "1 COOKIE ONLY", [
        ("SESSION", "lb_session", "HttpOnly", "AUTH"),
        ("SIGNING", "HMAC-SHA256", "Secure", "SAFE"),
        ("AD PIXEL", "Zero Trackers", "Blocked", "NONE"),
        ("SIGN OUT", "Instant Clear", "0 Left", "CLEAN"),
        ("LOCAL PDF", "Zero Upload", "0 Bytes", "SAFE"),
    ]),
    ("locale-de.png", "locale-de", "DEUTSCH · DSGVO-KONFORM", "Kontoauszug PDF zu DATEV & Excel", "100 % lokal im Browser: Sparkasse, Deutsche Bank, Commerzbank, ING & N26 mit Saldenprüfung.", "EUR", "DATEV · MT940", [
        ("02.11.2026", "SEPA Gutschrift", "+4.820,00", "OK"),
        ("04.11.2026", "AWS Hosting", "-642,35", "OK"),
        ("07.11.2026", "Buero Miete", "-1.850,00", "OK"),
        ("15.11.2026", "Design AG", "+2.950,00", "OK"),
        ("30.11.2026", "Neuer Saldo", "0,00", "PASS"),
    ]),
    ("locale-fr.png", "locale-fr", "FRANCAIS · CONFORME RGPD", "Releve Bancaire PDF en Excel & FEC", "Conversion locale BNP Paribas, Societe Generale et Credit Agricole avec controle du solde.", "EUR", "FEC · EXCEL", [
        ("03/11/2026", "VIR SEPA Recu", "+6.400,00", "OK"),
        ("06/11/2026", "PRLV URSSAF", "-2.185,50", "OK"),
        ("10/11/2026", "CB SNCF Pro", "-134,00", "OK"),
        ("18/11/2026", "Maison Verne", "+3.750,00", "OK"),
        ("30/11/2026", "Solde Verifie", "0,00", "PASS"),
    ]),
    ("locale-ja.png", "locale-ja", "JAPAN · 0 BYTES UPLOADED", "Japan Bank PDF to freee & Yayoi", "Local browser parser for MUFG and SMBC statements with automatic JPY balance checks.", "JPY", "FREEE · YAYOI", [
        ("2026/11/02", "Furikomi Tech", "+660,000", "OK"),
        ("2026/11/05", "NTT Comms", "-24,800", "OK"),
        ("2026/11/10", "Shibuya Rent", "-285,000", "OK"),
        ("2026/11/14", "Osaka Studio", "+440,000", "OK"),
        ("2026/11/30", "JPY Audit", "0", "PASS"),
    ]),
    ("locale-es.png", "locale-es", "ESPANOL · 0 BYTES SUBIDOS", "Extractos PDF a Excel, CSV y OFX", "Procesamiento 100 % local en navegador con verificacion matematica de saldo acumulado.", "EUR", "XLSX · OFX 2.2", [
        ("03/11/2026", "Abono Cliente", "+5.400,00", "OK"),
        ("07/11/2026", "Alquiler Ofic.", "-1.250,00", "OK"),
        ("12/11/2026", "Servicio Cloud", "-245,50", "OK"),
        ("19/11/2026", "Factura 2026", "+3.100,00", "OK"),
        ("30/11/2026", "Saldo Final", "0,00", "PASS"),
    ]),
    ("locale-pt.png", "locale-pt", "PORTUGUES · LGPD LOCAL", "Extrato PDF para Excel, CSV e OFX", "Itau, Bradesco e Nubank convertidos localmente no navegador com conferencia de saldo.", "BRL", "OFX 2.2 · XLSX", [
        ("03/11/2026", "PIX Recebido", "+14.500,00", "OK"),
        ("06/11/2026", "Boleto Enel", "-892,40", "OK"),
        ("10/11/2026", "PIX Folha", "-9.840,00", "OK"),
        ("14/11/2026", "TED Cliente", "+8.250,00", "OK"),
        ("30/11/2026", "Saldo Final", "0,00", "PASS"),
    ]),
]

CONVERTER_SPECS = [
    ("bank-statement-pdf-to-excel", "Global Multi-Bank", "Bank Statement PDF to Excel (.xlsx)", "USD", "EXCEL XLSX", "Worldwide · Native Numeric Columns"),
    ("pdf-to-datev-extf-converter", "DATEV EXTF", "PDF to DATEV EXTF Buchungsstapel", "EUR", "DATEV EXTF", "Germany · Soll/Haben & Semicolon CSV"),
    ("pdf-to-mt940-sta-converter", "SWIFT MT940", "Bank Statement PDF to MT940 (.sta)", "EUR", "MT940 .STA", "EU & DACH · Tags :20: :60F: :61: :62F:"),
    ("pdf-to-french-fec-converter", "DGFiP French FEC", "Bank Statement PDF to French FEC", "EUR", "FRENCH FEC", "France · 18-Column Pipe-Delimited Journal"),
    ("pdf-to-freee-yayoi-csv", "freee & Yayoi", "Bank PDF to freee & Yayoi CSV", "JPY", "FREEE · YAYOI", "Japan · UTF-8 BOM Accounting Export"),
    ("pdf-to-ofx-brazil-converter", "OFX 2.2 Ledger", "Extrato PDF to OFX 2.2 Converter", "BRL", "OFX 2.2 XML", "Brazil & Global · Conta Azul / Omie"),
    ("pdf-to-quickbooks-qbo-csv", "QuickBooks QBO", "PDF to QuickBooks QBO & CSV", "USD", "QBO · CSV", "US & Canada · Web Connect Ready"),
    ("pdf-to-xero-bank-csv", "Xero Bank CSV", "Bank PDF to Xero Statement CSV", "GBP", "XERO CSV", "UK & Global · Exact *Date *Amount Headers"),
    ("sparkasse-kontoauszug-pdf-to-datev", "Sparkasse (DE)", "Sparkasse Kontoauszug PDF to DATEV", "EUR", "DATEV · XLSX", "Germany · Alter/Neuer Kontostand Audit"),
    ("deutsche-bank-pdf-to-excel", "Deutsche Bank", "Deutsche Bank PDF to Excel & DATEV", "EUR", "EXCEL · DATEV", "Germany · Firmenkonto Verwendungszweck"),
    ("commerzbank-pdf-to-csv", "Commerzbank", "Commerzbank PDF to CSV & MT940", "EUR", "CSV · MT940", "Germany · Verified EUR Running Balance"),
    ("n26-statement-pdf-to-csv", "N26 Business", "N26 Bank Statement PDF to CSV", "EUR", "CSV · EXCEL", "Germany & EU · Flat Merchant Ledger"),
    ("ing-diba-kontoauszug-to-excel", "ING-DiBa (DE)", "ING-DiBa Kontoauszug PDF to Excel", "EUR", "EXCEL · CSV", "Germany · Buchungstag & Valuta Parser"),
    ("bnp-paribas-releve-pdf-to-excel", "BNP Paribas", "BNP Paribas Releve PDF to Excel", "EUR", "EXCEL · FEC", "France · Ancien/Nouveau Solde Verified"),
    ("societe-generale-pdf-to-fec", "Societe Generale", "Societe Generale PDF to FEC & CSV", "EUR", "FEC · EXCEL", "France · Multi-Line Libelle Extractor"),
    ("credit-agricole-pdf-to-csv", "Credit Agricole", "Credit Agricole Releve PDF to CSV", "EUR", "CSV · FEC", "France · Comma-Decimal Normalization"),
    ("chase-bank-statement-pdf-to-excel", "Chase Bank", "Chase Statement PDF to Excel & QBO", "USD", "EXCEL · QBO", "United States · Business Complete Checking"),
    ("bank-of-america-pdf-to-csv", "Bank of America", "Bank of America PDF to CSV & QBO", "USD", "CSV · QBO", "United States · Deposits & Withdrawals"),
    ("wells-fargo-statement-to-excel", "Wells Fargo", "Wells Fargo Statement PDF to Excel", "USD", "EXCEL · CSV", "United States · Ending Daily Balance Check"),
    ("barclays-statement-pdf-to-csv", "Barclays (UK)", "Barclays Statement PDF to Xero CSV", "GBP", "XERO · CSV", "United Kingdom · Money In / Money Out"),
    ("hsbc-bank-statement-to-excel", "HSBC Business", "HSBC Statement PDF to Excel & Xero", "GBP", "EXCEL · XERO", "United Kingdom · CR/DR/BP/DD Audit"),
    ("revolut-statement-pdf-to-csv", "Revolut Business", "Revolut Statement PDF to CSV", "EUR", "CSV · XERO", "UK & EU · Multi-Currency Pocket Ledger"),
    ("wise-statement-pdf-to-excel", "Wise Business", "Wise Statement PDF to Excel & QBO", "USD", "EXCEL · QBO", "Global · Transfers & FX Fee Audit"),
    ("mufg-bank-statement-to-csv", "MUFG Bank (JP)", "MUFG Statement PDF to CSV & freee", "JPY", "CSV · FREEE", "Japan · Exact Integer JPY Reconciliation"),
    ("smbc-statement-pdf-to-freee", "SMBC Bank (JP)", "SMBC Statement PDF to freee CSV", "JPY", "FREEE · XLSX", "Japan · Web21 Statement Local Parser"),
    ("itau-extrato-pdf-to-ofx", "Itau Empresas", "Itau Extrato PDF to OFX & Excel", "BRL", "OFX 2.2 · XLSX", "Brazil · PIX, Boleto & TED Reconciled"),
    ("bradesco-extrato-pdf-to-excel", "Bradesco Empresas", "Bradesco Extrato PDF to Excel", "BRL", "EXCEL · OFX", "Brazil · Net Empresa BRL Balance Audit"),
    ("nubank-fatura-pdf-to-csv", "Nubank (BR)", "Nubank Fatura & Extrato PDF to CSV", "BRL", "CSV · OFX", "Brazil · Nubank PJ & Fatura Local Export"),
    ("pdf-to-qfx-quicken-converter", "Quicken QFX", "Bank Statement PDF to Quicken QFX", "USD", "QFX · OFX", "US & Canada · Quicken Web Connect Local"),
    ("pdf-to-qif-iif-converter", "QIF & QB IIF", "Bank Statement PDF to QIF & QB IIF", "USD", "IIF · QIF", "QuickBooks Desktop Balanced TRNS/SPL"),
    ("credit-card-statement-pdf-to-excel", "Credit Cards", "Credit Card Statement PDF to Excel", "USD", "EXCEL · CSV", "Amex · Chase · Capital One Expense Ledger"),
    ("swiss-ubs-postfinance-pdf-to-excel", "Swiss UBS CHF", "Swiss UBS & PostFinance PDF to Excel", "CHF", "EXCEL · BEXIO", "Switzerland · CHF Apostrophe Balance Audit"),
    ("pdf-to-tally-xml-converter", "TallyPrime XML", "Bank Statement PDF to Tally XML", "USD", "TALLY XML", "TallyPrime Balanced Receipt/Payment Vouchers"),
    ("uk-hmrc-mtd-bank-statement-to-excel", "UK HMRC MTD", "UK HMRC MTD Bank PDF to Excel", "GBP", "MTD CSV · XLSX", "United Kingdom · MTD ITSA April 2026 Bridging"),
    ("irs-audit-bank-statement-reconstruction", "US IRS Audit", "IRS Audit Bank PDF Reconstruction", "USD", "EXCEL · QBO", "United States · CPA 12-Month Delta 0.00 Proof"),
    ("us-schedule-c-tax-deduction-csv", "IRS Schedule C", "Bank PDF to IRS Schedule C CSV", "USD", "SCHED C · CSV", "Auto-Maps Lines 1, 8, 15, 18, 20b, 24a, 25, 27a"),
    ("canada-cra-tax-audit-bank-pdf-to-excel", "Canada CRA", "Canada Bank PDF to Excel (CRA)", "CAD", "EXCEL · QBO", "RBC · TD · BMO · Scotiabank CAD Audit Ledger"),
]


def main():
    generated_files: list[Path] = []

    for idx, (fname, seed, eyebrow, title, subtitle, curr, fmt_badge, rows) in enumerate(CORE_PAGES):
        out = OG_DIR / fname
        render_card(out, seed, eyebrow, title, subtitle, curr, fmt_badge, rows, accent_variant=idx)
        generated_files.append(out)

    for idx, (slug, bank, title, curr, fmt_badge, subtitle) in enumerate(CONVERTER_SPECS):
        out = CONV_DIR / f"{slug}.png"
        base_amt = 1200 + (idx * 317)
        rows = [
            (f"2026-11-{2 + (idx % 5):02d}", f"{bank[:11]} Inflow", f"+{base_amt:,.2f}" if curr != "JPY" else f"+{base_amt*100:,}", "OK"),
            (f"2026-11-{8 + (idx % 4):02d}", "Cloud / Vendor", f"-{240 + idx*19:,.2f}" if curr != "JPY" else f"-{(240+idx*19)*100:,}", "OK"),
            (f"2026-11-{14 + (idx % 5):02d}", "Payroll / Rent", f"-{950 + idx*45:,.2f}" if curr != "JPY" else f"-{(950+idx*45)*100:,}", "OK"),
            (f"2026-11-{20 + (idx % 4):02d}", "Client Payout", f"+{1850 + idx*111:,.2f}" if curr != "JPY" else f"+{(1850+idx*111)*100:,}", "OK"),
            ("2026-11-30", "Closing Check", "0.00" if curr != "JPY" else "0", "PASS"),
        ]
        render_card(
            out,
            slug,
            f"{bank.upper()} · ZERO-UPLOAD",
            title,
            subtitle,
            curr,
            fmt_badge,
            rows,
            accent_variant=idx + 1,
        )
        generated_files.append(out)

    # Verify 100% unique SHA-256 hashes & exact 1200x630 dimensions
    hashes: dict[str, Path] = {}
    for f in generated_files:
        data = f.read_bytes()
        h = hashlib.sha256(data).hexdigest()
        with Image.open(f) as im:
            assert im.size == (1200, 630), f"Wrong size {im.size} for {f}"
        if h in hashes:
            raise SystemExit(f"DUPLICATE HASH: {f} matches {hashes[h]}")
        hashes[h] = f

    print(f"Generated {len(generated_files)} unique 1200x630 PNGs (100% unique SHA-256 verified).")


if __name__ == "__main__":
    main()
