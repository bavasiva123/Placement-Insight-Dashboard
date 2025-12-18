import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Building2, Users, TrendingUp, Award } from "lucide-react";
import { Input } from "@/components/ui/input";

const companies = [
  { id: "zoho", name: "Zoho", logo: "🏢", category: "Product", employees: "15,000+" },
  { id: "tcs", name: "TCS", logo: "🔷", category: "IT Services", employees: "600,000+" },
  { id: "society-generale", name: "Société Générale", logo: "🏦", category: "Banking", employees: "133,000+" },
  { id: "cts", name: "Cognizant", logo: "🔵", category: "IT Consulting", employees: "350,000+" },
  { id: "hexaware", name: "Hexaware", logo: "⬢", category: "Digital Services", employees: "30,000+" },
  { id: "unisys", name: "Unisys", logo: "🔶", category: "IT Solutions", employees: "20,000+" },
  { id: "kaartech", name: "KaarTech", logo: "🚀", category: "Technology", employees: "5,000+" },
  { id: "embedded-ur", name: "Embedded UR", logo: "⚡", category: "Embedded Systems", employees: "1,000+" },
  { id: "wipro", name: "Wipro", logo: "🌊", category: "IT Services", employees: "250,000+" },
  { id: "accenture", name: "Accenture", logo: "🔸", category: "Consulting", employees: "720,000+" },
];

const Homepage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const filteredCompanies = companies.filter(company =>
    company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    company.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCompanyClick = (companyId: string) => {
    navigate(`/company/${companyId}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 animated-bg opacity-10" />
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            <span className="gradient-text">Placement Insights</span>
            <br />
            <span className="text-foreground">Dashboard</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Discover comprehensive placement information, interview insights, and career opportunities 
            from top companies. Make informed decisions about your future.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search companies, roles, or categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-4 text-lg glass-card border-primary/20 focus:border-primary"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Building2, label: "Companies", value: "10+" },
              { icon: Users, label: "Students Placed", value: "5,000+" },
              { icon: TrendingUp, label: "Success Rate", value: "85%" },
              { icon: Award, label: "Average Package", value: "₹12 LPA" },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="glass-card p-6 text-center animate-scale-in"
                style={{animationDelay: `${0.6 + index * 0.1}s`}}
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Companies Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore <span className="gradient-text">Top Companies</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get detailed insights about placement processes, eligibility criteria, 
              and interview experiences from these leading organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCompanies.map((company, index) => (
              <div
                key={company.id}
                onClick={() => handleCompanyClick(company.id)}
                className="company-card animate-scale-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">{company.logo}</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {company.name}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-2">
                    {company.category}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {company.employees} employees
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredCompanies.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No companies found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search query or browse all companies.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students who have successfully landed their dream jobs 
            with insights from our comprehensive placement database.
          </p>
          <button
            onClick={() => navigate("/analytics")}
            className="btn-hero border-0 text-lg px-8 py-4"
          >
            View Analytics Dashboard
          </button>
        </div>
      </section>
    </div>
  );
};

export default Homepage;