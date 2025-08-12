import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, FileText, Users, Calendar, Award, BookOpen } from "lucide-react";

const Achievements = ({ data }) => {
  const getTypeIcon = (type) => {
    switch (type) {
      case "Publication":
        return <FileText className="w-5 h-5" />;
      case "Conference":
        return <BookOpen className="w-5 h-5" />;
      case "Leadership":
        return <Users className="w-5 h-5" />;
      default:
        return <Trophy className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "Publication":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Conference":
        return "bg-green-100 text-green-800 border-green-200";
      case "Leadership":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <section id="achievements" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Achievements & Recognition</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Notable accomplishments, publications, and recognition in academics and professional development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {data?.achievements?.map((achievement) => (
            <Card key={achievement.id} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    {getTypeIcon(achievement.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-xl text-slate-900">
                        {achievement.title}
                      </CardTitle>
                      <Badge className={getTypeColor(achievement.type)}>
                        {achievement.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
                      <Calendar className="w-4 h-4" />
                      <span>{achievement.date}</span>
                      {achievement.location && (
                        <>
                          <span>•</span>
                          <span>{achievement.location}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 leading-relaxed">
                  {achievement.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certifications */}
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-slate-900 flex items-center gap-3">
                <Award className="w-6 h-6" />
                Certifications & Workshops
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {data?.certifications?.map((cert) => (
                  <div key={cert.id} className="border border-slate-200 rounded-lg p-4 hover:bg-slate-50 transition-colors">
                    <h4 className="font-semibold text-slate-900 mb-2">{cert.name}</h4>
                    <p className="text-slate-600 text-sm mb-2">{cert.issuer}</p>
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      <Calendar className="w-3 h-3" />
                      <span>{cert.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Extra-curricular Activities */}
        <div className="max-w-4xl mx-auto mt-8">
          <Card className="bg-gradient-to-r from-slate-50 to-slate-100">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center justify-center gap-3">
                  <Users className="w-6 h-6" />
                  Community Involvement
                </h3>
                <p className="text-slate-600">Active participation in community service and leadership roles</p>
              </div>
              
              <div className="space-y-4">
                {data?.activities?.map((activity, index) => (
                  <div key={index} className="flex items-center gap-3 justify-center">
                    <div className="w-2 h-2 bg-slate-900 rounded-full"></div>
                    <span className="text-slate-700">{activity}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Achievements;