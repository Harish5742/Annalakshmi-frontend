import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { todayMenu, plans } from "@/lib/mock-data";

export default function Home() {
  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-12 md:py-24 space-y-24">
        
        {/* Hero Section */}
        <section className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-block bg-primary text-black font-bold px-4 py-2 border-2 border-black shadow-sm mb-4">
              Now delivering in Erode 
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight uppercase tracking-tight">
              Home-style <br/>
              <span className="text-primary" style={{ textShadow: '4px 4px 0px #000' }}>Tamil Meals</span> <br/>
              Delivered Daily.
            </h1>
            <p className="text-lg md:text-xl font-medium max-w-lg">
              Authentic, wholesome food prepared like it's from your grandmother's kitchen. Subscribe once, enjoy hot meals every day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/plans">
                <Button className="neo-btn h-14 px-8 text-lg rounded-none bg-primary text-black hover:bg-primary/90">
                  View Plans
                </Button>
              </Link>
              <Link href="/menu">
                <Button variant="outline" className="neo-btn h-14 px-8 text-lg rounded-none bg-white">
                  Today's Menu
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex-1 w-full">
            <div className="aspect-square border-4 border-black bg-card shadow-xl p-4 flex items-center justify-center relative overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1610192244261-3f33de71581e?w=800&q=80')] bg-cover bg-center" />
               <div className="absolute inset-0 bg-black/10" />
               <div className="relative z-10 bg-white border-4 border-black p-6 shadow-lg max-w-xs rotate-3 transform transition-transform hover:rotate-0">
                 <h3 className="font-serif text-2xl font-bold mb-2">Today's Special</h3>
                 <p className="font-bold text-primary text-xl">Sambar & Potato Poriyal</p>
               </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="space-y-12">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">How It Works</h2>
            <p className="text-lg font-medium">Simple, reliable, and delicious.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Choose a Plan", desc: "Select from our flexible subscription options." },
              { step: "02", title: "We Cook", desc: "Fresh, healthy meals prepared daily with love." },
              { step: "03", title: "We Deliver", desc: "Hot food arrives at your door right on time." }
            ].map((s) => (
              <div key={s.step} className="neo-card p-8 bg-[#FFF5E1]">
                <span className="text-5xl font-black text-transparent" style={{ WebkitTextStroke: '2px black' }}>{s.step}</span>
                <h3 className="text-2xl font-bold mt-4 mb-2">{s.title}</h3>
                <p className="font-medium text-lg">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Plans Preview */}
        <section className="space-y-12 bg-card border-y-4 border-black -mx-4 px-4 py-16 md:px-12 md:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">Affordable Plans</h2>
            <p className="text-lg font-medium">No hidden fees. Just good food.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.slice(0,3).map((plan) => (
              <div key={plan.id} className="neo-card p-8 flex flex-col bg-white">
                <h3 className="text-2xl font-bold uppercase">{plan.name}</h3>
                <div className="my-4">
                  <span className="text-4xl font-black">₹{plan.price}</span>
                  <span className="font-bold text-muted-foreground">/mo</span>
                </div>
                <p className="font-medium mb-6 flex-1">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 font-bold">
                      <div className="w-2 h-2 bg-secondary rounded-full border border-black" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="mt-auto">
                  <Button className="w-full neo-btn h-12 rounded-none bg-primary text-black hover:bg-primary/90 font-bold text-lg">
                    Select {plan.name}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
