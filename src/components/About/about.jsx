import { motion } from "motion/react"

export default function About(){
const features = [
  {
    id: "pressing-temp",
    value: "2°C",
    label: "Pressing Temp",
  },
  {
    id: "carbonation",
    value: "4.2 bar",
    label: "Carbonation",
  },
  {
    id: "added-syrups",
    value: "0%",
    label: "Added Syrups",
  },
];

const processSteps = [
  {
    id: "01",
    index: "01",
    title: "Cold Extraction",
    description:
      "Every citrus peel and herb is pressed at 2°C to lock in volatile aromatics that heat normally destroys.",
  },
  {
    id: "02",
    index: "02",
    title: "Volcanic Water",
    description:
      "Naturally filtered through basalt rock for a balanced mineral profile that sharpens the finish.",
  },
  {
    id: "03",
    index: "03",
    title: "Zero Syrups",
    description:
      "Real botanicals and whole-fruit juice only. Never masked with high-fructose syrups or synthetic dyes.",
  },
];

	return(
		<motion.section 
			initial = {{opacity:0,y:0}} 
			whileInView={{opacity:1,y:12}}
            className ="flex flex-col gap-8 px-8"
		>
		<h1 className ="font-sans text-center font-extrabold text-xl md:text-4xl mt-20 uppercase">Cold-pressed.        
        <span className ="text-accent">Never cooked.</span></h1> 
       <p className ="font-text text-center">Most sodas drown fruit in refined sugar and heat-pasteurization. We went the opposite direction keeping everything cold, sharp, and unapologetically crisp.</p>
         <div className ="flex flex-col gap-3 justify-around  border-t border-t-muted-border pt-8 px-8 md:flex-row items-center">
		<div className ="flex flex-col gap-2 ">
			<h1 className ="font-extrabold text-3xl text-center">2 C</h1>
			<p className ="text-muted uppercase text-center md:text-left">pressing temp</p>
		</div>
		<div className ="flex flex-col gap-2">
			<h1 className ="font-extrabold text-3xl text-center">2 C</h1>
			<p className ="text-muted uppercase text-center md:text-left">pressing temp</p>
		</div>
		<div className ="flex flex-col gap-2">
			<h1 className ="font-extrabold text-3xl text-center">2 C</h1>
			<p className ="text-muted uppercase text-center md:text-left">pressing temp</p>
		</div>

	</div>

        <div className ="flex flex-col px-8 justify-between gap-4 md:flex-row md:gap-0 md:px-8 border-y border-muted-border py-5 md:items-center"> 
           <h1 className ="uppercase font-bold text-xl md:text-2xl">how it started</h1>
		   <p className ="max-w-4xl text-muted">Penguino started with a very simple question really: what happens if you treat a sparkling soda with the same rigour as you would a proper cold brew?
           We gave up on the sticky concentrates and started steeping the whole winter citrus peels, crushed ginger root and dried hibiscus straight into chilled volcanic mineral water. Clean, sharp refreshment with no aftertaste and no sugar crash.</p>
		</div>
     
		</motion.section>
	)
}