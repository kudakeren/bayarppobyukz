"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bolt,
  Building2,
  CheckCircle2,
  Droplets,
  FileText,
  HeartPulse,
  Landmark,
  Leaf,
  Phone,
  ReceiptText,
  Search,
  ShieldCheck,
  Smartphone,
  WalletCards,
  Wifi
} from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatRupiah } from "@/lib/utils";

const quickServices = [
  { label: "Pulsa", desc: "Telekomunikasi", href: "/dashboard/pulsa", icon: Phone },
  { label: "Paket Data", desc: "Telekomunikasi", href: "/dashboard/paket-data", icon: Smartphone },
  { label: "Token PLN", desc: "Utilitas", href: "/dashboard/pln-token", icon: Bolt },
  { label: "Tagihan PLN", desc: "Utilitas", href: "/dashboard/pln-bill", icon: ReceiptText },
  { label: "PDAM", desc: "Utilitas", href: "/dashboard/pdam", icon: Droplets },
  { label: "BPJS", desc: "Keuangan", href: "/dashboard/bpjs", icon: HeartPulse }
];

const products = [
  { title: "Top Up DANA 100K", desc: "Saldo DANA masuk ke nomor tujuan", price: 101000, tag: "E-Wallet", href: "/dashboard/ewallet", image: "/brand-logos/dana.svg", icon: WalletCards },
  { title: "Pulsa Telkomsel 50K", desc: "Pulsa reguler Telkomsel prabayar", price: 51000, tag: "Pulsa", href: "/dashboard/pulsa", image: "/brand-logos/telkomsel.svg", icon: Phone },
  { title: "Paket Data XL 10GB", desc: "Paket data XL aktif nasional", price: 65000, tag: "Data", href: "/dashboard/paket-data", image: "/brand-logos/xl.svg", icon: Smartphone },
  { title: "Paket Data Indosat 12GB", desc: "Internet Indosat untuk harian dan bulanan", price: 72000, tag: "Data", href: "/dashboard/paket-data", image: "/brand-logos/indosat.svg", icon: Smartphone },
  { title: "Pulsa AXIS 25K", desc: "Pulsa AXIS prabayar cepat masuk", price: 26000, tag: "Pulsa", href: "/dashboard/pulsa", image: "/brand-logos/axis.svg", icon: Phone },
  { title: "Pulsa Smartfren 50K", desc: "Pulsa Smartfren prabayar", price: 51000, tag: "Pulsa", href: "/dashboard/pulsa", image: "/brand-logos/smartfren.svg", icon: Phone },
  { title: "Token PLN 20K", desc: "Token listrik PLN prabayar", price: 20500, tag: "Utilitas", href: "/dashboard/pln-token", image: "/brand-logos/pln.svg", icon: Bolt },
  { title: "Tagihan PLN", desc: "Cek dan bayar tagihan listrik", price: 0, tag: "Tagihan", href: "/dashboard/pln-bill", image: "/brand-logos/pln.svg", icon: ReceiptText },
  { title: "BPJS Kesehatan", desc: "Bayar iuran peserta BPJS", price: 42500, tag: "Tagihan", href: "/dashboard/bpjs", image: "/brand-logos/bpjs.svg", icon: HeartPulse },
  { title: "PDAM Rumah Tangga", desc: "Pembayaran air berbagai wilayah", price: 0, tag: "Utilitas", href: "/dashboard/pdam", image: "/brand-logos/pdam.svg", icon: Droplets },
  { title: "Top Up GoPay 100K", desc: "Saldo GoPay masuk cepat", price: 101000, tag: "E-Wallet", href: "/dashboard/ewallet", image: "/brand-logos/gopay.svg", icon: WalletCards },
  { title: "Top Up OVO 100K", desc: "Saldo OVO untuk pembayaran harian", price: 101000, tag: "E-Wallet", href: "/dashboard/ewallet", image: "/brand-logos/ovo.svg", icon: WalletCards },
  { title: "ShopeePay 100K", desc: "Isi saldo ShopeePay harian", price: 101000, tag: "E-Wallet", href: "/dashboard/ewallet", image: "/brand-logos/shopeepay.svg", icon: WalletCards },
  { title: "Internet Rumah", desc: "Tagihan WiFi dan internet bulanan", price: 0, tag: "WiFi", href: "/dashboard/services", image: "/brand-logos/wifi.svg", icon: Wifi },
  { title: "Multi Finance", desc: "Pembayaran angsuran bulanan", price: 0, tag: "Finance", href: "/dashboard/services", image: "/brand-logos/finance.svg", icon: Landmark }
];

const promos = [
  {
    title: "Cashback tagihan bulanan",
    desc: "PLN, PDAM, BPJS, dan internet rumah makin hemat dengan cashback sampai 20%.",
    href: "/login",
    icon: ReceiptText,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Top up e-wallet instan",
    desc: "GoPay, OVO, DANA, dan ShopeePay diproses cepat kilat tanpa biaya admin tambahan.",
    href: "/dashboard/ewallet",
    icon: WalletCards,
    image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Bayar utilitas lebih ringkas",
    desc: "Token PLN, tagihan PLN, BPJS, PDAM, internet rumah, dan finance tersedia dalam satu halaman.",
    href: "/dashboard/services",
    icon: Bolt,
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80"
  }
];

const benefits = [
  ["Transaksi cepat", "Produk PPOB diproses dengan alur yang jelas.", Bolt],
  ["Saldo tercatat", "Mutasi saldo, refund, dan pembayaran tersimpan rapi.", WalletCards],
  ["Invoice otomatis", "Invoice langsung muncul setelah pembayaran sukses.", FileText],
  ["Admin lengkap", "Kelola user, seller, produk, transaksi, dan laporan.", ShieldCheck]
];

export function LandingPage() {
  return (
    <main className="min-h-screen bg-[#f8fbff] text-slate-950">
      <TopNav />

      <section className="bg-[#eef7ff]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 lg:grid-cols-[minmax(0,1fr)_520px] lg:items-center">
          <div className="relative min-h-[360px] overflow-hidden rounded-[28px] p-8 sm:p-10">
            <img
              src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=85"
              alt="Transaksi pembayaran digital"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-sky-950/74 via-cyan-800/42 to-rose-500/24" />
            <div className="relative max-w-xl pt-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-cyan-100 px-3 py-1 text-xs font-black uppercase tracking-[0.12em] text-cyan-700">
                <Leaf className="h-3.5 w-3.5" /> Promo transaksi hari ini
              </span>
              <h1 className="mt-6 text-4xl font-black tracking-normal text-white drop-shadow-sm sm:text-5xl">
                Mau bayar apa hari ini?
              </h1>
              <p className="mt-4 max-w-lg text-base leading-8 text-white/90">
                Pulsa, paket data, token PLN, tagihan PLN, PDAM, BPJS, e-wallet, internet rumah, dan finance siap diproses cepat.
              </p>
              <div className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-white/25 p-4 text-white backdrop-blur">
                <WalletCards className="h-7 w-7 text-rose-300" />
                <div>
                  <p className="text-xs font-bold text-white/75">Saldo reseller</p>
                  <p className="font-black">Rp 1.250.000</p>
                </div>
              </div>
            </div>
          </div>

          <TransactionPanel />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-5 md:grid-cols-3">
          {promos.map((promo) => (
            <Link key={promo.title} href={promo.href} className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="relative h-40 overflow-hidden bg-[#dedbfb]">
                <img src={promo.image} alt={promo.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-sky-950/55 to-transparent" />
                <span className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-cyan-700 shadow-sm">
                  <promo.icon className="h-5 w-5" />
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-start gap-2">
                  <promo.icon className="mt-1 h-4 w-4 text-cyan-700" />
                  <h2 className="text-xl font-black tracking-normal">{promo.title}</h2>
                </div>
                <p className="mt-3 min-h-16 text-sm leading-6 text-slate-600">{promo.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-cyan-700">
                  Ambil promo <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="layanan" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black tracking-normal">Layanan paling sering dipakai</h2>
              <p className="mt-2 text-sm text-slate-600">Akses cepat ke layanan billing favorit Anda.</p>
            </div>
            <Link href="/dashboard/services" className="hidden text-sm font-bold text-cyan-700 sm:inline-flex">
              Lihat semua <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {quickServices.map((item) => (
              <Link key={item.label} href={item.href} className="rounded-xl border bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg">
                <span className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-cyan-50 text-cyan-700">
                  <item.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-black">{item.label}</p>
                <p className="mt-1 text-xs text-slate-500">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="produk" className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-black tracking-normal">Produk PPOB lengkap</h2>
          <Link href="/dashboard/services" className="hidden text-sm font-bold text-cyan-700 sm:inline-flex">
            Cek produk <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.title} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-[#eef4ff]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-[minmax(0,1fr)_560px] lg:items-center">
          <div className="relative min-h-[320px] rounded-2xl bg-[#dedbfb]">
            <img
              src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=1100&q=85"
              alt="Dashboard transaksi reseller"
              className="absolute inset-0 h-full w-full rounded-2xl object-cover"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-sky-950/30 to-transparent" />
            <div className="absolute bottom-8 right-[-22px] max-w-[240px] rounded-xl bg-cyan-700 p-6 text-white shadow-xl">
              <p className="text-2xl font-black">24/7</p>
              <p className="mt-2 text-sm leading-6">Transaksi PPOB dan invoice selalu aktif kapanpun dibutuhkan.</p>
            </div>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-700">Untuk reseller</p>
            <h2 className="mt-5 text-3xl font-black tracking-normal sm:text-4xl">Pantau saldo, transaksi, dan invoice dari dashboard yang rapi.</h2>
            <p className="mt-5 leading-7 text-slate-600">
              Reseller bisa transaksi PPOB harian, admin dapat mengecek laporan, mengatur produk, approval seller, dan refund transaksi gagal dengan alur yang jelas.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Produk PPOB lengkap", "Invoice otomatis", "Mutasi saldo", "Approval reseller"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl border bg-white p-4">
                  <CheckCircle2 className="h-5 w-5 text-cyan-700" />
                  <span className="text-sm font-bold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="keunggulan" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <h2 className="text-center text-3xl font-black tracking-normal">Kenapa pakai bayarppobyukz.com?</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(([title, desc, Icon]) => (
              <Card key={title as string} className="rounded-xl border bg-white shadow-sm">
                <CardContent className="p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-50 text-cyan-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 text-xl font-black tracking-normal">{title as string}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{desc as string}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function TransactionPanel() {
  const tabs = [
    ["Pulsa", Phone, "/dashboard/pulsa"],
    ["Paket Data", Smartphone, "/dashboard/paket-data"],
    ["Token PLN", Bolt, "/dashboard/pln-token"],
    ["E-Wallet", WalletCards, "/dashboard/ewallet"]
  ] as const;

  return (
    <Card className="rounded-xl border border-slate-300 bg-white/92 shadow-sm backdrop-blur">
      <CardContent className="p-6">
        <div className="flex flex-wrap gap-2">
          {tabs.map(([label, Icon, href], index) => (
            <Link
              key={label}
              href={href}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition hover:bg-cyan-600 hover:text-white ${index === 0 ? "border-cyan-600 bg-cyan-600 text-white" : "border-slate-200 bg-slate-50 text-slate-700"}`}
            >
              <Icon className="h-4 w-4" /> {label}
            </Link>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">Nomor pelanggan</span>
            <div className="flex items-center rounded-xl border bg-white px-3 py-3">
              <input aria-label="Nomor pelanggan" className="min-w-0 flex-1 bg-transparent text-sm outline-none" placeholder="08xx xxxx xxxx" />
              <FileText className="h-4 w-4 text-slate-500" />
            </div>
          </label>
          <label className="grid gap-2">
            <span className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">Produk</span>
            <select aria-label="Produk" className="rounded-xl border bg-white px-3 py-3 text-sm outline-none">
              <option>Pulsa Telkomsel 50K</option>
              <option>Paket Data 10GB</option>
              <option>Token PLN 20K</option>
              <option>Top Up DANA 100K</option>
            </select>
          </label>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_180px]">
          <div className="rounded-xl bg-cyan-50 p-4">
            <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">Estimasi proses</p>
            <p className="mt-1 font-black text-cyan-700">Real-time</p>
          </div>
          <Button asChild className="h-full min-h-14 rounded-xl bg-rose-400 font-black text-white hover:bg-rose-500">
            <Link href="/login"><Search className="h-5 w-5" /> Cari Produk</Link>
          </Button>
        </div>

        <p className="mt-6 text-center text-sm leading-6 text-slate-500">
          Login untuk bayar langsung, cek invoice, dan pantau saldo transaksi.
        </p>
      </CardContent>
    </Card>
  );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  const Icon = product.icon;
  const productUrl = `/login?callbackUrl=${encodeURIComponent(product.href)}`;

  return (
    <Link href={productUrl} className="group overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg">
      <div className="relative h-44 overflow-hidden border-b bg-[#f3f8ff]">
        <span className="absolute left-6 top-5 z-10 rounded-full border bg-white px-4 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-slate-500 shadow-sm">
          {product.tag}
        </span>
        <span className="absolute right-6 top-5 z-10 grid h-10 w-10 place-items-center rounded-full bg-white text-cyan-700 shadow-sm">
          <Icon className="h-5 w-5" />
        </span>
        <div className="flex h-full items-center justify-center px-8 pt-6">
          <div className="flex min-h-24 w-[210px] items-center justify-center rounded-2xl border bg-white p-5 shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
            <img src={product.image} alt={product.title} className="max-h-16 w-full object-contain" />
          </div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-black leading-tight tracking-normal">{product.title}</h3>
        <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">{product.desc}</p>
        <div className="mt-6 flex items-center justify-between gap-3">
          <p className="text-sm font-bold text-cyan-700">{product.price ? formatRupiah(product.price) : "Cek harga"}</p>
          <span className="rounded-full border px-4 py-2 text-sm font-bold transition group-hover:border-cyan-600 group-hover:bg-cyan-600 group-hover:text-white">Pilih</span>
        </div>
      </div>
    </Link>
  );
}

function TopNav() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link href="/" className="text-xl font-black tracking-normal text-sky-800">bayarppobyukz.com</Link>
        <nav className="hidden items-center gap-8 text-xs font-medium text-slate-700 md:flex">
          <a href="#layanan" className="border-b border-cyan-600 pb-1 text-sky-800">Layanan</a>
          <a href="#keunggulan">Keunggulan</a>
          <a href="#produk">Produk</a>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="hidden h-6 w-px bg-slate-200 sm:block" />
          <Link href="/login" className="hidden text-sm font-medium text-sky-800 sm:inline-flex">Masuk</Link>
          <Button asChild className="rounded-lg bg-cyan-600 px-5 hover:bg-cyan-700">
            <Link href="/register/seller">Daftar Reseller</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-xl font-black text-sky-800">bayarppobyukz.com</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">PPOB cepat untuk transaksi aman, invoice rapi, dan pembayaran harian yang mudah dipantau.</p>
          <p className="mt-5 flex items-center gap-2 text-sm text-cyan-700">
            <BadgeCheck className="h-4 w-4" /> Transaksi aman, invoice rapi, dan pembayaran mudah dipantau.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600 lg:justify-end">
          <Link href="/login">Tentang Kami</Link>
          <Link href="/login">Syarat & Ketentuan</Link>
          <Link href="/login">Kebijakan Privasi</Link>
          <Link href="/login">Hubungi Kami</Link>
          <Link href="/login">Pusat Bantuan</Link>
        </div>
      </div>
    </footer>
  );
}
