import { Swiper, SwiperSlide } from "swiper/react";
import { sliderProps } from "../utility/sliderProps";

// Change to true to show the testimonials section again.
export const SHOW_TESTIMONIALS: boolean = false;

const testimonialsData = [
  {
    name: "Er. Sushil Sapkota",
    initials: "SS",
    title: "Chief Executive Officer",
    // Quoted from the employment letter.
    testimonial:
      "He has demonstrated strong technical skills, problem-solving abilities, teamwork, professionalism, and willingness to learn new technologies. … He has consistently demonstrated commitment to his responsibilities and a professional approach to his work.",
  },
  {
    name: "Bhuvan Joshi",
    initials: "BJ",
    title: "Senior Software Engineer",
    // Once Bhuvan agrees, replace the text below with this quote:
    // "Bijay is a dependable developer who writes clean code and takes real ownership of the work. Strong in React.js and Next.js, quick to learn, and calm when solving difficult problems. I would gladly recommend Bijay to any team."
    testimonial:
      "Bhuvan is a professional reference for my work in React.js and Next.js development, and can speak about my skills, teamwork and approach to projects.",
  },
];

const Testimonials: React.FC = () => {
  if (!SHOW_TESTIMONIALS) return null;

  return (
    <div className="row">
      <div className="col-lg-12">
        {/* title */}
        <h5 className="trm-mb-40 trm-title-with-divider">
          Testimonials <span data-number={5} />
        </h5>

      
        <Swiper
          {...sliderProps.testimonials}
          className="swiper-container trm-testimonials-slider trm-scroll-animation"
          data-scroll=""
          data-scroll-offset={40}
        >
          {testimonialsData.map((testimonial, index) => (
            <SwiperSlide key={index} className="swiper-slide">
              <div
                className="trm-testimonial-card"
                data-swiper-parallax=""
                data-swiper-parallax-scale=".8"
                data-swiper-parallax-opacity={0}
                data-swiper-parallax-duration={800}
              >
                <div className="trm-testimonial-author">
                  <div className="testimonial-initials" aria-hidden="true">
                    {testimonial.initials}
                  </div>
                  <h6 className="trm-mb-15">{testimonial.name}</h6>
                  <div className="trm-text-sm trm-accent-color">
                    <i>{testimonial.title}</i>
                  </div>
                </div>
                <div className="trm-testimonial-text">
                  <p>{testimonial.testimonial}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {testimonialsData.length > 1 && (
            <div className="trm-slider-navigation">
              <div className="trm-testimonials-slider-prev trm-btn trm-btn-circle">
                <i className="fas fa-arrow-left" />
              </div>
              <div className="trm-testimonials-slider-next trm-btn trm-btn-circle">
                <i className="fas fa-arrow-right" />
              </div>
            </div>
          )}
        </Swiper>
        {/* testimonials slider end */}
      </div>
    </div>
  );
};

export default Testimonials;
// "use client";
// import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
// import { motion, AnimatePresence } from "framer-motion";
// import Image from "next/image";
// import { useEffect, useState } from "react";

// type Testimonial = {
//   quote: string;
//   name: string;
//   designation: string;
//   src: string;
// };

// export const AnimatedTestimonials = ({
//   testimonials,
//   autoplay = false,
// }: {
//   testimonials: Testimonial[];
//   autoplay?: boolean;
// }) => {
//   const [active, setActive] = useState(0);

//   const handleNext = () => {
//     setActive((prev) => (prev + 1) % testimonials.length);
//   };

//   const handlePrev = () => {
//     setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
//   };

//   const isActive = (index: number) => index === active;

//   useEffect(() => {
//     if (autoplay) {
//       const interval = setInterval(handleNext, 5000);
//       return () => clearInterval(interval);
//     }
//   }, [autoplay]);

//   const randomRotateY = () => Math.floor(Math.random() * 21) - 10;

//   return (
//     <div className="max-w-sm md:max-w-4xl mx-auto antialiased font-sans px-4 md:px-8 lg:px-12 py-20">
//       <div className="relative grid grid-cols-1 md:grid-cols-2 gap-20">
//         {/* Testimonial Image */}
//         <div>
//           <div className="relative h-80 w-full">
//             <AnimatePresence>
//               {testimonials.map((testimonial, index) => (
//                 <motion.div
//                   key={testimonial.src}
//                   initial={{
//                     opacity: 0,
//                     scale: 0.9,
//                     rotate: randomRotateY(),
//                   }}
//                   animate={{
//                     opacity: isActive(index) ? 1 : 0.7,
//                     scale: isActive(index) ? 1 : 0.95,
//                     rotate: isActive(index) ? 0 : randomRotateY(),
//                     zIndex: isActive(index) ? 999 : testimonials.length - index,
//                   }}
//                   exit={{
//                     opacity: 0,
//                     scale: 0.9,
//                     rotate: randomRotateY(),
//                   }}
//                   transition={{
//                     duration: 0.4,
//                     ease: "easeInOut",
//                   }}
//                   className="absolute inset-0"
//                 >
//                   <Image
//                     src={testimonial.src}
//                     alt={testimonial.name}
//                     width={500}
//                     height={500}
//                     draggable={false}
//                     className="h-full w-full rounded-3xl object-cover"
//                   />
//                 </motion.div>
//               ))}
//             </AnimatePresence>
//           </div>
//         </div>

//         {/* Testimonial Text */}
//         <div className="flex flex-col justify-between py-4">
//           <motion.div
//             key={active}
//             initial={{ y: 20, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             exit={{ y: -20, opacity: 0 }}
//             transition={{ duration: 0.2, ease: "easeInOut" }}
//           >
//             <h3 className="text-2xl font-bold text-black dark:text-white">
//               {testimonials[active].name}
//             </h3>
//             <p className="text-sm text-gray-500 dark:text-neutral-400">
//               {testimonials[active].designation}
//             </p>
//             <motion.p className="text-lg text-gray-600 mt-8">
//               {testimonials[active].quote.split(" ").map((word, index) => (
//                 <motion.span
//                   key={index}
//                   initial={{ filter: "blur(10px)", opacity: 0, y: 5 }}
//                   animate={{ filter: "blur(0)", opacity: 1, y: 0 }}
//                   transition={{ duration: 0.2, delay: index * 0.02 }}
//                   className="inline-block"
//                 >
//                   {word}&nbsp;
//                 </motion.span>
//               ))}
//             </motion.p>
//           </motion.div>

//           {/* Navigation Buttons */}
//           <div className="flex gap-4 pt-12">
//             <button
//               onClick={handlePrev}
//               className="h-7 w-7 rounded-full bg-gray-200 dark:bg-neutral-800 flex items-center justify-center group"
//             >
//               <IconArrowLeft className="h-5 w-5 text-black dark:text-neutral-400 transition-transform duration-300 group-hover:-rotate-12" />
//             </button>
//             <button
//               onClick={handleNext}
//               className="h-7 w-7 rounded-full bg-gray-200 dark:bg-neutral-800 flex items-center justify-center group"
//             >
//               <IconArrowRight className="h-5 w-5 text-black dark:text-neutral-400 transition-transform duration-300 group-hover:rotate-12" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };