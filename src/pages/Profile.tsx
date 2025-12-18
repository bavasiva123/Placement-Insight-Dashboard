import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  GraduationCap, 
  Briefcase, 
  Award, 
  Edit, 
  Save,
  BookOpen,
  Target,
  TrendingUp
} from "lucide-react";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@university.edu",
    phone: "+91 9876543210",
    location: "Chennai, Tamil Nadu",
    branch: "Computer Science Engineering",
    year: "Final Year (2024)",
    cgpa: "8.75",
    skills: ["JavaScript", "React", "Node.js", "Python", "SQL", "MongoDB"],
    interests: ["Web Development", "Machine Learning", "Data Science"],
    achievements: ["Dean's List 2023", "Best Project Award", "Hackathon Winner"],
    targetCompanies: ["Google", "Microsoft", "Zoho", "TCS", "Accenture"]
  });

  const { toast } = useToast();

  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: "Profile Updated!",
      description: "Your profile has been successfully updated.",
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-4">
                <span className="gradient-text">My Profile</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Manage your profile information and track your placement journey.
              </p>
            </div>
            <Button
              onClick={isEditing ? handleSave : () => setIsEditing(true)}
              className={isEditing ? "btn-hero border-0" : ""}
              variant={isEditing ? "default" : "outline"}
            >
              {isEditing ? (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              ) : (
                <>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Basic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    {isEditing ? (
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="border-primary/20 focus:border-primary"
                      />
                    ) : (
                      <p className="p-3 bg-muted/50 rounded-lg">{profileData.name}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    {isEditing ? (
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="border-primary/20 focus:border-primary"
                      />
                    ) : (
                      <p className="p-3 bg-muted/50 rounded-lg flex items-center gap-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        {profileData.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    {isEditing ? (
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        className="border-primary/20 focus:border-primary"
                      />
                    ) : (
                      <p className="p-3 bg-muted/50 rounded-lg flex items-center gap-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        {profileData.phone}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    {isEditing ? (
                      <Input
                        id="location"
                        value={profileData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        className="border-primary/20 focus:border-primary"
                      />
                    ) : (
                      <p className="p-3 bg-muted/50 rounded-lg flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        {profileData.location}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Academic Information */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  Academic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Branch</Label>
                    <p className="p-3 bg-muted/50 rounded-lg flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-muted-foreground" />
                      {profileData.branch}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label>Year</Label>
                    <p className="p-3 bg-muted/50 rounded-lg flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      {profileData.year}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label>CGPA</Label>
                    <p className="p-3 bg-muted/50 rounded-lg flex items-center gap-2 font-semibold text-primary">
                      <Award className="w-4 h-4" />
                      {profileData.cgpa}/10.0
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Skills & Interests */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary" />
                  Skills & Interests
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-base font-semibold">Technical Skills</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {profileData.skills.map((skill, index) => (
                      <Badge key={index} className="bg-primary/10 text-primary hover:bg-primary/20">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <Label className="text-base font-semibold">Areas of Interest</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {profileData.interests.map((interest, index) => (
                      <Badge key={index} variant="outline" className="border-secondary text-secondary">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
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
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Profile Completion</span>
                    <span className="font-semibold text-primary">85%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full w-[85%]"></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Applications Sent</span>
                    <span className="font-semibold">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Interviews Scheduled</span>
                    <span className="font-semibold">3</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {profileData.achievements.map((achievement, index) => (
                    <div key={index} className="p-3 bg-primary/5 rounded-lg flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">{achievement}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Target Companies */}
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Target Companies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {profileData.targetCompanies.map((company, index) => (
                    <div key={index} className="p-2 hover:bg-primary/5 rounded-lg transition-colors cursor-pointer">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{company}</span>
                        <TrendingUp className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;