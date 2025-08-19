import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  GraduationCap,
  Award,
  Users,
  Code,
  Database,
  Globe,
} from "lucide-react"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-heading font-bold text-xl text-primary">Mahabubur Rahman</div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-foreground hover:text-primary transition-colors">
                About
              </a>
              <a href="#experience" className="text-foreground hover:text-primary transition-colors">
                Experience
              </a>
              <a href="#projects" className="text-foreground hover:text-primary transition-colors">
                Projects
              </a>
              <a href="#research" className="text-foreground hover:text-primary transition-colors">
                Research
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <img
              src="/mahabubur-rahman-new.jpg"
              alt="Mahabubur Rahman"
              className="w-80 h-80 md:w-96 md:h-96 rounded-full mx-auto mb-6 border-4 border-primary/20 object-cover shadow-xl"
              style={{
                objectPosition: "center top",
                filter: "blur(0.3px) contrast(0.95)",
              }}
            />
          </div>
          <h1 className="font-heading font-black text-4xl md:text-6xl mb-6 text-foreground">Mahabubur Rahman</h1>
          <p className="font-body text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Computer Science Graduate | Full-Stack Developer | Research Enthusiast
          </p>
          <p className="font-body text-lg text-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
            Recent Computer Science graduate (CGPA: 3.74) with hands-on experience in Python, system optimization, and
            full-stack web development. Skilled in teaching and mentoring undergraduates, with projects spanning machine
            learning, bioinformatics, and 3D graphics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="font-body font-medium">
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
            <Button variant="outline" size="lg" className="font-body font-medium bg-transparent">
              <ExternalLink className="mr-2 h-5 w-5" />
              View Projects
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="font-body text-lg leading-relaxed mb-6">
                I'm a passionate Computer Science graduate from BRAC University with a strong foundation in software
                development, machine learning, and system design. My journey has been marked by academic excellence,
                practical experience, and a commitment to continuous learning.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="secondary" className="font-body">
                  Python
                </Badge>
                <Badge variant="secondary" className="font-body">
                  JavaScript
                </Badge>
                <Badge variant="secondary" className="font-body">
                  Laravel
                </Badge>
                <Badge variant="secondary" className="font-body">
                  Next.js
                </Badge>
                <Badge variant="secondary" className="font-body">
                  Machine Learning
                </Badge>
                <Badge variant="secondary" className="font-body">
                  MySQL
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span className="font-body">Dhaka, Bangladesh</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <GraduationCap className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="font-heading font-bold text-2xl">3.74</div>
                  <div className="font-body text-sm text-muted-foreground">CGPA</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="font-heading font-bold text-2xl">100+</div>
                  <div className="font-body text-sm text-muted-foreground">Students Taught</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Code className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="font-heading font-bold text-2xl">6+</div>
                  <div className="font-body text-sm text-muted-foreground">Major Projects</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="font-heading font-bold text-2xl">2</div>
                  <div className="font-body text-sm text-muted-foreground">Publications</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center">Experience</h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 h-full w-0.5 bg-primary/20"></div>
            <div className="space-y-12">
              <div className="relative flex items-center">
                <div className="absolute left-0 md:left-1/2 md:transform md:-translate-x-1/2 w-8 h-8 bg-primary rounded-full border-4 border-background z-10"></div>
                <Card className="ml-12 md:ml-0 md:w-1/2 md:mr-8">
                  <CardHeader>
                    <CardTitle className="font-heading">Undergraduate Teaching Assistant</CardTitle>
                    <CardDescription className="font-body">BRAC University • Nov 2023 – May 2025</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="font-body space-y-2 text-sm">
                      <li>
                        • Taught Python, Data Structures, Digital Logic, and Discrete Mathematics to 100+ undergraduates
                      </li>
                      <li>• Improved lab performance scores by 15% through effective teaching methods</li>
                      <li>• Mentored students in debugging and algorithmic thinking</li>
                      <li>• Several mentees ranked in top 10% of programming contests</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Globe className="h-6 w-6 text-primary" />
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <CardTitle className="font-heading">Job Search Website</CardTitle>
                <CardDescription className="font-body">PHP, MySQL, Web Development</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-body text-sm mb-4">
                  Built a job search platform serving 200+ users, enabling companies to post jobs and candidates to
                  apply directly.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="font-body text-xs">
                    PHP
                  </Badge>
                  <Badge variant="outline" className="font-body text-xs">
                    MySQL
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Code className="h-6 w-6 text-primary" />
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <CardTitle className="font-heading">3D Globe Runner</CardTitle>
                <CardDescription className="font-body">Python, OpenGL, GLUT</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-body text-sm mb-4">
                  Designed a 3D interactive game with real-time obstacle generation, collision detection, and smooth
                  navigation.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="font-body text-xs">
                    Python
                  </Badge>
                  <Badge variant="outline" className="font-body text-xs">
                    OpenGL
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Database className="h-6 w-6 text-primary" />
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <CardTitle className="font-heading">Cricket Analysis Website</CardTitle>
                <CardDescription className="font-body">Laravel, API Integration</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-body text-sm mb-4">
                  Created a cricket analytics platform integrating 3 live APIs, delivering stats to 500+ unique
                  visitors.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="font-body text-xs">
                    Laravel
                  </Badge>
                  <Badge variant="outline" className="font-body text-xs">
                    APIs
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Code className="h-6 w-6 text-primary" />
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <CardTitle className="font-heading">Protein Classification</CardTitle>
                <CardDescription className="font-body">Python, ML, Random Forest</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-body text-sm mb-4">
                  Implemented ML models to classify protein families, achieving up to 92% accuracy using various
                  algorithms.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="font-body text-xs">
                    Python
                  </Badge>
                  <Badge variant="outline" className="font-body text-xs">
                    ML
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Globe className="h-6 w-6 text-primary" />
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <CardTitle className="font-heading">Pet Service Platform</CardTitle>
                <CardDescription className="font-body">MERN Stack</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-body text-sm mb-4">
                  Built a pet adoption/rescue platform supporting 100+ listings with integrated shelter locator and
                  messaging.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="font-body text-xs">
                    React
                  </Badge>
                  <Badge variant="outline" className="font-body text-xs">
                    Node.js
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center">Research & Publications</h2>
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-heading text-xl">
                  Developing an Adaptive Model for Customer Service Conversations
                </CardTitle>
                <CardDescription className="font-body">
                  Leveraging Affective Anthropomorphic Intelligent Systems to Enhance Customer Emotion and Trust
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-body text-sm text-muted-foreground mb-4">
                  Authors: Argha Protim Angan, Sadia Anjum Farea, <strong>Mahabubur Rahman</strong>, Dr. Md. Golam
                  Rabiul Alam
                </p>
                <Badge className="font-body">In Development</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-heading text-xl">
                  Financial Voucher Analysis with LVMs and Financial LLMs
                </CardTitle>
                <CardDescription className="font-body">
                  Accepted at ICOCT 2025, Bangalore, India (June 13-14, 2025)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-body text-sm text-muted-foreground mb-4">
                  Authors: Md. Mohtasim Fuad, Vishwanath Akuthota, Ashifur Rahman, Sadia Anjum Farea,{" "}
                  <strong>Mahabubur Rahman</strong>, Amit Esh Chowdhury, Ahmed Selim Anwar, Md Sadi Ashraf
                </p>
                <Badge variant="secondary" className="font-body">
                  Accepted
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-12 text-center">Achievements</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="font-heading mb-2">Dean's List</CardTitle>
                <p className="font-body text-sm text-muted-foreground">
                  Awarded for academic excellence (High Distinction) at BRAC University
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <GraduationCap className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="font-heading mb-2">Academic Scholarship</CardTitle>
                <p className="font-body text-sm text-muted-foreground">
                  75% scholarship granted for outstanding semester performance (July 2023 – May 2025)
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <Code className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="font-heading mb-2">Programming Contest</CardTitle>
                <p className="font-body text-sm text-muted-foreground">
                  7th Place in Intra-University Programming Contest (June 2022)
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-8">Get In Touch</h2>
          <p className="font-body text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            I'm always interested in new opportunities and collaborations. Feel free to reach out if you'd like to
            discuss potential projects or just connect!
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Mail className="h-8 w-8 text-primary mx-auto mb-4" />
                <CardTitle className="font-heading text-lg mb-2">Email</CardTitle>
                <p className="font-body text-sm text-muted-foreground">rahmanmahabubur771@gmail.com</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Phone className="h-8 w-8 text-primary mx-auto mb-4" />
                <CardTitle className="font-heading text-lg mb-2">Phone</CardTitle>
                <p className="font-body text-sm text-muted-foreground">01904438138</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6 text-center">
                <MapPin className="h-8 w-8 text-primary mx-auto mb-4" />
                <CardTitle className="font-heading text-lg mb-2">Location</CardTitle>
                <p className="font-body text-sm text-muted-foreground">Dhaka, Bangladesh</p>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center gap-6">
            <Button variant="outline" size="lg" className="font-body bg-transparent">
              <Github className="mr-2 h-5 w-5" />
              GitHub
            </Button>
            <Button variant="outline" size="lg" className="font-body bg-transparent">
              <Linkedin className="mr-2 h-5 w-5" />
              LinkedIn
            </Button>
            <Button size="lg" className="font-body">
              <Mail className="mr-2 h-5 w-5" />
              Send Message
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-body text-sm text-muted-foreground">
            © 2025 Mahabubur Rahman. Built with Next.js and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  )
}
