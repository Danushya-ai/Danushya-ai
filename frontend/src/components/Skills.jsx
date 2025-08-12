import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Code, Brain, Database, Wrench, Users, Lightbulb } from "lucide-react";

const Skills = ({ data }) => {
  const skillCategories = [
    { name: "Programming", icon: Code, color: "bg-blue-500" },
    { name: "AI/ML", icon: Brain, color: "bg-purple-500" },
    { name: "Database", icon: Database, color: "bg-green-500" },
    { name: "Hardware", icon: Wrench, color: "bg-orange-500" },
    { name: "Frontend", icon: Users, color: "bg-pink-500" },
    { name: "Computer Science", icon: Lightbulb, color: "bg-indigo-500" }
  ];

  const getCategoryIcon = (category) => {
    const cat = skillCategories.find(c => c.name === category);
    return cat ? { Icon: cat.icon, color: cat.color } : { Icon: Code, color: "bg-gray-500" };
  };

  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Skills & Expertise</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills, tools, and soft skills
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
                  <Code className="w-6 h-6" />
                  Technical Skills
                </h3>
                
                <div className="space-y-6">
                  {data?.technical?.map((skill, index) => {
                    const { Icon, color } = getCategoryIcon(skill.category);
                    return (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 ${color} rounded-lg flex items-center justify-center`}>
                              <Icon className="w-4 h-4 text-white" />
                            </div>
                            <div>
                              <p className="font-medium text-slate-900">{skill.name}</p>
                              <p className="text-sm text-slate-500">{skill.category}</p>
                            </div>
                          </div>
                          <span className="text-sm font-medium text-slate-600">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tools & Soft Skills */}
          <div className="space-y-8">
            {/* Tools & Technologies */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <Wrench className="w-5 h-5" />
                  Tools & Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {data?.tools?.map((tool, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700"
                    >
                      {tool}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Soft Skills */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Soft Skills
                </h3>
                <div className="space-y-3">
                  {data?.soft?.map((skill, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                      <span className="text-slate-700">{skill}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Skill Categories Overview */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Areas of Expertise</h3>
                <div className="space-y-3">
                  {skillCategories.map((category, index) => {
                    const Icon = category.icon;
                    const skillCount = data?.technical?.filter(skill => skill.category === category.name).length || 0;
                    
                    if (skillCount === 0) return null;
                    
                    return (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 ${category.color} rounded flex items-center justify-center`}>
                            <Icon className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-slate-700 font-medium">{category.name}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {skillCount} skill{skillCount !== 1 ? 's' : ''}
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;