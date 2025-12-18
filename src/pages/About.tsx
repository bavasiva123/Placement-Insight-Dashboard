import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Target, 
  Users, 
  Award, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  Github,
  Linkedin,
  Globe,
  BookOpen,
  TrendingUp,
  Shield,
  Clock
} from "lucide-react";

const About = () => {
  const teamMembers = [
    {
      name: "Bavadharani.R",
      department: "Information Technology",
    
    },
    {
      name: "Afnaan.A.S",
      department: "Information Technology",
      
    },
    {
      name: "Lakshitha.A",
      department: "Information Technology",
    },
    {
      name: "Abinaya B",
      department: "Information Technology",
    }
  ];

  const features = [
    {
      icon: BookOpen,
      title: "Comprehensive Company Profiles",
      description: "Detailed information about placement processes, eligibility criteria, and interview experiences."
    },
    {
      icon: TrendingUp,
      title: "Interactive Analytics",
      description: "Visual insights into placement trends, salary distributions, and success rates."
    },
    {
      icon: Users,
      title: "Student Profiles",
      description: "Personalized profiles to track placement journey and manage applications."
    },
    {
      icon: Shield,
      title: "Reliable Data",
      description: "Verified placement information from trusted sources and student experiences."
    }
  ];

  const stats = [
    { label: "Companies Listed", value: "10+", icon: Target },
    { label: "Students Helped", value: "500+", icon: Users },
    { label: "Success Rate", value: "85%", icon: Award },
    { label: "Years Active", value: "2+", icon: Clock }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="gradient-text">PlacementInsight</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Empowering students with comprehensive placement insights and data-driven career guidance 
            to make informed decisions about their professional journey.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Target className="w-6 h-6 text-primary" />
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent className="text-lg text-muted-foreground">
                <p>
                  To democratize access to placement information and provide students with 
                  comprehensive insights that enable them to make informed career decisions. 
                  We believe that transparency in the placement process leads to better outcomes 
                  for both students and employers.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Award className="w-6 h-6 text-primary" />
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent className="text-lg text-muted-foreground">
                <p>
                  To become the most trusted platform for placement insights, helping thousands 
                  of students navigate their career paths with confidence. We envision a future 
                  where every student has equal access to career opportunities and guidance.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <Card key={stat.label} className="glass-card border-primary/20 text-center">
                <CardContent className="p-6">
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-gradient-to-br from-muted/30 to-muted/10">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Platform <span className="gradient-text">Features</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the comprehensive tools and features that make PlacementInsight 
              your ultimate companion for career success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={feature.title} className="glass-card border-primary/20 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The dedicated individuals behind PlacementInsight who are passionate about 
              helping students achieve their career goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <Card key={member.name} className="glass-card border-primary/20 text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-primary font-medium text-sm mb-2">{member.role}</p>
                  <p className="text-muted-foreground text-sm mb-2">{member.department}</p>
                  <p className="text-xs text-muted-foreground">{member.expertise}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get <span className="gradient-text">In Touch</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have questions, suggestions, or want to collaborate? We'd love to hear from you!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-primary" />
                  Email Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-3">
                  For general inquiries and support
                </p>
                <p className="font-medium">info@placementinsight.edu</p>
                <p className="font-medium">support@placementinsight.edu</p>
              </CardContent>
            </Card>

            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-primary" />
                  Call Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-3">
                  Available Monday to Friday, 9 AM - 6 PM
                </p>
                <p className="font-medium">+91 44 1234 5678</p>
                <p className="font-medium">+91 44 8765 4321</p>
              </CardContent>
            </Card>

            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Visit Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-3">
                  Our campus location
                </p>
                <p className="font-medium">
                  Computer Science Department<br />
                  University Campus<br />
                  Chennai, Tamil Nadu 600036
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Social Links */}
          <div className="text-center mt-12">
            <h3 className="text-xl font-semibold mb-6">Connect With Us</h3>
            <div className="flex justify-center space-x-4">
              <Button variant="outline" size="icon" className="hover:bg-primary/10 hover:border-primary">
                <Github className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="hover:bg-primary/10 hover:border-primary">
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="hover:bg-primary/10 hover:border-primary">
                <Globe className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="hover:bg-primary/10 hover:border-primary">
                <Mail className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join hundreds of students who have successfully navigated their placement journey 
            with PlacementInsight. Start exploring opportunities today!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="btn-hero border-0 text-lg px-8 py-4">
              <ExternalLink className="w-5 h-5 mr-2" />
              Explore Companies
            </Button>
            <Button variant="outline" className="text-lg px-8 py-4 border-primary text-primary hover:bg-primary/10">
              View Analytics
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;