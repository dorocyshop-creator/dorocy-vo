import { useState, useEffect } from "react";
import svgPaths from "./assets/svgPaths";
import imgRectangle7 from "./assets/imgRectangle7.png";
import imgRectangle10 from "./assets/imgRectangle10.png";
import imgLumiBlossom01 from "./assets/imgLumiBlossom01.png";
import imgLumiBlossom03 from "./assets/imgLumiBlossom03.png";
import img04 from "./assets/img04.png";
import img05 from "./assets/img05.png";
import DynamicRightPanel from "@/components/DynamicRightPanel";

function LineName() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Cormorant:Medium',sans-serif] font-medium gap-[16px] items-center justify-center leading-[normal] relative shrink-0 text-[40px] text-center w-full whitespace-nowrap" data-name="Line_Name" style={{pointerEvents: "auto"}}>
      <p className="[text-underline-position:from-font] decoration-from-font decoration-solid relative shrink-0 text-[#111] underline">BLOSSOM</p>
      <p className="relative shrink-0 text-[#111]">·</p>
      <p className="relative shrink-0 text-[#9a9a9a]">AIRE</p>
    </div>
  );
}

function BloomBoxLeft() {
  return (
    <div className="md:content-stretch md:flex md:h-[850px] md:items-center md:justify-center md:relative md:shrink-0 md:w-[640px] max-[1032px]:sticky max-[1032px]:top-0 max-[1032px]:h-[calc(100vh-80px)] max-[1032px]:w-full max-[1032px]:z-0 max-[1032px]:transform-gpu" data-name="Bloom_Box_Left">
      <div className="md:h-[850px] md:relative md:shrink-0 md:w-[640px] w-full h-full max-[1032px]:relative">
        <div aria-hidden className="absolute inset-0 pointer-events-none pb-[60px]">
          <div className="absolute inset-0 overflow-hidden">
            <img loading="lazy" decoding="async" alt="" className="absolute md:h-[116.87%] left-0 max-w-none md:top-[-8.43%] w-full h-full object-cover" src={imgRectangle7} />
          </div>
          <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 600 770' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.20000000298023224'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(1.837e-15 38.5 -30 2.3574e-15 300 385)'><stop stop-color='rgba(0,0,0,0)' offset='0.63467'/><stop stop-color='rgba(0,0,0,1)' offset='1'/></radialGradient></defs></svg>\")" }} />
        </div>
      </div>
      <Collecion />
    </div>
  );
}

function LineBoxRightTopImg() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[400px]" data-name="Line_Box_Right_Top_Img">
      <div className="relative shrink-0 size-[400px]">
        <img loading="lazy" decoding="async" alt="" className="absolute inset-0 md:max-w-none object-cover pointer-events-none size-full w-full h-full max-[1032px]:inset-0" src={imgRectangle10} />
      </div>
    </div>
  );
}

function LineBoxRightTopTxtLine() {
  return (
    <div className="content-stretch flex items-center justify-between leading-[normal] relative shrink-0 w-full whitespace-nowrap" data-name="Line_Box_Right_Top_Txt_Line">
      <p className="font-['Cormorant:Medium',sans-serif] font-medium relative shrink-0 text-[#444] text-[20px]">BLOSSOM</p>
      <p className="font-['Cormorant:SemiBold_Italic',sans-serif] font-semibold italic relative shrink-0 md:text-[22px] text-[14px] text-[rgba(68,68,68,0.6)]">The moment a flower comes into bloom</p>
    </div>
  );
}

function LineBoxRightTopTxtProduct() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center relative shrink-0 text-[#111] w-full" data-name="Line_Box_Right_Top_Txt_Product">
      <div className="font-['Cormorant:Bold',sans-serif] font-bold leading-[0] relative shrink-0 text-[32px] w-full whitespace-pre-wrap">
        <p className="mb-0">
          <span className="[word-break:break-word] font-['Cormorant_Infant:Bold',sans-serif] font-bold leading-[normal]">14</span>
          <span className="leading-[normal]">{`K, `}</span>
          <span className="[word-break:break-word] font-['Cormorant_Infant:Bold',sans-serif] font-bold leading-[normal]">18</span>
          <span className="leading-[normal]">{`K Lumi Blossom Necklace `}</span>
        </p>
        <p className="leading-[normal]">(Lab-Grown Diamond)</p>
      </div>
      <p className="font-['Cormorant:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 md:text-[22px] text-[14px] w-full">Rumi Blossom is inspired by the soft glow of cherry blossoms bathed in sunlight, featuring marquise-cut and round-cut lab-grown diamonds that capture the radiant sparkle of drifting petals.</p>
    </div>
  );
}

function LineBoxRightTopTxt() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[161px] h-[400px] items-start pb-[40px] pt-[20px] relative shrink-0 text-left w-[549px]" data-name="Line_Box_Right_Top_Txt">
      <LineBoxRightTopTxtLine />
      <LineBoxRightTopTxtProduct />
    </div>
  );
}

function LineBoxRightTop() {
  return (
    <div className="content-stretch flex gap-[29px] items-center relative shrink-0" data-name="Line_Box_Right_Top">
      <LineBoxRightTopImg />
      <LineBoxRightTopTxt />
    </div>
  );
}

function TeenyiconsLeftOutline() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="teenyicons:left-outline">
      <svg className="absolute block inset-0 size-full" fill="none" height="24" preserveAspectRatio="none" viewBox="0 0 24 24" width="24">
        <g id="teenyicons:left-outline">
          <path d="M16 22.4L4.8 12L16 1.6" id="Vector" stroke="#111111" strokeLinecap="square" strokeOpacity="0.4" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function TeenyiconsRightOutline() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="teenyicons:right-outline">
      <svg className="absolute block inset-0 size-full" fill="none" height="24" preserveAspectRatio="none" viewBox="0 0 24 24" width="24">
        <g id="teenyicons:right-outline">
          <path d="M8 22.4L19.2 12L8 1.6" id="Vector" stroke="#111111" strokeLinecap="square" strokeOpacity="0.4" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function LineBoxRightBottomScroll() {
  return (
    <div className="content-stretch flex gap-[30px] items-center justify-center relative shrink-0 w-full" data-name="Line_Box_Right_Bottom_Scroll">
      <TeenyiconsLeftOutline />
      <div className="bg-[rgba(17,17,17,0.2)] flex-[1_0_0] h-[2px] min-w-px relative" />
      <TeenyiconsRightOutline />
    </div>
  );
}

function LineBoxRightBottomImgBoxInner() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Line_Box_Right_Bottom_ImgBox_inner">
      <div className="relative shrink-0 size-[240px]" data-name="Lumi Blossom_01">
        <div aria-hidden className="absolute inset-0 pointer-events-none pb-[60px]">
          <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover size-full" src={imgLumiBlossom01} />
          <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0" />
        </div>
      </div>
      <div className="relative shrink-0 size-[240px]" data-name="Lumi Blossom_02">
        <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle10} />
      </div>
      <div className="relative shrink-0 size-[240px]" data-name="Lumi Blossom_03">
        <div aria-hidden className="absolute inset-0 pointer-events-none pb-[60px]">
          <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover size-full" src={imgLumiBlossom03} />
          <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0" />
        </div>
      </div>
      <div className="relative shrink-0 size-[240px]" data-name="04">
        <div aria-hidden className="absolute inset-0 pointer-events-none pb-[60px]">
          <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover size-full" src={img04} />
          <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0" />
        </div>
      </div>
      <div className="relative shrink-0 size-[240px]" data-name="05">
        <div aria-hidden className="absolute inset-0 pointer-events-none pb-[60px]">
          <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover size-full" src={img05} />
          <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0" />
        </div>
      </div>
    </div>
  );
}

function LineBoxRightBottomImgBox() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Line_Box_Right_Bottom_ImgBox">
      <LineBoxRightBottomImgBoxInner />
    </div>
  );
}

function LineBoxRightBottom() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-full" data-name="Line_Box_Right_Bottom">
      <LineBoxRightBottomScroll />
      <LineBoxRightBottomImgBox />
    </div>
  );
}

function LineBoxRight() {
  return (
    <div className="content-stretch flex flex-col gap-[38px] items-start relative shrink-0 w-[1032px]" data-name="Line_Box_Right">
      <LineBoxRightTop />
      <LineBoxRightBottom />
    </div>
  );
}

function LineBox() {
  return (
    <div className="md:content-stretch md:flex md:gap-[17px] md:items-start md:relative md:shrink-0 md:w-full max-[1032px]:block md:flex-initial md:h-[850px] flex-1 w-full relative" data-name="Line_Box">
      <BloomBoxLeft />
      <DynamicRightPanel lineId="blossom" />
    </div>
  );
}

function BloomInner() {
  return (
    <div className="md:content-stretch md:flex md:flex-col md:gap-[35px] md:items-center md:relative md:shrink-0 md:w-full flex max-[1032px]:block max-[1032px]:h-auto flex-col md:h-full md:justify-end w-full relative" data-name="Bloom_Inner">
      <div className="hidden md:block w-full">
<LineName />
      </div>
      <LineBox />
    </div>
  );
}


function Txt() {
  return (
    <div className="[word-break:break-word] content-stretch flex gap-[clamp(8px,2.5vw,16px)] items-center leading-[normal] py-[20px] relative shrink-0 text-center whitespace-nowrap md:hidden" data-name="Line_Name" style={{pointerEvents: "auto"}}>
      <p className="[text-underline-position:from-font] decoration-from-font decoration-solid font-['Cormorant:SemiBold',sans-serif] font-semibold relative shrink-0 text-[clamp(16px,6vw,32px)] text-white underline cursor-pointer">BLOSSOM</p>
      <p className="font-['Cormorant:Medium',sans-serif] font-medium relative shrink-0 text-[clamp(20px,7.5vw,40px)] text-white">·</p>
      <p className="font-['Cormorant:SemiBold',sans-serif] font-semibold relative shrink-0 text-[clamp(16px,6vw,32px)] text-[rgba(255,255,255,0.72)] cursor-pointer">AIRE</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-center pt-[20px] max-[430px]:pt-0 relative shrink-0 w-full md:hidden">
      <div className="relative shrink-0 size-[12px] max-[430px]:size-[8px]"><svg className="absolute block inset-0 size-full" fill="none" height="12" preserveAspectRatio="none" viewBox="0 0 12 12" width="12"><circle cx="6" cy="6" fill="white" r="6" /></svg></div>
      <div className="bg-[rgba(255,255,255,0.4)] relative rounded-full shrink-0 size-[12px] max-[430px]:size-[8px]" />
    </div>
  );
}

function CollecionInner() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] relative shrink-0 text-left w-full" data-name="Collecion_Inner">
      <p className="font-['Cormorant:Medium',sans-serif] font-medium relative shrink-0 md:text-[140px] text-[80px] text-white whitespace-nowrap">Bloom</p>
      <p className="font-['Cormorant:Regular',sans-serif] font-normal min-w-full relative shrink-0 text-[#f5f5f5] md:text-[22px] text-[14px] w-[min-content]">
        A scene where light gently blooms within nature.
        <br aria-hidden />
        Capturing the vitality of flowers and air through Dorocy’s poetic jewelry.
      </p>
    </div>
  );
}

function Collecion() {
  return (
    <div className="
      md:absolute md:bg-gradient-to-b md:content-stretch md:flex md:flex-col md:from-[rgba(0,0,0,0)] md:items-start md:justify-center md:left-0 md:pb-[60px] md:px-[60px] md:rounded-bl-[50px] md:to-[rgba(0,0,0,0.4)] md:bottom-0 md:w-[640px] md:top-auto md:translate-y-0 md:z-20 md:pointer-events-none
      max-[1032px]:absolute max-[1032px]:bottom-[140px] max-[1032px]:z-10 max-[1032px]:w-full px-[24px] flex flex-col items-start justify-end text-white pointer-events-none
    " data-name="Collecion">
      <CollecionInner />
      <Txt />
      <Frame2 />
    </div>
  );
}

function Bloom() {
  return (
    <div className="
      md:bg-white md:content-stretch md:flex md:flex-col md:gap-[10px] md:h-[960px] md:items-center md:justify-end md:overflow-clip md:relative md:rounded-[50px] md:shrink-0 md:w-[1800px]
      w-full max-[1032px]:h-auto max-[1032px]:min-h-[100vh] h-full relative max-[1032px]:bg-transparent bg-white
    " data-name="Bloom">
      <BloomInner />

    </div>
  );
}

function BytesizeClose() {
  return (
    <div className="fixed max-[1032px]:right-[5%] max-[1032px]:top-[5%] md:right-[32px] md:top-[32px] size-[40px] md:size-[48px] outline-none focus:outline-none max-[1032px]:z-50 md:z-10 cursor-pointer transition-transform hover:scale-110 max-[1440px]:hidden max-[1032px]:!block" role="button" tabIndex={0} data-name="bytesize:close">
      <svg className="absolute block inset-0 size-full" fill="none" height="56" preserveAspectRatio="none" viewBox="0 0 56 56" width="56">
        <g id="bytesize:close" opacity="0.8">
          <path d={svgPaths.p32dc2280} id="Vector" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
        </g>
      </svg>
    </div>
  );
}

export default function BloomBlossom() {
  const [isDesktop, setIsDesktop] = useState(() => 
    typeof window !== "undefined" ? window.innerWidth >= 1033 : true
  );
  const [scale, setScale] = useState(() => 
    typeof window !== "undefined" ? Math.min(1, (window.innerWidth - 200) / 1800) : 1
  );

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1033);
      setScale(Math.min(1, (window.innerWidth - 200) / 1800));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="bg-[rgba(0,0,0,0.8)] flex md:items-center md:justify-center fixed inset-0 size-full z-50 max-[1032px]:overflow-y-auto overflow-hidden" data-name="Bloom_BLOSSOM">
      <div 
        className="w-full h-full md:w-auto md:h-auto relative"
        style={isDesktop ? { transform: `scale(${scale})`, transformOrigin: "center" } : {}}
      >
        <Bloom />
        <BytesizeCloseInside />
      </div>
      <BytesizeClose />
    </div>
  );
}

function BytesizeCloseInside() {
  return (
    <div className="absolute right-[32px] top-[32px] size-[48px] outline-none focus:outline-none z-50 cursor-pointer transition-transform hover:scale-110 hidden max-[1440px]:block max-[1032px]:!hidden" role="button" tabIndex={0} data-name="bytesize:close">
      <svg className="absolute block inset-0 size-full" fill="none" height="56" preserveAspectRatio="none" viewBox="0 0 56 56" width="56">
        <g id="bytesize:close" opacity="0.8">
          <path d={svgPaths.p32dc2280} id="Vector" stroke="#333333" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
        </g>
      </svg>
    </div>
  );
}
