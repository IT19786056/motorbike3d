import React, { useState } from "react";
import { Product } from "../types";
import { PRODUCTS } from "../data";
import { Send, FileCheck, CircleAlert, Sparkles } from "lucide-react";

interface InquirySectionProps {
  product: Product;
  onChangeProduct: (id: string) => void;
}

export default function InquirySection({ product, onChangeProduct }: InquirySectionProps) {
  const [finish, setFinish] = useState("Satin Chrome");
  const [sound, setSound] = useState("Mechanical Click");
  const [customRequest, setCustomRequest] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Please fill in both Name and Email to submit security request.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="inquiry" className="relative w-full py-20 md:py-24 select-none px-5 sm:px-8 bg-black">
      <div className="max-w-4xl mx-auto w-full relative z-10 space-y-12">
        
        {/* Title Block */}
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="w-6 h-[1px]" style={{ backgroundColor: product.accentColor }} />
            <span className="font-mono text-[9px] tracking-[0.3em] uppercase" style={{ color: product.accentColor }}>
              Acquire Custom Block
            </span>
            <span className="w-6 h-[1px]" style={{ backgroundColor: product.accentColor }} />
          </div>
          <h2 className="font-space font-extrabold text-3xl md:text-4xl text-white uppercase tracking-tight">
            COMMISSION A CRATE
          </h2>
          <p className="text-xs text-white/50 max-w-md mx-auto leading-relaxed">
            Configure your bespoke engine order specifications. Our design artisans craft and acoustically dial-in each cylinder block individually.
          </p>
        </div>

        {/* Core configurator form */}
        <div className="glass-panel border border-white/10 rounded-2xl p-6 md:p-10">
          {submitted ? (
            <div className="text-center py-12 space-y-6 animate-fade-in select-none">
              <div className="w-16 h-16 rounded-full border border-dashed border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400 bg-emerald-500/5">
                <FileCheck size={32} />
              </div>
              <div className="space-y-2">
                <h3 className="font-space font-extrabold text-xl text-white uppercase tracking-wider">
                  Commission Form Cataloged
                </h3>
                <p className="text-xs text-white/50 max-w-sm mx-auto leading-relaxed">
                  Excellent, <span className="font-bold text-white">{name}</span>. Your custom inquiry for the <span className="text-white font-bold">{product.name}</span> in <span className="text-white font-bold">{finish}</span> was logged securely under serial reservation <span className="font-mono text-emerald-400">#TC-{Math.floor(Math.random() * 90000) + 10000}</span>.
                </p>
              </div>
              <div className="pt-4">
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-lg font-mono text-[10px] uppercase tracking-widest bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all focus:outline-none"
                >
                  Adjust specifications
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Step 1: Select Platform */}
                <div className="space-y-2">
                  <label className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">
                    1. ENGINE PLATFORM
                  </label>
                  <select
                    value={product.id}
                    onChange={(e) => onChangeProduct(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-zinc-950 text-white text-xs font-semibold uppercase tracking-wider focus:outline-none transition-all focus:border-white/30"
                    style={{ borderLeft: `3px solid ${product.accentColor}` }}
                  >
                    {PRODUCTS.map((prod) => (
                      <option key={prod.id} value={prod.id}>
                        {prod.name} ({prod.price})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Step 2: Bespoke Finish */}
                <div className="space-y-2">
                  <label className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">
                    2. CYLINDER FIN SURFACE
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {["Satin Chrome", "Matte Stealth", "Gold Brass", "Crimson Flake"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setFinish(opt)}
                        className={`py-3 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border ${
                          finish === opt
                            ? "bg-white text-black border-white"
                            : "bg-zinc-950 text-white/50 border-white/5 hover:border-white/20"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 3: Acoustic Profiles */}
                <div className="space-y-2">
                  <label className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">
                    3. ACOUSTIC TIMBRE TUNING
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {["Mechanical Click", "Throaty Rumble", "Velocity Whine", "Vintage Thump"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSound(opt)}
                        className={`py-3 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border ${
                          sound === opt
                            ? "bg-white text-black border-white"
                            : "bg-zinc-950 text-white/50 border-white/5 hover:border-white/20"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 4: Contact details */}
                <div className="space-y-4">
                  <label className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">
                    4. COMMISSION REGISTRATION
                  </label>
                  <div className="space-y-2">
                    <input
                      type="text"
                      required
                      placeholder="YOUR FULL NAME"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs tracking-wider placeholder-white/20 focus:outline-none focus:border-white/25 focus:ring-0"
                    />
                    <input
                      type="email"
                      required
                      placeholder="SECURE CONTACT EMAIL"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs tracking-wider placeholder-white/20 focus:outline-none focus:border-white/25 focus:ring-0"
                    />
                  </div>
                </div>
              </div>

              {/* Special instructions */}
              <div className="space-y-2">
                <label className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">
                  Additional Custom Instructions (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="E.g. Custom stroke adjustments, track specifications, customized serial seal inscriptions..."
                  value={customRequest}
                  onChange={(e) => setCustomRequest(e.target.value)}
                  className="w-full p-4 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs tracking-wide placeholder-white/20 focus:outline-none focus:border-white/25 focus:ring-0 resize-none"
                />
              </div>

              {/* Notice Bar */}
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/10 text-[10px] text-amber-200/70 leading-relaxed font-mono select-none">
                <CircleAlert size={14} className="shrink-0 text-amber-500 animate-pulse" />
                <span>
                  Bespoke commissions require a 25% refundable tooling downpayment. Securing this form reserves your cylinder casting queue for 48 hours.
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl font-bold font-sans text-xs tracking-[0.2em] uppercase text-black hover:scale-101 active:scale-99 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-orange-500/10"
                style={{ backgroundColor: product.accentColor }}
              >
                <Send size={12} />
                SUBMIT BESPOKE INQUIRY
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
