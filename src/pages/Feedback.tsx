import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { MessageSquare, Star, Send, ThumbsUp, Heart, Lightbulb } from "lucide-react";
import { ref, push } from "firebase/database";
import { db } from "@/lib/firebase";
const Feedback = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "",
    rating: "",
    experience: "",
    suggestions: "",
    improvements: [] as string[],
    wouldRecommend: ""
  });

  const { toast } = useToast();

  const improvementOptions = [
    "More company information",
    "Better user interface",
    "Additional analytics",
    "Mobile app version",
    "Interview preparation resources",
    "Company comparison feature"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    await push(ref(db, "feedback"), {
      ...formData,
      submittedAt: Date.now()
    });

    toast({
      title: "Thank you for your feedback!",
      description: "Your feedback has been submitted successfully. We appreciate your input!",
    });

    setFormData({
      name: "",
      email: "",
      category: "",
      rating: "",
      experience: "",
      suggestions: "",
      improvements: [],
      wouldRecommend: ""
    });
  } catch (error: any) {
    toast({
      title: "Error",
      description: "Failed to submit feedback: " + error.message,
      variant: "destructive"
    });
  }
};

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImprovementChange = (improvement: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      improvements: checked
        ? [...prev.improvements, improvement]
        : prev.improvements.filter(item => item !== improvement)
    }));
  };

  const renderStars = (rating: string) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-6 h-6 cursor-pointer transition-colors ${
          index < parseInt(rating || "0")
            ? "fill-yellow-400 text-yellow-400"
            : "text-gray-300 hover:text-yellow-400"
        }`}
        onClick={() => handleInputChange("rating", String(index + 1))}
      />
    ));
  };

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Share Your Feedback</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your feedback helps us improve the Placement Insight Dashboard. 
            Share your experience and suggestions with us.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Feedback Form */}
          <div className="lg:col-span-2">
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  Feedback Form
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Basic Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name (Optional)</Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="border-primary/20 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email (Optional)</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="border-primary/20 focus:border-primary"
                      />
                    </div>
                  </div>

                  {/* Feedback Category */}
                  <div className="space-y-3">
                    <Label>Feedback Category</Label>
                    <RadioGroup
                      value={formData.category}
                      onValueChange={(value) => handleInputChange("category", value)}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="general" id="general" />
                        <Label htmlFor="general">General Feedback</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="bug" id="bug" />
                        <Label htmlFor="bug">Bug Report</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="feature" id="feature" />
                        <Label htmlFor="feature">Feature Request</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="content" id="content" />
                        <Label htmlFor="content">Content Feedback</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Rating */}
                  <div className="space-y-3">
                    <Label>Overall Rating</Label>
                    <div className="flex items-center space-x-2">
                      {renderStars(formData.rating)}
                      {formData.rating && (
                        <span className="ml-3 text-sm text-muted-foreground">
                          {formData.rating} out of 5 stars
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="space-y-2">
                    <Label htmlFor="experience">Your Experience</Label>
                    <Textarea
                      id="experience"
                      placeholder="Tell us about your experience using the Placement Insight Dashboard..."
                      value={formData.experience}
                      onChange={(e) => handleInputChange("experience", e.target.value)}
                      className="min-h-[120px] border-primary/20 focus:border-primary"
                      required
                    />
                  </div>

                  {/* Improvements */}
                  <div className="space-y-3">
                    <Label>What would you like to see improved?</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {improvementOptions.map((option) => (
                        <div key={option} className="flex items-center space-x-2">
                          <Checkbox
                            id={option}
                            checked={formData.improvements.includes(option)}
                            onCheckedChange={(checked) => 
                              handleImprovementChange(option, checked as boolean)
                            }
                          />
                          <Label
                            htmlFor={option}
                            className="text-sm font-normal cursor-pointer"
                          >
                            {option}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Suggestions */}
                  <div className="space-y-2">
                    <Label htmlFor="suggestions">Additional Suggestions</Label>
                    <Textarea
                      id="suggestions"
                      placeholder="Any additional suggestions or comments..."
                      value={formData.suggestions}
                      onChange={(e) => handleInputChange("suggestions", e.target.value)}
                      className="min-h-[100px] border-primary/20 focus:border-primary"
                    />
                  </div>

                  {/* Recommendation */}
                  <div className="space-y-3">
                    <Label>Would you recommend this platform to others?</Label>
                    <RadioGroup
                      value={formData.wouldRecommend}
                      onValueChange={(value) => handleInputChange("wouldRecommend", value)}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="definitely" id="definitely" />
                        <Label htmlFor="definitely">Definitely</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="probably" id="probably" />
                        <Label htmlFor="probably">Probably</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="not-sure" id="not-sure" />
                        <Label htmlFor="not-sure">Not Sure</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="probably-not" id="probably-not" />
                        <Label htmlFor="probably-not">Probably Not</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Button type="submit" className="w-full btn-hero border-0 text-lg py-3">
                    <Send className="w-5 h-5 mr-2" />
                    Submit Feedback
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Why Feedback Matters */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Heart className="w-5 h-5 text-primary" />
                  Why Your Feedback Matters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>Your feedback helps us:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <ThumbsUp className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Improve user experience</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Add requested features</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MessageSquare className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Fix issues faster</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Prioritize development</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>Have urgent questions or need immediate assistance?</p>
                <div className="space-y-2">
                  <p><strong>Email:</strong> support@placementinsight.edu</p>
                  <p><strong>Phone:</strong> +91 44 1234 5678</p>
                  <p><strong>Hours:</strong> Mon-Fri, 9 AM - 6 PM</p>
                </div>
              </CardContent>
            </Card>

            {/* Recent Feedback Stats */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">Community Impact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">4.8/5</p>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-secondary">450+</p>
                  <p className="text-sm text-muted-foreground">Feedback Submissions</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">95%</p>
                  <p className="text-sm text-muted-foreground">Would Recommend</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;