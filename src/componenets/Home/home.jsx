import can from "../../assets/can.png";
export default function Home(){
	return(
		<>
		<section className ="h-dvh mt-[6.5rem]">
		<div className="relative h-dvh flex flex-col gap-8 px-10 py-5 overflow-hidden">
			<h1 className ="font-sans text-center text-3xl font-extrabold text-title md:text-5xl">CRAFTED IN THE COLD.</h1>
			<p className ="text-center text-sm text-muted font-text">Small-batch botanical sodas pressed at 2°C and carbonated at 4.2 bar. Real winter citrus, volcanic mineral water, zero syrups.</p>
		    <div className ="flex gap-3 justify-center">
		    	<button className ="transition-transform ease-custom duration-300 active:scale-120 cursor-pointer text-black bg-accent px-6 py-3 rounded-full">
		    		Explore flavors
		    	</button>
		    	<button className ="transition-transform ease-custom duration-300 active:scale-120 cursor-pointer bg-btn/80 px-6 py-3 rounded-full border border-muted-border">
		    		Read our story
		    	</button>
		    </div>
		      	<img src={can} alt="Cooldrink image" className ="absolute w-100 left-1/2 -translate-x-1/2 top-43 drop-shadow-[0_0_28px_rgba(249,115,22,0.55)] pointer-events-none md:w-115 md:top-30"/>
		</div>
		</section>
		</>
	)
}