import { useState, useEffect } from "react";
import svgPaths from "./assets/svgPaths";
import imgImage28 from "@/asset/hero/hero-bg.png";
import imgImage10 from "@/asset/hero/hero-light.png";
import img01Bloom from "@/asset/collections/collection-bloom.png";
import img02TheLine from "@/asset/collections/collection-theline.png";
import img03Arc from "@/asset/collections/collection-arc.png";
import img04Relief from "@/asset/collections/collection-relief.png";
import img05Sunlit from "@/asset/collections/collection-sunlit.png";
import imgDiheirLogoOg1 from "@/asset/common/footer-logo.png";

function DorocyLogo({ viewportCanvasHeight }: { viewportCanvasHeight: number }) {
  return (
    <div 
      className="absolute left-[50%] z-[100] pointer-events-none" 
      style={{ 
        top: `${viewportCanvasHeight / 2}px`, 
        width: `603px`, 
        height: `76px`,
        transform: 'translate(-50%, -50%)'
      }}
      data-name="dorocy_logo_최종 1"
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 603 76" width="100%" height="100%">
        <g clipPath="url(#clip0_0_16)" id="dorocy_logo_á„Žá…¬á„Œá…©á†¼ 1">
          <path d={svgPaths.p1e0f9f80} fill="white" id="Vector" />
          <path d={svgPaths.p13ff2780} fill="white" id="Vector_2" />
          <path d={svgPaths.p3bd4e130} fill="white" id="Vector_3" />
          <path d={svgPaths.pfb97900} fill="white" id="Vector_4" />
          <path d={svgPaths.p256c3000} fill="white" id="Vector_5" />
          <path d={svgPaths.p2b6c8100} fill="white" id="Vector_6" />
        </g>
        <defs>
          <clipPath id="clip0_0_16">
            <rect fill="white" height="76" width="603" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[30px] items-center justify-center relative shrink-0 whitespace-nowrap">
      <div className="bg-clip-text flex flex-col font-['Cormorant_Infant:Medium_Italic',sans-serif] font-medium justify-center relative shrink-0 text-[220px] tracking-[-4.4px]" style={{ backgroundImage: "linear-gradient(180.02239387940665deg, rgb(255, 255, 255) 50%, rgb(197, 197, 197) 78.69%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
        <p className="leading-none">5</p>
      </div>
      <div className="bg-clip-text flex flex-col font-['Cormorant:SemiBold_Italic',sans-serif] font-semibold justify-center relative shrink-0 text-[100px] tracking-[-2px]" style={{ backgroundImage: "linear-gradient(179.99997902340817deg, rgb(255, 255, 255) 53.297%, rgb(197, 197, 197) 75%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
        <p className="leading-[1.3]">distinct forms.</p>
      </div>
    </div>
  );
}

function Frame6(props: { offset: number }) {
  return (
    <div className="-translate-x-1/2 [word-break:break-word] absolute content-stretch flex flex-col gap-[20px] italic items-center justify-center leading-[0] left-[calc(50%+0.5px)] text-[transparent] text-center w-[1235px]" style={{ top: `${3607 + props.offset}px` }}>
      <div className="bg-clip-text flex flex-col font-['Cormorant:SemiBold_Italic',sans-serif] font-semibold justify-center min-w-full relative shrink-0 text-[100px] tracking-[-2px] w-[min-content]" style={{ backgroundImage: "linear-gradient(180.00002411374277deg, rgb(255, 255, 255) 50%, rgb(197, 197, 197) 74.725%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
        <p className="leading-[1.3]">This light unfolds through</p>
      </div>
      <Frame5 />
    </div>
  );
}

function Component01SectionIntro() {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState(0);
  const [viewportCanvasHeight, setViewportCanvasHeight] = useState(1080);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateScale = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      
      const newScale = window.innerWidth / 1920;
      setScale(newScale);
      
      const vhCanvas = window.innerHeight / newScale;
      setViewportCanvasHeight(vhCanvas);
      
      const requiredVideoHeight = vhCanvas + 791;
      setOffset(requiredVideoHeight - 1871);
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div className="w-full flex justify-center bg-[#040404]" data-name="01_Section_Intro">
      <div 
        className="relative overflow-hidden w-full" 
        style={{ height: `${(4160 + offset) * scale}px` }}
      >
        
        {/* Layer 1: Scaled Background */}
        <div 
          className="absolute top-0 left-[50%] w-[1920px]"
          style={{ 
            height: `${4160 + offset}px`,
            transform: `translate(-50%, 0) scale(${scale})`, 
            transformOrigin: 'top center',
            backgroundImage: "linear-gradient(90deg, rgb(4, 4, 4) 0%, rgb(4, 4, 4) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)",
            pointerEvents: 'none'
          }}
        >
          <div className="absolute flex h-[2710.573px] items-center justify-center left-[50%] -translate-x-1/2 w-[1538.438px]" style={{ top: `${501 + offset}px` }}>
            <div className="flex-none rotate-[-179.57deg]">
              <div className="h-[2699.341px] relative w-[1518.379px]" data-name="image 28">
                <img alt="" loading="lazy" decoding="async" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage28} />
              </div>
            </div>
          </div>
          <div className="absolute flex h-[1678px] items-center justify-center left-[50%] -translate-x-1/2 top-[132px] w-[1709px]">
            <div className="-scale-y-100 flex-none">
              <div className="h-[1678px] relative w-[1709px]">
                <div 
                  className="absolute inset-0 pointer-events-none" 
                  style={{ 
                    background: "radial-gradient(50% 50% at 50% 50%, rgba(236,233,228,0.2) 0%, rgba(236,233,228,0) 100%)",
                    transform: "scale(1.5)"
                  }} 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Layer 2: Unscaled Video Container (Prevents Safari GPU memory crash) */}
        <div 
          className="absolute top-0 left-[50%] w-full overflow-hidden pointer-events-none" 
          style={{ 
            height: `${(1871 + offset) * scale}px`,
            transform: 'translateX(-50%)',
            borderBottomLeftRadius: `${6500 * scale}px`,
            borderBottomRightRadius: `${6500 * scale}px`
          }}
        >
          {/* PC Video (16:9) */}
          {!isMobile && (
            <div className="absolute inset-0 w-full h-full pointer-events-none">
              <iframe 
                src="https://player.vimeo.com/video/1219125379?badge=0&autopause=0&player_id=0&app_id=58479&muted=1&background=1&autoplay=1&loop=1" 
                frameBorder="0" 
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media" 
                style={{ 
                  position: 'absolute', 
                  top: '50%', 
                  left: '50%', 
                  width: `${Math.max(window.innerWidth, (1871 + offset) * scale * (16 / 9))}px`, 
                  height: `${Math.max(window.innerWidth, (1871 + offset) * scale * (16 / 9)) * (9 / 16)}px`, 
                  transform: 'translate(-50%, -50%)' 
                }} 
                title="PC Video">
              </iframe>
            </div>
          )}
          
          {/* Mobile Video (9:16) */}
          {isMobile && (
            <div className="absolute inset-0 w-full h-full pointer-events-none">
              <iframe 
                src="https://player.vimeo.com/video/1219125333?badge=0&autopause=0&player_id=0&app_id=58479&muted=1&background=1&autoplay=1&loop=1" 
                frameBorder="0" 
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media" 
                style={{ 
                  position: 'absolute', 
                  top: '50%', 
                  left: '50%', 
                  width: `${Math.max(window.innerWidth, (1871 + offset) * scale * (9 / 16))}px`, 
                  height: `${Math.max(window.innerWidth, (1871 + offset) * scale * (9 / 16)) * (16 / 9)}px`, 
                  transform: 'translate(-50%, -50%)' 
                }} 
                title="Mobile Video">
              </iframe>
            </div>
          )}
          
          <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none" style={{ borderBottomLeftRadius: `${6500 * scale}px`, borderBottomRightRadius: `${6500 * scale}px` }} />
        </div>

        {/* Layer 3: Scaled Foreground UI */}
        <div 
          className="absolute top-0 left-[50%] w-[1920px]"
          style={{ 
            height: `${4160 + offset}px`,
            transform: `translate(-50%, 0) scale(${scale})`, 
            transformOrigin: 'top center',
            pointerEvents: 'none'
          }}
        >
          <p className="absolute left-[50%] -translate-x-1/2 font-['Cormorant:Medium',sans-serif] font-medium leading-[1.3] text-[360px] text-center text-white tracking-[-7.2px] whitespace-nowrap drop-shadow-lg z-10" style={{ top: `${1522 + offset}px` }}>
            Light
          </p>
          <p className="absolute left-[50%] -translate-x-1/2 font-['Cormorant:Medium_Italic',sans-serif] font-medium italic leading-[1.4] text-[56px] text-center text-white tracking-[-0.8px] whitespace-nowrap" style={{ top: `${2656 + offset}px` }}>
            Dorocy reimagines light through the changing rhythms of life and time,
            <br aria-hidden className="block" />
            designing jewelry where personal taste and memories become part of its story.
          </p>
          
          <div className="absolute left-[50%] -translate-x-1/2 size-[932px]" style={{ top: `${3025 + offset}px` }} data-name="image 10">
            <img alt="" loading="lazy" decoding="async" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage10} />
          </div>
          
          <div className="pointer-events-auto">
            <Frame6 offset={offset} />
            <DorocyLogo viewportCanvasHeight={viewportCanvasHeight} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Component01Bloom() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] max-[1200px]:h-[100vh] max-[1200px]:sticky max-[1200px]:top-0 max-[1200px]:w-full max-[1200px]:flex-none max-[1200px]:transform-gpu h-[1080px] items-center pt-[29px] relative flex-1 min-[1200px]:hover:flex-[1.5] cursor-pointer overflow-hidden group bg-white" data-name="01_Bloom">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover size-full" src={img01Bloom} />
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(180deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0) 30%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 384 1080' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.20000000298023224'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(1.1757e-15 54 -19.2 3.3065e-15 192 540)'><stop stop-color='rgba(0,0,0,0)' offset='0.63467'/><stop stop-color='rgba(0,0,0,1)' offset='1'/></radialGradient></defs></svg>\")" }} />
      </div>
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none" />
      <p className="[word-break:break-word] font-['Cormorant_Infant:SemiBold',sans-serif] font-semibold leading-[1.3] relative shrink-0 text-[60px] text-center text-white tracking-[-1.2px] whitespace-nowrap">01</p>
      <p className="[word-break:break-word] font-['Cormorant:SemiBold',sans-serif] font-semibold leading-[1.3] relative shrink-0 text-[60px] text-white tracking-[-1.2px] whitespace-nowrap">Bloom</p>
    </div>
  );
}

function Component02TheLine() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] max-[1200px]:h-[100vh] max-[1200px]:sticky max-[1200px]:top-0 max-[1200px]:w-full max-[1200px]:flex-none max-[1200px]:transform-gpu h-[1080px] items-center pt-[29px] relative flex-1 min-[1200px]:hover:flex-[1.5] cursor-pointer overflow-hidden group bg-white" data-name="02_The_Line">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover size-full" src={img02TheLine} />
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(180deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 30%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 384 1080' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.20000000298023224'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(1.1757e-15 54 -19.2 3.3065e-15 192 540)'><stop stop-color='rgba(0,0,0,0)' offset='0.63467'/><stop stop-color='rgba(0,0,0,1)' offset='1'/></radialGradient></defs></svg>\")" }} />
      </div>
      <p className="[word-break:break-word] font-['Cormorant_Infant:SemiBold',sans-serif] font-semibold leading-[1.3] relative shrink-0 text-[60px] text-center text-white tracking-[-1.2px] whitespace-nowrap">02</p>
      <p className="[word-break:break-word] font-['Cormorant:SemiBold',sans-serif] font-semibold leading-[1.3] relative shrink-0 text-[60px] text-white tracking-[-1.2px] whitespace-nowrap">The Line</p>
    </div>
  );
}

function Component03Arc() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] max-[1200px]:h-[100vh] max-[1200px]:sticky max-[1200px]:top-0 max-[1200px]:w-full max-[1200px]:flex-none max-[1200px]:transform-gpu h-[1080px] items-center pt-[29px] relative flex-1 min-[1200px]:hover:flex-[1.5] cursor-pointer overflow-hidden group bg-white" data-name="03_Arc">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover size-full" src={img03Arc} />
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(180deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0) 30%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 384 1080' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.20000000298023224'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(1.1757e-15 54 -19.2 3.3065e-15 192 540)'><stop stop-color='rgba(0,0,0,0)' offset='0.63467'/><stop stop-color='rgba(0,0,0,1)' offset='1'/></radialGradient></defs></svg>\")" }} />
      </div>
      <p className="[word-break:break-word] font-['Cormorant_Infant:SemiBold',sans-serif] font-semibold leading-[1.3] relative shrink-0 text-[60px] text-center text-white tracking-[-1.2px] whitespace-nowrap">03</p>
      <p className="[word-break:break-word] font-['Cormorant:SemiBold',sans-serif] font-semibold leading-[1.3] relative shrink-0 text-[60px] text-white tracking-[-1.2px] whitespace-nowrap">Arc</p>
    </div>
  );
}

function Component04Relief() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] max-[1200px]:h-[100vh] max-[1200px]:sticky max-[1200px]:top-0 max-[1200px]:w-full max-[1200px]:flex-none max-[1200px]:transform-gpu h-[1080px] items-center pt-[29px] relative flex-1 min-[1200px]:hover:flex-[1.5] cursor-pointer overflow-hidden group bg-white" data-name="04_Relief">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover size-full" src={img04Relief} />
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(180deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0) 30%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 384 1080' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.20000000298023224'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(1.1757e-15 54 -19.2 3.3065e-15 192 540)'><stop stop-color='rgba(0,0,0,0)' offset='0.63467'/><stop stop-color='rgba(0,0,0,1)' offset='1'/></radialGradient></defs></svg>\")" }} />
      </div>
      <p className="[word-break:break-word] font-['Cormorant_Infant:SemiBold',sans-serif] font-semibold leading-[1.3] relative shrink-0 text-[60px] text-center text-white tracking-[-1.2px] whitespace-nowrap">04</p>
      <p className="[word-break:break-word] font-['Cormorant:SemiBold',sans-serif] font-semibold leading-[1.3] relative shrink-0 text-[60px] text-white tracking-[-1.2px] whitespace-nowrap">Relief</p>
    </div>
  );
}

function Component05Sunlit() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] max-[1200px]:h-[100vh] max-[1200px]:sticky max-[1200px]:top-0 max-[1200px]:w-full max-[1200px]:flex-none max-[1200px]:transform-gpu h-[1080px] items-center pt-[29px] relative flex-1 min-[1200px]:hover:flex-[1.5] cursor-pointer overflow-hidden group bg-white" data-name="05_Sunlit">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover size-full" src={img05Sunlit} />
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(180deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 30%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 384 1080' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.20000000298023224'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(1.1757e-15 54 -19.2 3.3065e-15 192 540)'><stop stop-color='rgba(0,0,0,0)' offset='0.63467'/><stop stop-color='rgba(0,0,0,1)' offset='1'/></radialGradient></defs></svg>\")" }} />
      </div>
      <p className="[word-break:break-word] font-['Cormorant_Infant:SemiBold',sans-serif] font-semibold leading-[1.3] relative shrink-0 text-[60px] text-center text-white tracking-[-1.2px] whitespace-nowrap">05</p>
      <p className="[word-break:break-word] font-['Cormorant:SemiBold',sans-serif] font-semibold leading-[1.3] relative shrink-0 text-[60px] text-white tracking-[-1.2px] whitespace-nowrap">Sunlit</p>
    </div>
  );
}

function Component02SectionCollection() {
  return (
    <div className="bg-white content-stretch flex max-[1200px]:flex-col max-[1200px]:h-auto h-[1080px] items-start overflow-clip relative shrink-0 w-full" data-name="02_Section_Collection">
      <Component01Bloom />
      <Component02TheLine />
      <Component03Arc />
      <Component04Relief />
      <Component05Sunlit />
    </div>
  );
}

function Frame() {
  return (
    <div className="[word-break:break-word] capitalize content-stretch flex flex-col font-['Dream_Avenue:Regular',sans-serif] gap-[60px] items-start leading-[1.3] not-italic relative shrink-0 text-[#c1c4ad] text-[40px] tracking-[-0.8px] w-full">
      <p className="min-w-full relative shrink-0 w-[min-content]">home</p>
      <p className="relative shrink-0 whitespace-nowrap">Information</p>
      <p className="relative shrink-0 whitespace-nowrap">Privacy Policy</p>
      <p className="relative shrink-0 whitespace-nowrap">Terms of Use</p>
      <p className="relative shrink-0 whitespace-nowrap">Quality Care</p>
      <p className="min-w-full relative shrink-0 w-[min-content]">contact</p>
    </div>
  );
}

function SiYoutubeLine() {
  return (
    <div className="relative shrink-0 size-[72px]" data-name="si:youtube-line">
      <svg className="absolute block inset-0 size-full" fill="none" height="72" preserveAspectRatio="none" viewBox="0 0 72 72" width="72">
        <g id="si:youtube-line">
          <path d={svgPaths.p22cf2000} id="Vector" stroke="#C1C4AD" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[12.5%]" data-name="Group">
      <div className="absolute inset-[-1.39%]">
        <svg className="block size-full" fill="none" height="55.5" preserveAspectRatio="none" viewBox="0 0 55.5 55.5" width="55.5">
          <g id="Group">
            <path d={svgPaths.p2a5fff20} id="Vector" stroke="#C1C4AD" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p149a5a80} id="Vector_2" stroke="#C1C4AD" strokeWidth="1.5" />
            <path d="M44.25 11.28L44.28 11.247" id="Vector_3" stroke="#C1C4AD" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function IconoirInstagram() {
  return (
    <div className="overflow-clip relative shrink-0 size-[72px]" data-name="iconoir:instagram">
      <Group />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[24px] items-center justify-center relative shrink-0 w-full">
      <SiYoutubeLine />
      <IconoirInstagram />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[168px]">
      <p className="[word-break:break-word] capitalize font-['Dream_Avenue:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#c1c4ad] text-[40px] tracking-[-0.8px] w-full">SNS</p>
      <Frame1 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[80px] items-start left-[110px] top-[760px] w-[224px]">
      <Frame />
      <Frame2 />
    </div>
  );
}

function DorocyLogo1() {
  return (
    <div className="h-auto w-[85vw] max-w-[400px] lg:max-w-none lg:w-[clamp(400px,31.4vw,603px)] relative shrink-0" data-name="dorocy_logo_최종 1">
      <svg className="block w-full h-auto" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 258.81 32.42">
        <g opacity="0.4">

          <path d="M13.42.04c6.45,0,11.31,1.32,14.58,4.29,2.53,2.29,4.46,5.84,4.46,10.55,0,5.98-2.48,10.31-6.41,13.22-3.77,2.82-9.03,4.08-15.38,4.08l-10.48.1v-1.56c2.86-.25,2.4-.79,2.4-4.97V6.51c.01-4.23.62-4.56-2.59-4.71V.15S13.42.04,13.42.04ZM8.34,25.05c0,3.7,1.19,4.77,4.86,4.77,8.09,0,12.7-5.7,12.71-14.06,0-4.86-1.68-8.9-4.76-11.14-2.18-1.8-4.91-2.41-8.44-2.41-2.03,0-3.22.34-3.62.68-.45.39-.74.85-.74,2.55v19.61Z" fill="white" />
          <path d="M64,.06c8.67,0,16.11,6.32,16.1,15.71,0,10.17-7.59,16.39-16.74,16.39-9.43,0-16.39-6.79-16.39-15.89C46.99,8,53.2.06,63.96.06h.05ZM63.01,2.53c-5.17,0-9.57,4.52-9.58,12.69,0,8.03,4.31,14.38,10.89,14.39,5.02,0,9.34-4.21,9.34-12.69,0-9.19-4.59-14.38-10.61-14.38h-.05Z" fill="white" />
          <path d="M154.62,0c8.7,0,16.17,6.35,16.17,15.77,0,10.21-7.62,16.46-16.8,16.45-9.47,0-16.46-6.81-16.45-15.95C137.54,7.97,143.77,0,154.57,0h.05ZM153.62,2.48c-5.19,0-9.61,4.54-9.61,12.74,0,8.06,4.32,14.44,10.93,14.44,5.04,0,9.37-4.23,9.38-12.74,0-9.22-4.61-14.44-10.65-14.44h-.05Z" fill="white" />
          <path d="M122.99,32.42c-.4,0-1.52-.07-2.11-.12-5.31-.2-6.09-1.23-8.27-4.39-1.49-2.24-3.02-5.06-4.51-7.59-.89-1.41-1.78-2.04-3.87-2.04h-1.19s0,7.44,0,7.44c0,4.13-.7,4.7,2.41,4.91v1.56s-10.8-.01-10.8-.01v-1.56c3.26-.28,2.74-.77,2.74-4.9V6.42c.01-4.04-.93-4.48-2.74-4.52V.14s12.08-.09,12.08-.09c4.17,0,6.7.44,8.68,1.8,2.03,1.31,3.37,3.5,3.37,6.57,0,4.28-2.83,6.76-6.4,8.17.84,1.56,2.83,4.86,4.36,7.05,1.78,2.72,2.92,4.18,3.97,5.35,1.19,1.22,1.3,1.43,2.32,2l-.02,1.43ZM104.77,16.44c2.38,0,4.07-.34,5.31-1.31,1.79-1.46,2.53-3.4,2.53-5.98,0-5.35-3.32-7.25-6.59-7.25-1.39,0-2.13.19-2.48.49-.35.29-.5.83-.5,1.99v12.06s1.73,0,1.73,0Z" fill="white" />
          <path d="M214.8,25.69c-.67,2.29-1.28,3.76-2.14,5.34-1.29.33-5.72,1.26-9.15,1.26-12.77,0-18.2-8.18-18.2-15.75,0-9.86,7.87-16.53,19.36-16.53,4,0,7.58,1.03,8.86,1.27.48,2.66.34,3.56.63,6.41l-1.67.33c-1.71-5.08-4.88-5.98-8.97-6.04-7.67-.11-11.77,6.54-11.78,13.63,0,8.78,5.11,15.12,12.19,14.67,4.41-.28,6.42-.79,9.28-5.25l1.57.65Z" fill="white" />
          <path d="M258.81,1.88c-3.37.34-3.35.95-5.24,3.91-2.08,3.16-3.57,5.59-6.06,10.11-.7,1.26-.84,1.9-.84,3.26v6.51c0,4.33-.71,4.73,3.62,5.01v1.56h-13.4v-1.56c4.16-.16,3.97-.68,3.97-5.01v-5.93c0-1.12.03-1.85-.61-3.06-1.59-2.82-3.42-6.03-6.34-10.99-1.98-3.36-1.96-3.6-4.89-3.94V.1h12.12v1.65c-3.92.22-2.72,1.33-1.95,2.78,1.96,3.71,4.16,7.44,6.25,11.14,1.64-3.06,4.32-7.78,5.61-10.74.94-2.19,1.34-2.78-2.53-3.17V.1s10.29.14,10.29.14v1.65Z" fill="white" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="lg:-translate-x-1/2 relative lg:absolute content-stretch flex flex-col lg:flex-row items-start lg:items-end lg:justify-between lg:left-1/2 lg:top-[338px] w-full max-w-[1674px] px-[32px] py-[60px] lg:px-[80px] lg:py-0 xl:px-[123px] min-[1920px]:px-0 gap-[60px] lg:gap-0 mx-auto">
      <div className="[word-break:break-word] font-['Noto_Serif_KR:Light',sans-serif] font-light leading-[1.8] opacity-60 relative shrink-0 text-[14px] lg:text-[clamp(16px,1.04vw,20px)] text-white tracking-[-0.4px] whitespace-normal lg:whitespace-nowrap">
        <p className="mb-2 lg:mb-0">
          <span className="font-['Cormorant_Infant:Light',sans-serif] leading-[1.3]">2</span>
          <span className="font-['Cormorant:Light',sans-serif] leading-[1.3]">F–</span>
          <span className="font-['Cormorant_Infant:Light',sans-serif] leading-[1.3]">8</span>
          <span className="font-['Cormorant:Light',sans-serif] leading-[1.3]">{`F, Dorocy Building, `}</span>
          <span className="font-['Cormorant_Infant:Light',sans-serif] leading-[1.3]">28</span>
          <span className="font-['Cormorant:Light',sans-serif] leading-[1.3]">{`-gil `}</span>
          <span className="font-['Cormorant_Infant:Light',sans-serif] leading-[1.3]">8</span>
          <span className="font-['Cormorant:Light',sans-serif] leading-[1.3]">, Samil-daero, Jongno-gu, Seoul, Korea</span>
        </p>
        <p className="font-['Cormorant_Infant:Light',sans-serif] leading-[1.3] mb-0">1833-9601</p>
        <p className="font-['Cormorant:Light',sans-serif] leading-[1.3] mb-0">www.dorocy.co.kr</p>
        <p className="font-['Cormorant:Light',sans-serif] leading-[1.3]">@dorocy_official_</p>
      </div>
      <DorocyLogo1 />
    </div>
  );
}

function Component08SectionFooter() {
  return (
    <div className="bg-[#050504] lg:h-[540px] h-auto overflow-clip relative shrink-0 w-full" data-name="08_Section_footer">
      <div className="relative w-full max-w-[1920px] mx-auto h-full">
        <div className="absolute h-[562px] left-[372px] top-[1096px] w-[1548px]" data-name="Diheir_Logo_og 1">
          <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDiheirLogoOg1} />
        </div>
        <Frame3 />
        <Frame4 />
      </div>
    </div>
  );
}

export default function VicenzaoroDorocy() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="vicenzaoro_DOROCY">
      <Component01SectionIntro />
      <Component02SectionCollection />
      <Component08SectionFooter />
    </div>
  );
}