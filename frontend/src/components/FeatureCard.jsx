
import { Card, CardContent } from "@/components/ui/card";

function FeatureCard({ icon: Icon, title, description, number }) {
  return (
    <Card className="group relative overflow-hidden border-white/10 bg-[#111827] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-[#162033]">
      <CardContent className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400 transition group-hover:bg-cyan-400 group-hover:text-slate-950">
            <Icon size={23} />
          </div>

          <span className="font-mono text-xs text-slate-600">
            {number}
          </span>
        </div>

        <h3 className="mb-3 text-lg font-semibold text-white">
          {title}
        </h3>

        <p className="text-sm leading-7 text-slate-400">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

export default FeatureCard;
