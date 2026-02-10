import './app.css'; 

export default function App() {
  return (
    <div className="min-h-screen font-sans text-slate-900">
      {/* NAVBAR */}
      <nav className="bg-argo-black text-white py-4 px-6 border-b border-white/10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="font-bold text-xl flex items-center gap-2">
             <div className="w-6 h-6 bg-argo-purple rounded-sm transform rotate-45" /> 
             Argo Planner
          </div>
          <button className="bg-argo-purple text-sm font-medium border border-white/20 px-4 py-2 rounded-lg hover:bg-white/10 transition">
            Apply for the Pilot
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="bg-argo-black text-white pt-20 pb-32">
        <div className="max-w-6xl mx-auto px-6 text-center md:text-left grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
              See your team's real capacity before projects fall behind.
            </h1>
            <p className="text-lg text-slate-400 mb-10 max-w-xl">
              Capacity planning and revenue forecasting for delivery teams who've outgrown spreadsheets and gut feel.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <button className="bg-argo-purple hover:bg-indigo-600 transition px-8 py-4 rounded-xl text-lg font-semibold w-full sm:w-auto">
                Apply for a 20-Minute Walkthrough
              </button>
              <button className="text-slate-400 hover:text-white transition flex items-center gap-1">
                See how it works <span className="text-xl">→</span>
              </button>
            </div>
          </div>
          <div className="hidden md:block relative">
             {/* Visual placeholder for the UI in the image */}
             <div className="absolute inset-0 bg-argo-purple/20 blur-3xl rounded-full" />
             <div className="relative bg-white/5 border border-white/10 rounded-2xl h-80 w-full backdrop-blur-sm shadow-2xl p-4">
                <div className="w-full h-4 bg-white/10 rounded mb-4" />
                <div className="grid grid-cols-4 gap-2">
                   {[...Array(12)].map((_, i) => (
                      <div key={i} className="h-20 bg-argo-purple/30 rounded" />
                   ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* PROBLEM CHECKLIST */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Planning looks fine on paper... Until reality hits
          </h2>
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-6">
            {[
              "Project plans ignore PTO, ramp-up time, and partial allocations",
              "Teams look 'available' but are quietly overloaded",
              "Revenue forecasts assume delivery will magically work out",
              "Leaders only discover problems after deadlines or margins slip"
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-6 h-6 rounded bg-indigo-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-argo-purple rounded-sm" />
                </div>
                <p className="text-lg text-slate-600 leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THREE COLUMN BREAKDOWN */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-16">Why existing tools break down</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <ToolCard 
              title="Project Management Tools" 
              points={["Track tasks, not human capacity", "Assume people are infinitely flexible"]} 
            />
            <ToolCard 
              title="Spreadsheets" 
              points={["Manual, fragile, instantly outdated", "No shared source of truth", "No scenario modeling"]} 
            />
            <ToolCard 
              title="Gut Feel" 
              points={["Relies on tribal knowledge", "Breaks as teams scale", "Impossible to explain/defend"]} 
            />
          </div>
          <div className="mt-20 text-center max-w-3xl mx-auto py-4 px-8 bg-indigo-50 rounded-full border border-indigo-100 italic text-indigo-900">
            Argo fills the gap between planning and reality—modeling how work, people, and time actually interact.
          </div>
        </div>
      </section>

      {/* CAPABILITIES GRID */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-16">What Argo helps teams do</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <SimpleCapability icon="📊" text="Model real team capacity" />
            <SimpleCapability icon="📉" text="Visualize workload & bottlenecks" />
            <SimpleCapability icon="💰" text="Connect capacity to revenue" />
            <SimpleCapability icon="🧪" text="Run 'what-if' scenarios" />
          </div>
          <div className="mt-20">
            <h3 className="text-xl font-bold mb-4">Built to empower descision makers to make data driven decisions, more quickly and confidently</h3>
            
          </div>
        </div>
      </section>

      {/* PILOT & TESTIMONIAL */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Start with a guided pilot—not a long-term commitment.</h2>
          
          <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
            <ul className="space-y-6 text-lg flex-1">
              {[
                "Walk through your current planning",
                "We model your team in Argo Planner",
                "You validate the impact"
              ].map((step, i) => (
                <li key={i} className="flex gap-4 items-center">
                  <span className="w-8 h-8 rounded-lg bg-argo-black text-white flex items-center justify-center font-bold text-sm">{i+1}</span>
                  {step}
                </li>
              ))}
            </ul>

            
          </div>

          <div className="text-center">
            <button className="bg-argo-black text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-slate-800 transition shadow-xl mb-12">
              Apply for a 20-Minute Walkthrough
            </button>
            <div className="text-indigo-400 text-3xl font-serif">“</div>
            <p className="text-xl italic text-slate-700 max-w-2xl mx-auto -mt-4">
              We built Argo to help teams make better decisions, faster.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function ToolCard({ title, points }: { title: string, points: string[] }) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
      <h3 className="font-bold text-xl mb-6">{title}</h3>
      <ul className="space-y-4">
        {points.map((p, i) => (
          <li key={i} className="flex items-start gap-2 text-slate-600">
            <span className="text-indigo-400 mt-1">•</span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SimpleCapability({ icon, text }: { icon: string, text: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-inner">
        {icon}
      </div>
      <p className="font-semibold text-slate-800 leading-tight">{text}</p>
    </div>
  );
}