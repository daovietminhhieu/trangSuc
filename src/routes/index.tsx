import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Phone, Search, ShoppingBag, ChevronDown, Heart, Truck, ShieldCheck, Award, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-jewelry.jpg";
import catWedding from "@/assets/cat-wedding.jpg";
import catNecklace from "@/assets/cat-necklace.jpg";
import catEarrings from "@/assets/cat-earrings.jpg";
import catBracelet from "@/assets/cat-bracelet.jpg";
import catGift from "@/assets/cat-gift.jpg";
import bannerSilver from "@/assets/banner-silver.jpg";
import bannerDiamond from "@/assets/banner-diamond.jpg";
import collectionModel from "@/assets/collection-model.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

const navItems = [
  { label: "TRANG SỨC", hasChildren: true },
  { label: "TRANG SỨC CƯỚI", hasChildren: true },
  { label: "KIM CƯƠNG VIÊN" },
  { label: "QUÀ TẶNG", hasChildren: true },
  { label: "ĐỒNG HỒ", hasChildren: true },
  { label: "VÀNG" },
  { label: "BẠC" },
  { label: "TREND" },
];

const trending = [
  { name: "Nhẫn cưới kim cương", img: catWedding },
  { name: "Dây chuyền liền mặt", img: catNecklace },
  { name: "Bông tai kim cương", img: catEarrings },
  { name: "Vòng tay chỉ đỏ", img: catBracelet },
  { name: "Linh vật vàng", img: catGift },
  { name: "Nhẫn nữ đính đá", img: catWedding },
];

const products = [
  { name: "Nhẫn Kim Cương Solitaire 18K", price: "38.500.000₫", old: "42.000.000₫", img: catWedding, tag: "Bán chạy" },
  { name: "Dây Chuyền Vàng 18K Đính Kim Cương", price: "24.900.000₫", img: catNecklace, tag: "Mới" },
  { name: "Bông Tai Kim Cương Cổ Điển", price: "18.750.000₫", old: "21.000.000₫", img: catEarrings },
  { name: "Vòng Tay Vàng 24K Chỉ Đỏ", price: "12.300.000₫", img: catBracelet, tag: "Hot" },
];

const collections = [
  { name: "TRANG SỨC", desc: "Vàng - Bạc - Đá quý", img: catNecklace },
  { name: "TRANG SỨC CƯỚI", desc: "Nhẫn cưới - Nhẫn cầu hôn", img: catWedding },
  { name: "KIM CƯƠNG VIÊN", desc: "Kiểm định GIA quốc tế", img: bannerDiamond },
  { name: "QUÀ TẶNG", desc: "Linh vật - Quà biếu", img: catGift },
];

function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <div className="border-b border-border/60 bg-cream">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2 text-xs text-muted-foreground">
          <button className="flex items-center gap-2 hover:text-foreground">
            <MapPin className="h-3.5 w-3.5" /> Hệ thống cửa hàng
          </button>
          <div className="flex items-center gap-6">
            <a href="tel:18001168" className="flex items-center gap-2 hover:text-foreground">
              <Phone className="h-3.5 w-3.5 text-gold-dark" /> <span className="font-medium tracking-wide">1800 1168</span>
            </a>
            <button className="flex items-center gap-2 hover:text-foreground">
              <ShoppingBag className="h-3.5 w-3.5" /> Giỏ hàng (0)
            </button>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center gap-8 px-6 py-5">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-sm bg-gold-gradient text-primary-foreground font-display text-lg">L</div>
            <span className="font-display text-2xl tracking-[0.2em] text-foreground">LUXE</span>
          </Link>
          <div className="hidden flex-1 md:block">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                className="h-11 w-full rounded-full border border-border bg-cream/50 pl-11 pr-4 text-sm outline-none transition focus:border-gold focus:bg-background"
              />
            </div>
          </div>
          <div className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
            <button aria-label="Yêu thích" className="hover:text-gold-dark"><Heart className="h-5 w-5" /></button>
            <button aria-label="Tài khoản" className="hover:text-gold-dark">Đăng nhập</button>
          </div>
        </div>
        {/* Nav */}
        <nav className="border-t border-border/50">
          <ul className="mx-auto flex max-w-[1400px] items-center justify-center gap-8 px-6 py-3 text-xs font-medium tracking-[0.15em] text-foreground">
            {navItems.map((it) => (
              <li key={it.label}>
                <button className="flex items-center gap-1 py-1 transition hover:text-gold-dark">
                  {it.label}
                  {it.hasChildren && <ChevronDown className="h-3 w-3" />}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <img src={heroImg} alt="Bộ sưu tập trang sức LUXE" width={1920} height={900} className="h-[520px] w-full object-cover md:h-[640px]" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-background/20 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-[1400px] px-6">
            <div className="max-w-xl">
              <p className="mb-4 text-xs font-medium tracking-[0.3em] text-gold-dark">BỘ SƯU TẬP MỚI 2026</p>
              <h1 className="font-display text-5xl leading-tight text-foreground md:text-7xl">
                Tinh Hoa <em className="text-gold not-italic">Vàng & Kim Cương</em>
              </h1>
              <p className="mt-6 max-w-md text-base text-muted-foreground md:text-lg">
                Mỗi tác phẩm là một câu chuyện được chế tác thủ công bởi những nghệ nhân hàng đầu Việt Nam.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="rounded-full bg-primary px-8 py-3.5 text-xs font-medium tracking-[0.2em] text-primary-foreground transition hover:bg-primary/90">
                  KHÁM PHÁ NGAY
                </button>
                <button className="rounded-full border border-primary/30 px-8 py-3.5 text-xs font-medium tracking-[0.2em] text-foreground transition hover:border-gold hover:text-gold-dark">
                  ĐẶT LỊCH TƯ VẤN
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="border-b border-border/50 bg-cream">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4">
          {[
            { icon: ShieldCheck, title: "Kiểm định GIA", desc: "Kim cương chuẩn quốc tế" },
            { icon: Award, title: "Bảo hành trọn đời", desc: "Đánh bóng & làm mới miễn phí" },
            { icon: Truck, title: "Giao hàng toàn quốc", desc: "Miễn phí đơn từ 2 triệu" },
            { icon: Sparkles, title: "Đổi trả 7 ngày", desc: "Hoàn tiền 100%" },
          ].map((f) => (
            <div key={f.title} className="flex items-center gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-background text-gold-dark shadow-sm">
                <f.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{f.title}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trending searches */}
      <section className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.3em] text-gold-dark">XU HƯỚNG</p>
            <h2 className="font-display text-4xl text-foreground md:text-5xl">Tìm kiếm nổi bật</h2>
          </div>
          <button className="hidden text-sm text-muted-foreground hover:text-gold-dark md:block">Xem tất cả →</button>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {trending.map((t) => (
            <a key={t.name} href="#" className="group text-center">
              <div className="relative aspect-square overflow-hidden rounded-full bg-cream ring-1 ring-border transition group-hover:ring-gold">
                <img src={t.img} alt={t.name} width={400} height={400} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              </div>
              <p className="mt-4 text-sm font-medium text-foreground transition group-hover:text-gold-dark">{t.name}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Collections grid */}
      <section className="bg-cream/50">
        <div className="mx-auto max-w-[1400px] px-6 py-16">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-medium tracking-[0.3em] text-gold-dark">DANH MỤC</p>
            <h2 className="font-display text-4xl text-foreground md:text-5xl">Bộ sưu tập</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {collections.map((c) => (
              <a key={c.name} href="#" className="group relative block aspect-[3/4] overflow-hidden rounded-sm bg-primary">
                <img src={c.img} alt={c.name} width={600} height={800} loading="lazy" className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                  <h3 className="font-display text-2xl tracking-wide">{c.name}</h3>
                  <p className="mt-1 text-xs opacity-80">{c.desc}</p>
                  <p className="mt-4 text-xs font-medium tracking-[0.2em] opacity-0 transition group-hover:opacity-100">KHÁM PHÁ →</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.3em] text-gold-dark">SẢN PHẨM</p>
            <h2 className="font-display text-4xl text-foreground md:text-5xl">Bán chạy nhất</h2>
          </div>
          <button className="hidden text-sm text-muted-foreground hover:text-gold-dark md:block">Xem tất cả →</button>
        </div>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {products.map((p) => (
            <article key={p.name} className="group cursor-pointer">
              <div className="relative aspect-square overflow-hidden rounded-sm bg-cream">
                <img src={p.img} alt={p.name} width={600} height={600} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                {p.tag && (
                  <span className="absolute left-3 top-3 rounded-full bg-burgundy px-3 py-1 text-[10px] font-medium tracking-widest text-primary-foreground">
                    {p.tag.toUpperCase()}
                  </span>
                )}
                <button aria-label="Yêu thích" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background/90 text-muted-foreground opacity-0 transition hover:text-burgundy group-hover:opacity-100">
                  <Heart className="h-4 w-4" />
                </button>
              </div>
              <div className="pt-4">
                <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-medium text-foreground transition group-hover:text-gold-dark">{p.name}</h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-base font-semibold text-burgundy">{p.price}</span>
                  {p.old && <span className="text-xs text-muted-foreground line-through">{p.old}</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Editorial banner */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-20 md:grid-cols-2">
          <img src={collectionModel} alt="Bộ sưu tập Bảo Long" width={1200} height={1400} loading="lazy" className="aspect-[4/5] w-full rounded-sm object-cover shadow-luxury" />
          <div>
            <p className="mb-4 text-xs font-medium tracking-[0.3em] text-gold">BỘ SƯU TẬP ĐỘC BẢN</p>
            <h2 className="font-display text-5xl leading-tight md:text-6xl">
              Bảo Long — <em className="text-gold not-italic">Rồng Vàng Việt</em>
            </h2>
            <p className="mt-6 text-base opacity-80">
              Lấy cảm hứng từ hình tượng Rồng thời Lý — biểu tượng của quyền lực và may mắn.
              Mỗi tác phẩm được chạm khắc thủ công trên vàng 18K nguyên khối, đính kim cương thiên nhiên
              được tuyển chọn kỹ lưỡng.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-8 border-y border-primary-foreground/10 py-6">
              {[
                ["120+", "Tác phẩm"],
                ["18K", "Vàng nguyên chất"],
                ["GIA", "Kiểm định"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display text-3xl text-gold">{n}</p>
                  <p className="mt-1 text-xs tracking-widest opacity-70">{l}</p>
                </div>
              ))}
            </div>
            <button className="mt-8 rounded-full border border-gold px-8 py-3.5 text-xs font-medium tracking-[0.2em] text-gold transition hover:bg-gold hover:text-primary">
              XEM BỘ SƯU TẬP
            </button>
          </div>
        </div>
      </section>

      {/* Silver / Diamond banners */}
      <section className="mx-auto grid max-w-[1400px] gap-6 px-6 py-16 md:grid-cols-2">
        {[
          { img: bannerSilver, tag: "BẠC MIẾNG", title: "Mua Bạc LUXE", desc: "Muốn gì có nấy — Hàng có sẵn toàn quốc", cta: "MUA NGAY", light: true },
          { img: bannerDiamond, tag: "KIM CƯƠNG VIÊN", title: "Kim Cương GIA", desc: "Kiểm định quốc tế — Cam kết chất lượng", cta: "TÌM HIỂU", light: false },
        ].map((b) => (
          <div key={b.title} className="group relative overflow-hidden rounded-sm">
            <img src={b.img} alt={b.title} width={1400} height={700} loading="lazy" className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className={`absolute inset-0 ${b.light ? "bg-gradient-to-r from-cream/90 to-cream/20" : "bg-gradient-to-r from-primary/90 to-primary/20"}`} />
            <div className={`absolute inset-0 flex flex-col justify-center p-8 md:p-12 ${b.light ? "text-primary" : "text-primary-foreground"}`}>
              <p className="mb-3 text-[10px] font-medium tracking-[0.3em] text-gold-dark">{b.tag}</p>
              <h3 className="font-display text-3xl md:text-4xl">{b.title}</h3>
              <p className="mt-2 max-w-xs text-sm opacity-80">{b.desc}</p>
              <button className={`mt-6 w-fit rounded-full px-6 py-3 text-xs font-medium tracking-[0.2em] transition ${b.light ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-gold text-primary hover:bg-gold/90"}`}>
                {b.cta}
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Newsletter */}
      <section className="bg-cream">
        <div className="mx-auto max-w-2xl px-6 py-20 text-center">
          <p className="mb-3 text-xs font-medium tracking-[0.3em] text-gold-dark">ƯU ĐÃI ĐỘC QUYỀN</p>
          <h2 className="font-display text-4xl text-foreground md:text-5xl">Nhận thông tin sớm nhất</h2>
          <p className="mt-4 text-muted-foreground">Đăng ký để nhận ưu đãi thành viên và tin bộ sưu tập mới.</p>
          <form className="mx-auto mt-8 flex max-w-md gap-2">
            <input type="email" required placeholder="Email của bạn" className="h-12 flex-1 rounded-full border border-border bg-background px-5 text-sm outline-none focus:border-gold" />
            <button className="rounded-full bg-primary px-6 text-xs font-medium tracking-[0.2em] text-primary-foreground transition hover:bg-primary/90">ĐĂNG KÝ</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-16 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="grid h-10 w-10 place-items-center rounded-sm bg-gold-gradient text-primary font-display text-lg">L</div>
              <span className="font-display text-2xl tracking-[0.2em]">LUXE</span>
            </div>
            <p className="mt-4 text-sm opacity-70">Thương hiệu trang sức cao cấp — Nơi tinh hoa gặp gỡ nghệ nhân Việt.</p>
            <p className="mt-4 flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-gold" /> Hotline: <span className="font-semibold text-gold">1800 1168</span>
            </p>
          </div>
          {[
            { title: "Về LUXE", links: ["Giới thiệu", "Hệ thống cửa hàng", "Tuyển dụng", "Tin tức"] },
            { title: "Hỗ trợ", links: ["Chính sách bảo hành", "Chính sách đổi trả", "Hướng dẫn chọn size", "Bảo quản trang sức"] },
            { title: "Chính sách", links: ["Bảo mật thông tin", "Điều khoản dịch vụ", "Thanh toán", "Vận chuyển"] },
          ].map((c) => (
            <div key={c.title}>
              <h4 className="mb-4 text-sm font-semibold tracking-widest text-gold">{c.title.toUpperCase()}</h4>
              <ul className="space-y-2 text-sm opacity-80">
                {c.links.map((l) => <li key={l}><a href="#" className="transition hover:text-gold">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-primary-foreground/10">
          <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 py-6 text-xs opacity-70 md:flex-row">
            <p>© 2026 LUXE Jewelry. All rights reserved.</p>
            <p>Thiết kế tinh xảo — Chế tác thủ công tại Việt Nam</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
