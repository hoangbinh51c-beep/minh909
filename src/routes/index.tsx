import { createFileRoute } from "@tanstack/react-router";
import {
  Leaf,
  ShieldCheck,
  Truck,
  ThumbsUp,
  BookOpen,
  Facebook,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import { Header } from "@/components/site/Header";
import { GoldWave } from "@/components/site/GoldWave";
import { Stars } from "@/components/site/Stars";
import { ReviewMarquee } from "@/components/site/ReviewMarquee";
import {
  PatternOverlay,
  GoldGlow,
  CornerFlourish,
  OrnamentDivider,
} from "@/components/site/Ornaments";
import { BRAND, FANPAGE_URL, SLOGAN, TAGLINE } from "@/data/site";
import { reviews } from "@/data/reviews";

import giaViTongHop from "@/assets/gia-vi-tong-hop.jpg";
import nemChuaAsset from "@/assets/nem-chua-real.jpg.asset.json";
import nemRanAsset from "@/assets/nem-ran-real.jpg.asset.json";
import jamBongAsset from "@/assets/jam-bong-real.jpg.asset.json";
import lapXuongAsset from "@/assets/lap-xuong-real.jpg.asset.json";
import uMuoiAsset from "@/assets/u-muoi-real.jpg.asset.json";
import doiSunAsset from "@/assets/doi-sun-real.jpg.asset.json";
import xucXichAsset from "@/assets/xuc-xich-real.jpg.asset.json";
import gioChaAsset from "@/assets/gio-cha-real.jpg.asset.json";

const TITLE = "Gia Vị Quality – Chuyên gia vị, giò chả, nem chua, đặc sản";
const DESC =
  "Gia Vị Quality – thương hiệu gia vị tổng hợp, nem chua, nem rán, jăm-bông, lạp xưởng tươi, giò chả. Nguyên liệu sạch, chất lượng kiểm định, hướng dẫn cách làm chi tiết.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Gia Vị Quality",
          description: DESC,
          slogan: "Cam kết chất lượng – Trọn vẹn niềm tin",
          sameAs: ["https://www.facebook.com/share/1DsT8d3BBJ/?mibextid=wwXIfr"],
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "5",
            reviewCount: "50",
          },
        }),
      },
    ],
  }),

  component: Index,
});

const values = [
  { icon: Leaf, title: "Nguyên liệu sạch", desc: "Chọn lọc từ nguồn tin cậy, không phụ gia độc hại." },
  { icon: ShieldCheck, title: "Chất lượng kiểm định", desc: "Quy trình chuẩn, hương vị đồng đều mỗi mẻ." },
  { icon: Truck, title: "Giao hàng toàn quốc", desc: "Đóng gói kỹ, bảo quản tốt, giao nhanh mọi miền." },
  { icon: ThumbsUp, title: "Khách hàng tin tưởng", desc: "Hàng nghìn khách quay lại và giới thiệu bạn bè." },
];

const products = [
  { img: giaViTongHop, name: "Gia vị tổng hợp", desc: "Bộ gia vị pha sẵn cho từng món, chuẩn tỉ lệ, chỉ việc ướp." },
  { img: nemChuaAsset.url, name: "Nem chua", desc: "Chua dịu tự nhiên, thịt săn giòn, thơm mùi tỏi ớt lá đinh lăng." },
  { img: nemRanAsset.url, name: "Nem rán", desc: "Nhân đậm đà, vỏ giòn lâu, chuẩn vị mâm cơm Bắc." },
  { img: jamBongAsset.url, name: "Jăm-bông", desc: "Thớ thịt mịn, thơm nhẹ, cắt lát đẹp cho bánh mì và mâm tiệc." },
  { img: lapXuongAsset.url, name: "Lạp xưởng tươi", desc: "Thơm mùi rượu mai quế lộ, ngọt hậu, nướng hay chiên đều ngon." },
  { img: uMuoiAsset.url, name: "Ủ muối", desc: "Công thức ủ muối truyền thống, thịt thơm chắc, không mặn gắt." },
  { img: doiSunAsset.url, name: "Dồi sụn", desc: "Giòn sần sật, béo vừa, thơm mùi thảo mộc đặc trưng." },
  { img: xucXichAsset.url, name: "Xúc xích", desc: "Thịt tươi xay nhuyễn, dai ngọt tự nhiên, hợp khẩu vị cả nhà." },
  { img: gioChaAsset.url, name: "Giò chả", desc: "Dai giòn tự nhiên, thơm nước mắm ngon, không hàn the." },
];

const commitments = [
  { icon: BookOpen, title: "Hướng dẫn cách làm", desc: "Mọi sản phẩm đều kèm công thức và hướng dẫn chi tiết, không giấu nghề." },
  { icon: Sparkles, title: "Hương vị ổn định", desc: "Định lượng chuẩn giúp mỗi mẻ làm ra đều giữ đúng vị." },
  { icon: MessageCircle, title: "Tư vấn tận tình", desc: "Hỗ trợ trực tiếp qua fanpage từ lúc chọn gia vị đến khi thành phẩm." },
];

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="font-display text-xs uppercase tracking-[0.3em] text-gold-deep">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl uppercase text-primary sm:text-4xl">{title}</h2>
      <OrnamentDivider className="mt-4" />
    </div>
  );
}

function Index() {
  return (
    <div id="top" className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <PatternOverlay variant="scales" opacity={0.09} />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 18%, var(--green-deep) 0 2px, transparent 3px), radial-gradient(circle at 88% 72%, var(--gold) 0 2px, transparent 3px)",
            backgroundSize: "120px 120px",
          }}
          aria-hidden="true"
        />
        <GoldGlow className="-left-20 -top-24 size-72" />
        <GoldGlow className="-right-24 top-40 size-80" />

        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-14 text-center sm:pt-20">
          <p className="animate-fade-up font-display text-[11px] uppercase tracking-[0.28em] text-gold-deep sm:text-sm">
            {TAGLINE}
          </p>
          <h1 className="mt-4 animate-fade-up leading-none">
            <span className="block font-script text-5xl text-primary sm:text-7xl">Gia Vị</span>
            <span className="text-gold-gradient mt-1 block font-display text-5xl uppercase tracking-tight sm:text-8xl">
              Quality
            </span>
          </h1>
          <p className="mx-auto mt-6 inline-block animate-fade-up rounded-sm bg-primary px-5 py-2 font-display text-xs uppercase tracking-[0.18em] text-primary-foreground sm:text-sm">
            {SLOGAN}
          </p>
          <div className="mt-6 flex justify-center">
            <Stars size={22} />
          </div>
          <div className="mt-8">
            <a
              href={FANPAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-gold bg-primary px-7 py-3 font-display text-sm uppercase tracking-wide text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <Facebook size={18} /> Ghé thăm Fanpage
            </a>
          </div>
        </div>

        {/* 4 giá trị */}
        <div className="relative mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-6 px-4 pb-14 md:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="flex flex-col items-center text-center">
              <span className="flex size-14 items-center justify-center rounded-full border-2 border-gold bg-card text-primary">
                <v.icon size={24} strokeWidth={1.6} />
              </span>
              <h3 className="mt-3 font-display text-sm uppercase tracking-wide text-primary">
                {v.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
        <GoldWave />
      </section>

      {/* Giới thiệu */}
      <section id="gioi-thieu" className="relative overflow-hidden bg-primary text-primary-foreground">
        <PatternOverlay variant="diamond" opacity={0.07} />
        <div className="relative mx-auto grid max-w-5xl gap-8 px-4 py-14 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.3em] text-gold-light">
              Về chúng tôi
            </p>
            <h2 className="mt-2 font-display text-3xl uppercase sm:text-4xl">
              Giữ trọn hương vị truyền thống
            </h2>
            <div className="gold-rule mt-4 h-px w-40" />
            <p className="mt-5 leading-relaxed text-primary-foreground/85">
              {BRAND} là địa chỉ chuyên gia vị tổng hợp và các món đặc sản truyền thống: nem chua,
              nem rán, jăm-bông, lạp xưởng tươi, ủ muối, dồi sụn, xúc xích, giò chả. Chúng tôi chọn
              lọc nguyên liệu sạch, phối trộn theo tỉ lệ chuẩn và kiểm soát chất lượng ở từng khâu để
              mỗi mẻ thành phẩm đều giữ đúng hương vị mong đợi.
            </p>
            <p className="mt-4 leading-relaxed text-primary-foreground/85">
              Điều làm nên sự khác biệt: <strong className="text-gold-light">tất cả sản phẩm đều
              được hướng dẫn cách làm chi tiết</strong>. Dù bạn làm cho gia đình hay kinh doanh, đội
              ngũ của chúng tôi luôn đồng hành từ khâu chọn gia vị đến khi ra thành phẩm.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { k: "10+", v: "Năm kinh nghiệm nghề" },
              { k: "5.0", v: "Điểm đánh giá trung bình" },
              { k: "63", v: "Tỉnh thành đã giao hàng" },
              { k: "100%", v: "Kèm hướng dẫn cách làm" },
            ].map((s) => (
              <div
                key={s.k}
                className="rounded-xl border border-gold/40 bg-primary-foreground/5 p-4 text-center"
              >
                <p className="font-display text-3xl text-gold-light">{s.k}</p>
                <p className="mt-1 text-xs text-primary-foreground/80">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
        <GoldWave flip />
      </section>

      {/* Sản phẩm */}
      <section id="san-pham" className="relative overflow-hidden">
        <PatternOverlay variant="grid" opacity={0.05} />
        <GoldGlow className="left-1/2 top-10 size-72 -translate-x-1/2" />
        <div className="relative mx-auto max-w-6xl px-4 py-16">
        <SectionTitle eyebrow="Sản phẩm" title="Đặc sản & gia vị nổi bật" />
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-muted-foreground">
          Trang giới thiệu sản phẩm – vui lòng nhắn tin fanpage để được tư vấn chi tiết.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article
              key={p.name}
              className="card-gold group relative overflow-hidden rounded-2xl bg-card transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.img}
                  alt={`${p.name} - ${BRAND}`}
                  loading="lazy"
                  width={768}
                  height={576}
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/45 via-transparent to-transparent"
                />
                <PatternOverlay variant="scales" opacity={0.12} />
              </div>
              <CornerFlourish className="left-2 top-2" />
              <div className="relative p-5">

                <h3 className="font-display text-lg uppercase tracking-wide text-primary">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-gold-deep">
                  <BookOpen size={14} /> Có hướng dẫn cách làm
                </p>
              </div>
            </article>
          ))}

          {/* CTA khám phá thêm */}
          <article className="card-gold relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary/90 p-6 text-center text-primary-foreground transition-transform duration-300 hover:-translate-y-1 sm:col-span-2 lg:col-span-1">
            <PatternOverlay variant="scales" opacity={0.12} />
            <CornerFlourish className="left-2 top-2" />
            <CornerFlourish className="bottom-2 right-2 rotate-180" />
            <div className="relative flex h-full flex-col items-center justify-center gap-4">
              <span className="flex size-14 items-center justify-center rounded-full border-2 border-gold bg-primary-foreground/10">
                <Sparkles size={26} className="text-gold-light" />
              </span>
              <h3 className="font-display text-lg uppercase tracking-wide text-gold-light">
                Còn các gia vị nổi bật khác
              </h3>
              <p className="text-sm leading-relaxed text-primary-foreground/85">
                Hãy ghé thăm trang Page để khám phá thêm nhiều đặc sản và gia vị truyền thống khác.
              </p>
              <a
                href={FANPAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-gold bg-gold px-6 py-2.5 font-display text-xs uppercase tracking-wide text-accent-foreground transition-transform hover:-translate-y-0.5"
              >
                <Facebook size={16} /> Ghé thăm Page
              </a>
            </div>
          </article>
        </div>
        </div>
      </section>

      {/* Cam kết */}
      <section id="cam-ket" className="relative overflow-hidden border-y border-gold/30 bg-secondary/60">
        <PatternOverlay variant="diamond" opacity={0.06} />
        <div className="relative mx-auto max-w-5xl px-4 py-16">
          <SectionTitle eyebrow="Cam kết" title="Vì sao khách chọn chúng tôi" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {commitments.map((c) => (
              <div key={c.title} className="card-gold rounded-2xl bg-card p-6 text-center">
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <c.icon size={20} strokeWidth={1.6} />
                </span>
                <h3 className="mt-4 font-display text-base uppercase tracking-wide text-primary">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Đánh giá */}
      <section id="danh-gia" className="py-16">
        <SectionTitle eyebrow="Khách hàng nói gì" title="50 đánh giá 5 sao" />
        <div className="mt-4 flex items-center justify-center gap-3">
          <Stars size={18} />
          <span className="text-sm text-muted-foreground">
            5.0/5 từ {reviews.length} đánh giá thực tế
          </span>
        </div>
        <div className="mt-8">
          <ReviewMarquee />
        </div>
      </section>

      {/* Liên hệ */}
      <section id="lien-he" className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-gold-light">Liên hệ</p>
          <h2 className="mt-2 font-display text-3xl uppercase sm:text-4xl">
            Nhắn tin để được tư vấn
          </h2>
          <div className="gold-rule mx-auto mt-4 h-px w-40" />
          <p className="mt-5 text-primary-foreground/85">
            Mọi thông tin sản phẩm, cách làm và đặt hàng đều được hỗ trợ trực tiếp qua fanpage của
            chúng tôi.
          </p>
          <a
            href={FANPAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-gold bg-gold px-8 py-3 font-display text-sm uppercase tracking-wide text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            <Facebook size={18} /> Fanpage Gia Vị Quality
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-4 border-gold bg-primary py-8 text-primary-foreground">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 text-center">
          <span className="font-script text-3xl text-gold-light">Gia Vị Quality</span>
          <p className="font-display text-[11px] uppercase tracking-[0.28em] text-primary-foreground/80">
            {SLOGAN}
          </p>
          <Stars size={16} />
          <a
            href={FANPAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gold-light underline-offset-4 hover:underline"
          >
            Fanpage Facebook
          </a>
          <p className="text-xs text-primary-foreground/60">
            © {new Date().getFullYear()} {BRAND}. Trang giới thiệu thương hiệu.
          </p>
        </div>
      </footer>
    </div>
  );
}
