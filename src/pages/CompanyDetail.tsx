import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Users, Calendar, Target, BookOpen, MessageCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const companyData: Record<string, any> = {
  "zoho": {
    name: "Zoho Corporation",
    logo: "🏢",
    category: "Product Development",
    location: "Chennai, India",
    employees: "15,000+",
    description: "Zoho is a software development company that offers web-based business tools and IT solutions.",
    eligibility: {
      cgpa: "7.0+",
      branches: ["CSE", "IT", "ECE", "EEE"],
      backlogs: "No active backlogs",
      year: "2024 & 2025"
    },
    rounds: [
      { name: "Online Assessment", duration: "90 minutes", description: "Aptitude, Technical MCQs, and Coding" },
      { name: "Technical Interview 1", duration: "45 minutes", description: "Data Structures, Algorithms, and Problem Solving" },
      { name: "Technical Interview 2", duration: "45 minutes", description: "System Design and Project Discussion" },
      { name: "HR Interview", duration: "30 minutes", description: "Behavioral questions and Company fit" }
    ],
    tips: [
      "Focus on data structures and algorithms, especially arrays, strings, and trees",
      "Practice coding problems on platforms like HackerRank and LeetCode",
      "Be prepared to explain your projects in detail with technical depth",
      "Brush up on object-oriented programming concepts",
      "Research Zoho's products and business model thoroughly"
    ],
    faqs: [
      {
        question: "What is the typical package offered?",
        answer: "The package ranges from ₹4-7 LPA for freshers, depending on the role and performance in interviews."
      },
      {
        question: "Is there any bond period?",
        answer: "Zoho typically has a 2-year service agreement for freshers."
      },
      {
        question: "What programming languages are preferred?",
        answer: "Java, Python, JavaScript, and C++ are commonly used. Focus on one language and be thorough with it."
      },
      {
        question: "How long does the selection process take?",
        answer: "The entire process usually takes 2-3 weeks from application to final offer."
      }
    ]
  },
  "tcs": {
    name: "Tata Consultancy Services",
    logo: "🔷",
    category: "IT Services & Consulting",
    location: "Mumbai, India (Global)",
    employees: "600,000+",
    description: "TCS is one of the largest IT services companies globally, offering consulting, technology services, and digital solutions.",
    eligibility: {
      cgpa: "6.0+",
      branches: ["All Engineering Branches"],
      backlogs: "Max 2 backlogs allowed",
      year: "2024 & 2025"
    },
    rounds: [
      { name: "Online Test", duration: "120 minutes", description: "Aptitude, Technical, and English Communication" },
      { name: "Technical Interview", duration: "30-45 minutes", description: "Basic programming and technical concepts" },
      { name: "HR Interview", duration: "15-20 minutes", description: "Communication skills and willingness to relocate" }
    ],
    tips: [
      "Prepare basics of programming languages (C, Java, Python)",
      "Focus on fundamental concepts of DBMS, OS, and Computer Networks",
      "Practice quantitative aptitude and logical reasoning",
      "Improve English communication skills",
      "Be ready to relocate anywhere in India or abroad"
    ],
    faqs: [
      {
        question: "What is the salary package for freshers?",
        answer: "TCS offers ₹3.36 LPA for most freshers, with higher packages for specialized roles."
      },
      {
        question: "Is there training provided?",
        answer: "Yes, TCS provides comprehensive 2-3 months training program before project allocation."
      },
      {
        question: "What are the career growth opportunities?",
        answer: "TCS has well-defined career progression paths with regular appraisals and skill development programs."
      }
    ]
  }
  // Add more companies as needed
};

const CompanyDetail = () => {
  const { companyId } = useParams();
  const navigate = useNavigate();
  
  const company = companyData[companyId || ""] || companyData["zoho"];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="glass-card border-0 border-b border-primary/10 sticky top-16 z-40">
        <div className="container mx-auto px-4 py-6">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4 text-primary hover:bg-primary/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Companies
          </Button>
          
          <div className="flex items-start gap-6">
            <div className="text-6xl">{company.logo}</div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{company.name}</h1>
              <p className="text-muted-foreground mb-4 max-w-2xl">{company.description}</p>
              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  {company.category}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {company.location}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  {company.employees}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Eligibility Criteria */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Eligibility Criteria
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong className="text-primary">Minimum CGPA:</strong>
                    <p>{company.eligibility.cgpa}</p>
                  </div>
                  <div>
                    <strong className="text-primary">Eligible Branches:</strong>
                    <p>{Array.isArray(company.eligibility.branches) 
                      ? company.eligibility.branches.join(", ") 
                      : company.eligibility.branches}
                    </p>
                  </div>
                  <div>
                    <strong className="text-primary">Backlogs Policy:</strong>
                    <p>{company.eligibility.backlogs}</p>
                  </div>
                  <div>
                    <strong className="text-primary">Eligible Year:</strong>
                    <p>{company.eligibility.year}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Interview Rounds */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Interview Process
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {company.rounds.map((round: any, index: number) => (
                    <div key={index} className="flex items-start gap-4 p-4 bg-primary/5 rounded-lg">
                      <div className="flex items-center justify-center w-8 h-8 bg-primary text-white rounded-full text-sm font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{round.name}</h4>
                        <p className="text-sm text-primary font-medium">{round.duration}</p>
                        <p className="text-sm text-muted-foreground mt-1">{round.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Preparation Tips */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  Preparation Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {company.tips.map((tip: string, index: number) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Difficulty Level</span>
                    <Badge variant="outline" className="border-primary text-primary">
                      Medium
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Success Rate</span>
                    <span className="font-semibold text-primary">12%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Avg. Process Time</span>
                    <span className="font-semibold">2-3 weeks</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* FAQs */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {company.faqs.map((faq: any, index: number) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent>
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetail;