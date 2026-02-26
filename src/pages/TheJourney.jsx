import React, { useState, useEffect } from "react";
import chevron from "../assets/chevron-right-white.png";
import chevronYellow from "../assets/chevron-right-yellow.png";

// images
import img1 from "../assets/Showrooms pictures/Qatar/QTR 03.jpg";
import img2 from "../assets/Showrooms pictures/Qatar/QTR 04.jpeg";
import img3 from "../assets/Showrooms pictures/Floorna/IMG_7686.jpg";
import img4 from "../assets/journey8.jfif";
import img5 from "../assets/Showrooms pictures/Bahrain/BAH 01 (1).jpg";
import img6 from "../assets/Showrooms pictures/Floorna/IMG_7700.jpg";
import img7 from "../assets/Showrooms pictures/Oman/OMN 01 (3).jpeg";
import img8 from "../assets/journey8.jfif";
import img9 from "../assets/Showrooms pictures/UAE/UAE 03.jpg";
import img10 from "../assets/Showrooms pictures/Qatar/QTR 02.jpeg";
import img11 from "../assets/Showrooms pictures/Bahrain/BAH 01 (2).jpg";
import img12 from "../assets/Showrooms pictures/Floorna/Abu Dhabi 01.jpg";
import img13 from "../assets/journey8.jfif";
import img14 from "../assets/journey8.jfif";

const items = [
  { id: 2007, image: img1, title: "THE LAUNCH OF 4K", description: "The launch of 4K manufacturing facility in Qatar. An advanced wood service providing facility using the latest technologies and products to cater the largescale projects sector as well as the retail segment within the furniture and interior design industries" },
  { id: 2009, image: img2, title: "SECOND 4K BRANCH", description: "A new building materials division, 4K Building Materials, was established in Qatar to solely handle the sale of high-end decorative boards and furniture fittings." },
  { id: 2010, image: img3, title: "NEW UAE BRANCH", description: "Opening of 4K Building Materials in the UAE. To meet the local market needs for the same hightend portfolio of woodbased products and accessories in the Emirates and Oman." },
  { id: 2014, image: img4, title: "4K OPENS IN KSA", description: "The Eastern region of KSA witnessed the opening of 4K Building Materials, with sales offices and fully fledged team to run the operations and serve the saudi market. " },
  { id: 2015, image: img5, title: "4K SERVING BAHRAIN", description: "As part of our expansion in the GCC, our operations started in Bahrain with a range of wood-based products, furniture fittings and accessories. " },
  { id: 2016, image: img6, title: "LAUNCHING IN DUBAI", description: "We felt the need for another wood service providing facility to cover the GCC region, 4K Manufacturing facility was established and started operations out of Dubai Industrial City. " },
  { id: 2019, image: img7, title: "EXPANDS INTO OMAN", description: "With the ever-growing demand for 4K products and services, the opening of 4K in Oman was inevitable. Operations were launched, and deliveries from local stock started out of our offices in Ruwi. " },
  { id: 2021, image: img8, title: "A NEW 4K IN KSA", description: "The westwards expansion in saudi resulted in the opening of the branch in Riyadh, complete with a technical sales team and distribution warehouse. " },
  { id: 2022, image: img9, title: "1ST DUBAI BRANCH", description: "The first of its kind Customer Experience Centre was inaugurated in the DIC, Dubai. A showcase of the complete range of 4K products and services, and a valuable tool for partners. " },
  { id: 2023, image: img10, title: "DOHA NEW GCC", description: "Opening of a single location Qatar production facility, offices, and Customer Experience Centre in the Doha Industrial Area. Further improving the service level to local partners. " },
  { id: 2024, image: img11, title: "NOW IN BAHRAIN", description: "Covering Bahrain and the Saudi Eastern province, a production facility in Al Hidd Bahrain is launched. With the latest machinery and 4K experience, we have enhanced the offer to this region. " },
  { id: 2025, image: img12, title: "ABU DHABI LAUNCH", description: "A Second UAE Customer Experience Centre in Abu Dhabi Brings 4K Within Reach for the Capital’s Players and Designers. Latest developments and trends are displayed in an easily accessible area in the centre of the city. " },
  { id: 2026, image: img13, title: "NOW IN RIYADH", description: "A new CEC & Logistics facility for Riyadh has been inaugurated, as a result of the 4K westward expansion. This is supported by a strong technical team. " },
  { id: 2026, image: img14, title: "DAMMAM DEVELOPMENT", description: "A change in location for 2026, 4K moved from the old retail showroom and offices in downtown, to a more complex and full service CEC & Logistics facility, boosted by a skilled team to serve the Eastern Province. " },
];

const ITEMS_PER_PAGE = 7;

const TheJourney = () => {
  const [page, setPage] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE);
  const start = page * ITEMS_PER_PAGE;
  const currentItems = items.slice(start, start + ITEMS_PER_PAGE);
  
  useEffect(() => {
    if (activeIndex < start || activeIndex >= start + ITEMS_PER_PAGE) {
      setActiveIndex(start);
    }
  }, [page, start, activeIndex]);

  return (
    <section id="journey" className="bg-white relative z-20 scroll-mt-[13vh]">
      {/* TITLE */}
      <div className="max-w-7xl mx-auto px-6 mb-[3vh]">
        <h2 className="text-2xl uppercase text-center pt-16">The Journey</h2>
        <div className="mt-4 h-px mx-auto bg-gray-300 w-24" />
        <p className="mt-4 text-gray-600 text-sm leading-relaxed text-center">
          Founded in 2007, the 4K group of companies began with a clear vision: quality products and reliable partnerships.
          <br />Through steady growth, innovation, and trust, we expanded our portfolio and strengthened our presence across the market.
          <br />Today in 2026, 4K stands as a proven name in building materials, built on experience and driven by the future.

        </p>
      </div>

      {/* DESKTOP */}
      <div className="hidden md:block max-h-[55vh]">
        <div className="h-[55vh] min-h-[380px] flex">
          {currentItems.map((item, i) => {
            const index = start + i;
            const isActive = index === activeIndex;
            
            return (
              <button
                key={`${item.id}-${index}`}
                onClick={() => setActiveIndex(index)}
                className={`relative h-full transition-all duration-500 ease-out ${isActive ? "flex-[6]" : "flex-[1.2]"
                  }`}
                style={{ minWidth: isActive ? "0px" : "40px" }}
              >
                <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />

                <div className={`absolute inset-0 ${isActive ? "bg-black/30" : "bg-black/70"}`} />

                <div className="absolute inset-x-0 bottom-0">
                  <div className="p-8 bg-gradient-to-t from-black/70 to-transparent">
                    <div className="flex items-center gap-0.5">
                      <span className={` text-2xl mb-2 ${isActive ? "text-white" : "text-white/40"}`}>
                        {item.id}
                      </span>
                      <img src= {isActive ? chevronYellow : chevron} className="w-7 h-7 mb-1.5" alt="switching chevron"/>

                    </div>
                    {isActive && (
                      <div className="max-w-lg text-left">
                        <span className="text-white text-xl">{item.title}</span>
                        <p className=" text-sm font-thin text-white">
                          {item.description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="absolute top-0 right-0 h-full w-px bg-white/40" />
              </button>
            );
          })}
        </div>

        <div className="flex flex-col items-center mt-6 gap-2">

          {/* PAGINATION BAR */}
          <div className="relative w-[220px] h-[2px] bg-black/20">

            {/* active indicator */}
            <div
              className="absolute top-0 h-[2px] bg-black transition-all duration-500"
              style={{
                width: `${100 / totalPages}%`,
                left: `${(100 / totalPages) * page}%`,
              }}
            />

            {/* hitbox layer */}
            <div className="absolute inset-0 flex">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className=" flex-1 relative -top-4 h-[34px] cursor-pointer"
                  aria-label={`Go to page ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* YEAR LABELS */}
          <div className="w-[220px] flex justify-between text-[10px] text-gray-500">
            <span className={page === 0 ? "font-bold" : "font-normal"}>2007 - 2019</span>
            <span className={page === 1 ? "font-bold" : "font-normal"}>2021 - 2026</span>
          </div>

        </div>
      </div>
      {/* ================= MOBILE ================= */}
      <div className="md:hidden">
        <div className="relative h-[70vh] overflow-hidden">
          <img
            src={items[activeIndex].image}
            alt={items[activeIndex].title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />

          <div className="relative z-10 h-full flex flex-col justify-end p-6">
            <div className="flex items-center gap-3">
              <span className="text-white text-2xl font-light">
                {items[activeIndex].id}
              </span>
              <img src={chevronYellow} className="w-5 h-5 mt-0.5" alt="chevron yellow" />
              
            </div>

            <h3 className="text-white text-2xl mt-2">
              {items[activeIndex].title}
            </h3>

            <p className="text-white text-sm mt-2">
              {items[activeIndex].description}
            </p>

            <div className="flex gap-3 mt-6 flex-wrap">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-3 h-3 rounded-full transition ${i === activeIndex
                    ? "bg-white"
                    : "bg-white/30"
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TheJourney;
