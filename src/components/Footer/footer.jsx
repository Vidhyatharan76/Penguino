export default function Footer(){
	return(
		<footer className ="mt-20 p-10 bg-surface-container-low flex flex-col gap-10" id ="footer">
           <div className="flex flex-col md:flex-row justify-between items-center gap-5">
	            <div className ="flex flex-col text-center md:text-left">
	            	<h1 className ="font-bold">Penguino</h1>
	            	<p className ="text-neutral-400">Cold-pressed. Never cooked. Unapologetically crisp.</p>
	            </div>
	            <div className ="flex gap-5">
	            	<a href="#home" className ="transition-colors hover:text-accent">Home</a>
	            	 <a href="#flavors" className ="transition-colors hover:text-accent">Flavors</a>
	            	<a href="#about" className ="transition-colors hover:text-accent">About</a>
	            	<a href="#contact" className ="transition-colors hover:text-accent">Contact</a>
	            </div>
            </div>
            <div className ="flex flex-col md:flex-row justify-between text-center md:text-left gap-3">
            	<h2 className ="text-neutral-400">© 2027 Penguino</h2>
                <p>Made with ❤️ by Vidhyatharan</p>
            </div>
		</footer>
	)
}