import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import data from "@/asset/data/data.json";

import iconZoomIn from "@/asset/icon/zoom_in.png";
import iconZoomOut from "@/asset/icon/zoom_out.png";

// Import all images in the collections folder
const allImages = import.meta.glob('/src/asset/collections/**/*.{png,jpg,jpeg}', { eager: true, import: 'default' });

function getImageUrl(folderName: string) {
  if (!folderName) return null;
  
  // The folderName in data.json (e.g. "08_Product_Name") might have a different
  // numeric prefix than the actual file (e.g. "01_Product_Name_01.png").
  // So we strip the leading number and underscore to match the base name.
  const baseNameMatch = folderName.match(/^\d+_(.+)$/);
  const baseName = baseNameMatch ? baseNameMatch[1] : folderName;
  
  const matchingKeys = Object.keys(allImages).filter(k => k.includes(baseName));
  
  const pngMatch = matchingKeys.find(k => k.endsWith(`.png`));
  const thumbMatch = matchingKeys.find(k => k.endsWith(`_thumb600.jpg`));
  const jpgMatch = matchingKeys.find(k => k.endsWith(`.jpg`) && !k.endsWith(`_thumb600.jpg`));
  
  // Specific override for Blossom/Aire/Rope/String/Pleats/Arc items to use JPG thumbnails
  const forceThumbJpg = baseName.includes('14K_18K_Lumi_Blossom_Earrings_Lab_Grown_Diamond') ||
                        baseName.includes('14K_18K_Flo_Blossom_Earrings_Lab_Grown_Diamond') ||
                        baseName.includes('14K_18K_Flo_Blossom_Long_Earrings_Lab_Grown_Diamond') ||
                        baseName.includes('14K_Della_Aire_Butterfly_Piercing_Lab_Grown_Diamond_1_Piece') ||
                        baseName.includes('14K_18K_Della_Aire_Butterfly_Earrings_Lab_Grown_Diamond') ||
                        baseName.includes('14K_18K_Luche_Aire_Butterfly_Drop_Hoop_Earrings_Lab_Grown_Diamond') ||
                        baseName.includes('14K_18K_Rope_Belly_Natural_Stone_Ring_Lab_Grown_Diamond_3_Type_Red') ||
                        baseName.includes('14K_18K_String_Marquise_Cut_Lab_Grown_Diamond_Charm_Pendant_5pt_1_Carat') ||
                        baseName.includes('14K_18K_String_Marquise_Cut_Lab_Grown_Diamond_Hoop_Earrings_3pt') ||
                        baseName.includes('14K_18K_String_Marquise_Cut_Lab_Grown_Diamond_Bracelet_5pt') ||
                        baseName.includes('14K_18K_String_Marquise_Cut_Lab_Grown_Diamond_Ring_5pt_1_Carat') ||
                        baseName.includes('14K_18K_String_Lab_Grown_Diamond_5pt_Hoop_Earrings') ||
                        baseName.includes('14K_18K_Pleats_Dome_Hollow_Ring') ||
                        baseName.includes('14K_18K_Arc_Lab_Grown_Diamond_1_Carat_Horseshoe_Hoop_Earrings') ||
                        baseName.includes('14K_18K_Volume_Point_String_Chain_Bracelet_Lab_Grown_Diamond_2_Type') ||
                        baseName.includes('14K_18K_Rope_Lab_Grown_Diamond_Moiring_Pendant_4_Type');

  if (forceThumbJpg && thumbMatch) return allImages[thumbMatch] as string;
  if (forceThumbJpg && jpgMatch) return allImages[jpgMatch] as string;

  // Always prefer PNG (누끼컷) as requested by the user
  if (pngMatch) return allImages[pngMatch] as string;
  if (thumbMatch) return allImages[thumbMatch] as string;
  if (jpgMatch) return allImages[jpgMatch] as string;
  
  // Fallback to any matched file
  if (matchingKeys.length > 0) return allImages[matchingKeys[0]] as string;
  
  return null;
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

interface Product {
  no: number;
  displayNo: string;
  sourceName: string;
  englishName: string;
  folderName: string;
  imageDirectory?: string;
  summaryKo?: string;
  summaryEn?: string;
}

interface DynamicRightPanelProps {
  lineId: string;
}

export default function DynamicRightPanel({ lineId }: DynamicRightPanelProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Find the products for this line
  const { line, collection } = useMemo(() => {
    for (const c of data.collections) {
      const l = c.lines.find(l => l.id === lineId);
      if (l) return { line: l, collection: c };
    }
    return { line: null, collection: null };
  }, [lineId]);

  const products = line?.products || [];
  const activeProduct = products[activeIdx] || null;
  const activeImgUrl = activeProduct ? getImageUrl(activeProduct.folderName) : null;

  // Reset active index when line changes
  useEffect(() => {
    setActiveIdx(0);
    setScrollProgress(0);
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  }, [lineId]);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -252, behavior: 'smooth' }); // 240 + 12 gap
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 252, behavior: 'smooth' });
    }
  };
  
  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(scrollLeft / maxScroll);
      }
    }
  };

  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handlePointerMove = useCallback((e: MouseEvent) => {
    if (!isDragging.current || !trackRef.current || !scrollRef.current) return;
    const trackRect = trackRef.current.getBoundingClientRect();
    const trackWidth = trackRect.width;
    const thumbWidth = trackWidth * 0.3; // 30% width
    const maxThumbLeft = trackWidth - thumbWidth;
    let newThumbLeft = e.clientX - trackRect.left - (thumbWidth / 2);
    newThumbLeft = Math.max(0, Math.min(newThumbLeft, maxThumbLeft));
    const progress = maxThumbLeft > 0 ? newThumbLeft / maxThumbLeft : 0;
    const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
    scrollRef.current.scrollLeft = progress * maxScroll;
  }, []);

  const handlePointerUp = useCallback(() => {
    isDragging.current = false;
    document.removeEventListener('mousemove', handlePointerMove);
    document.removeEventListener('mouseup', handlePointerUp);
  }, [handlePointerMove]);

  const handlePointerDown = (e: React.MouseEvent | React.PointerEvent) => {
    isDragging.current = true;
    document.addEventListener('mousemove', handlePointerMove);
    document.addEventListener('mouseup', handlePointerUp);
    
    if (trackRef.current && scrollRef.current) {
      const trackRect = trackRef.current.getBoundingClientRect();
      const trackWidth = trackRect.width;
      const thumbWidth = trackWidth * 0.3;
      const maxThumbLeft = trackWidth - thumbWidth;
      let newThumbLeft = e.clientX - trackRect.left - (thumbWidth / 2);
      newThumbLeft = Math.max(0, Math.min(newThumbLeft, maxThumbLeft));
      const progress = maxThumbLeft > 0 ? newThumbLeft / maxThumbLeft : 0;
      const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
      scrollRef.current.scrollLeft = progress * maxScroll;
    }
  };

  const [isMobileDetailOpen, setIsMobileDetailOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  if (!line || !collection) return null;

  return (
    <div 
      className={`md:flex md:flex-col md:gap-[38px] md:items-start md:relative md:shrink-0 md:flex-1 min-w-0 md:h-[770px] flex flex-col max-[1032px]:relative max-[1032px]:mt-[-120px] max-[1032px]:z-[60] md:static bottom-0 left-0 w-full ${isZoomed ? 'z-[200]' : 'z-10'}`} 
      data-name="Line_Box_Right"
    >
      
      {/* --- DESKTOP TOP SECTION / MOBILE DETAIL MODAL --- */}
      <div 
        className={`
          // Desktop styles
          md:flex md:flex-row md:gap-[29px] md:items-center md:relative md:w-full md:h-auto md:p-0 md:bg-transparent md:z-auto md:overflow-visible
          // Mobile styles
          ${isMobileDetailOpen ? 'flex' : 'hidden'} 
          fixed inset-0 z-[100] flex-col bg-white overflow-y-auto
        `}
      >
        {/* Close button for mobile */}
        <button 
          className="md:hidden absolute top-[5%] right-[5%] z-50 size-[40px]"
          onClick={() => setIsMobileDetailOpen(false)}
        >
          <svg className="block size-full" viewBox="0 0 40 40" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="6" y1="6" x2="34" y2="34"></line>
            <line x1="34" y1="6" x2="6" y2="34"></line>
          </svg>
        </button>

        {/* Big Image */}
        <div 
          className="md:size-[460px] md:bg-[#f5f5f5] md:relative md:shrink-0 w-full h-[70vh] bg-[#f5f5f5] relative shrink-0 group cursor-pointer"
          onClick={() => setIsZoomed(true)}
        >
          {activeImgUrl && (
            <img loading="lazy" decoding="async" alt={activeProduct?.englishName} className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={activeImgUrl} />
          )}
          
          {/* Zoom In Button (PC Only) */}
          <button 
            className="hidden md:flex absolute right-[5%] bottom-[5%] w-[40px] h-[40px] sm:w-[2.5vw] sm:h-[2.5vw] lg:w-[40px] lg:h-[40px] z-20 items-center justify-center transition-opacity hover:opacity-70 pointer-events-none"
          >
            <img loading="lazy" decoding="async" src={iconZoomIn} alt="Zoom In" className="w-full h-full object-contain" />
          </button>
        </div>

        {/* Text Info */}
        <div className="md:h-[460px] md:w-[590px] md:px-0 md:justify-between flex flex-col items-start justify-center text-left w-full px-[32px] pt-[30px] gap-[20px] bg-white relative z-10">
          <div className="content-stretch flex items-center justify-between leading-[normal] relative shrink-0 w-full whitespace-nowrap md:whitespace-nowrap flex-wrap gap-2">
            <p className="font-['Cormorant:Medium',sans-serif] font-medium relative shrink-0 text-[#444] text-[20px] md:text-[24px] uppercase">
              {line.name}
            </p>
            <p className="font-['Cormorant:SemiBold_Italic',sans-serif] font-semibold italic relative shrink-0 text-[16px] md:text-[20px] text-[rgba(68,68,68,0.6)]">
              {line.description}
            </p>
          </div>

          <div className="content-stretch flex flex-col gap-[12px] md:gap-[20px] items-start md:items-center relative shrink-0 text-[#111] w-full">
            <div className="font-['Cormorant:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[24px] md:text-[40px] w-full whitespace-pre-wrap text-left">
              <p className="mb-0">{activeProduct?.englishName || ""}</p>
            </div>
            <p className="font-['Cormorant:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[14px] md:text-[20px] w-full text-left">
              {activeProduct?.summaryEn || ""}
            </p>
          </div>
        </div>
      </div>

      {/* --- DESKTOP BOTTOM CAROUSEL / MOBILE BOTTOM SHEET GRID --- */}
      <div 
        className="
          md:flex md:flex-col md:gap-[18px] md:items-start md:relative w-full min-w-0 md:h-auto md:rounded-none md:bg-transparent md:p-0
          flex flex-col gap-[24px] items-center bg-white rounded-t-[40px] px-[16px] pt-[24px] pb-[40px] relative w-full max-[1032px]:min-h-[100vh]
        "
      >
        {/* Mobile handle bar */}
        <div className="md:hidden bg-[#d9d9d9] h-[6px] relative rounded-[20px] shrink-0 w-[45vw] max-w-[180px]" />

        {/* Scroll Bar / Arrows (Desktop Only) */}
        <div className="hidden md:flex content-stretch gap-[30px] items-center justify-center relative shrink-0 w-full select-none pr-[30px]">
          <button className="cursor-pointer hover:opacity-70 transition-opacity" onClick={scrollLeft}>
            <TeenyiconsLeftOutline />
          </button>
          <div 
            ref={trackRef}
            className="bg-[rgba(17,17,17,0.2)] flex-[1_0_0] h-[2px] min-w-px relative mx-[24px] cursor-pointer"
            onPointerDown={handlePointerDown}
            onTouchStart={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
          >
            <div 
              className="absolute bg-[#111111] h-[2px] top-0 pointer-events-none"
              style={{ 
                width: '30%', 
                left: `${scrollProgress * 70}%`
              }} 
            />
          </div>
          <button className="cursor-pointer hover:opacity-70 transition-opacity" onClick={scrollRight}>
            <TeenyiconsRightOutline />
          </button>
        </div>

        {/* Thumbnail Row */}
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          onTouchStart={(e) => e.stopPropagation()}
          onTouchEnd={(e) => e.stopPropagation()}
          className="
            md:content-stretch md:flex md:items-start md:relative md:shrink-0 md:w-full md:overflow-x-auto md:overflow-y-hidden md:hide-scrollbar md:scroll-smooth md:max-h-none md:pb-0
            w-full pb-[20px] hide-scrollbar
          "
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style>{`.hide-scrollbar::-webkit-scrollbar { display: none; }`}</style>
          
          <div className="
            md:flex md:gap-[12px] md:min-w-min md:pr-[24px] md:grid-cols-none md:grid-rows-none
            grid grid-cols-2 gap-[10px] w-full
          ">
            {products.map((p, i) => {
            const imgUrl = getImageUrl(p.folderName);
            const isActive = i === activeIdx;

            return (
              <div 
                key={p.no} 
                className="relative shrink-0 aspect-square md:size-[260px] cursor-pointer transition-opacity duration-300 bg-[#f5f5f5]"
                onClick={() => {
                  setActiveIdx(i);
                  // Open mobile detail modal when clicked on mobile
                  if (typeof window !== "undefined" && window.innerWidth < 1024) {
                    setIsMobileDetailOpen(true);
                  }
                }}
                onMouseEnter={() => {
                  if (typeof window !== "undefined" && window.innerWidth >= 1024) {
                    setActiveIdx(i);
                  }
                }}
              >
                {imgUrl && (
                  <img loading="lazy" decoding="async" alt={p.englishName} className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgUrl} />
                )}
                {/* Dark overlay for unselected items */}
                {!isActive && (
                  <div className="hidden md:block absolute bg-[rgba(0,0,0,0.1)] inset-0 transition-opacity duration-300 hover:bg-transparent" />
                )}
              </div>
            );
          })}
          </div>
        </div>
      </div>

      {/* Zoom Modal (PC Only) */}
      {isZoomed && activeImgUrl && (
        <div className="hidden md:flex fixed inset-0 z-[200] items-center justify-center bg-transparent pointer-events-none">
          {/* Zoomed Image Container */}
          <div 
            className="relative w-[90vw] max-w-[780px] aspect-square border-[2px] border-[#111] shadow-[12px_12px_20px_0_rgba(0,0,0,0.30)] bg-[#f5f5f5] flex items-center justify-center pointer-events-auto cursor-pointer"
            onClick={() => setIsZoomed(false)}
          >
            <img loading="lazy" decoding="async" src={activeImgUrl} alt={activeProduct?.englishName} className="w-full h-full object-cover pointer-events-none" />
            
            {/* Zoom Out Button */}
            <button 
              className="absolute right-[5%] bottom-[5%] w-[72px] h-[72px] sm:w-[5vw] sm:h-[5vw] lg:w-[72px] lg:h-[72px] z-20 items-center justify-center transition-opacity hover:opacity-70 pointer-events-none"
            >
              <img loading="lazy" decoding="async" src={iconZoomOut} alt="Zoom Out" className="w-full h-full object-contain" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
