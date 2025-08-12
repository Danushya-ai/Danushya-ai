import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, MapPin, Calendar, Award, BookOpen } from "lucide-react";

const Education = ({ data }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "Currently Pursuing":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Completed":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Education</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            My academic journey and qualifications in Information Technology and Computer Science
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {data?.map((education) => (
            <Card key={education.id} className="hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-slate-900">
              <CardHeader>
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-2xl text-slate-900 mb-2 flex items-center gap-3">
                      <GraduationCap className="w-6 h-6" />
                      {education.degree}
                    </CardTitle>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-slate-600">
                        <BookOpen className="w-4 h-4" />
                        <span className="font-medium text-lg">{education.institution}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-slate-500">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{education.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{education.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge className={getStatusColor(education.status)}>
                      {education.status}
                    </Badge>
                    {education.grade && (
                      <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-lg">
                        <Award className="w-4 h-4 text-slate-600" />
                        <span className="font-semibold text-slate-900">{education.grade}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Academic Achievements Section */}
        <div className="max-w-4xl mx-auto mt-12">
          <Card className="bg-slate-50 border-0">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">Academic Highlights</h3>
                <p className="text-slate-600">Key achievements and recognitions during my academic journey</p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2">High CGPA</h4>
                  <p className="text-slate-600 text-sm">Maintaining 8.9 CGPA in B.Tech Information Technology</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2">Research Focus</h4>
                  <p className="text-slate-600 text-sm">Published research papers and presented at international conferences</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2">Leadership</h4>
                  <p className="text-slate-600 text-sm">Creative Team Leader and active participation in extracurricular activities</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;