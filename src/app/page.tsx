import Hero from "@/components/Hero";
import { CheckCircle, Sparkles, Star, User, Zap } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero />

      {/* Categories / Types */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">Discover Top Talent</h2>
            <p className="text-muted-foreground">Find students with the exact skills your business needs</p>
          </div>
          <Link href="/students" className="text-primary font-semibold flex items-center gap-2 hover:underline">
            View all students <CheckCircle className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Creative Arts",
              desc: "Photographers, designers, and content creators for your brand.",
              icon: Sparkles,
              color: "bg-pink-500/10 text-pink-500"
            },
            {
              title: "Tech & Logic",
              desc: "Web developers, data analysts, and IT support for your projects.",
              icon: Zap,
              color: "bg-blue-500/10 text-blue-500"
            },
            {
              title: "Tutors & Admin",
              desc: "Language tutors, virtual assistants, and office help.",
              icon: User,
              color: "bg-emerald-500/10 text-emerald-500"
            },
          ].map((type, i) => (
            <div key={i} className="glass p-8 rounded-3xl hover:translate-y-[-4px] transition-all group">
              <div className={`w-14 h-14 ${type.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <type.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">{type.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {type.desc}
              </p>
              <button className="text-sm font-bold flex items-center gap-2 group-hover:text-primary transition-colors">
                Explore Talent <CheckCircle className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Students Teaser */}
      <section className="bg-muted/30 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Student Portfolios</h2>
            <p className="text-muted-foreground">Top rated students currently available for work</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              { name: "Sarah Ahmed", skills: "Graphic Design, UI/UX", university: "University of Chittagong", rating: "4.9" },
              { name: "Tanvir Hossain", skills: "Web Development, Python", university: "CUET", rating: "5.0" },
              { name: "Maria Khan", skills: "Content Writing, SEO", university: "BRAC University", rating: "4.8" },
              { name: "Rahat Kabir", skills: "Social Media, Video Editing", university: "North South University", rating: "4.7" },
            ].map((student, i) => (
              <div key={i} className="glass p-6 rounded-2xl flex items-center justify-between hover:border-primary/30 transition-colors cursor-pointer group">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center font-bold text-white">
                    {student.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold group-hover:text-primary transition-colors">{student.name}</h4>
                    <p className="text-sm text-muted-foreground">{student.skills}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 font-bold text-primary">
                    <Star className="w-4 h-4 fill-primary" /> {student.rating}
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{student.university}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
