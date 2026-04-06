"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, Share, Eye, AlertTriangle, CheckCircle, Info } from "lucide-react"

const mockResults = [
  {
    id: "AN-2024-005",
    patientId: "P-12349",
    filename: "brain_scan_001.dcm",
    timestamp: "2024-01-15 14:30:22",
    result: {
      detected: true,
      confidence: 94.2,
      riskLevel: "high" as const,
      location: "Anterior Communicating Artery",
      size: "4.2mm",
      recommendations: [
        "Immediate neurosurgical consultation recommended",
        "Consider CT angiography for detailed assessment",
        "Monitor for symptoms of rupture",
      ],
    },
  },
]

export function AnalysisResults() {
  if (mockResults.length === 0) {
    return (
      <Card className="border-border/50">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Info className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Results Yet</h3>
          <p className="text-muted-foreground text-center">
            Upload medical images above to see AI analysis results here
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {mockResults.map((result) => (
        <Card key={result.id} className="border-border/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <span>Analysis Results - {result.id}</span>
                  {result.result.detected ? (
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                  ) : (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  )}
                </CardTitle>
                <CardDescription>
                  Patient: {result.patientId} • File: {result.filename} • {result.timestamp}
                </CardDescription>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  View Image
                </Button>
                <Button variant="outline" size="sm">
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="summary" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="summary">Summary</TabsTrigger>
                <TabsTrigger value="details">Detailed Analysis</TabsTrigger>
                <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              </TabsList>

              <TabsContent value="summary" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="border-border/50">
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-foreground mb-2">
                          {result.result.detected ? "DETECTED" : "NOT DETECTED"}
                        </div>
                        <Badge variant={result.result.detected ? "destructive" : "default"} className="text-sm">
                          {result.result.detected ? "Aneurysm Found" : "No Aneurysm"}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/50">
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-secondary mb-2">
                          {result.result.confidence.toFixed(1)}%
                        </div>
                        <div className="text-sm text-muted-foreground">Confidence Score</div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/50">
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div
                          className={`text-2xl font-bold mb-2 capitalize ${
                            result.result.riskLevel === "high"
                              ? "text-red-600"
                              : result.result.riskLevel === "medium"
                                ? "text-orange-600"
                                : "text-green-600"
                          }`}
                        >
                          {result.result.riskLevel}
                        </div>
                        <div className="text-sm text-muted-foreground">Risk Level</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="details" className="space-y-4">
                {result.result.detected && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Aneurysm Details</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Location:</span>
                          <span className="font-medium">{result.result.location}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Size:</span>
                          <span className="font-medium">{result.result.size}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Risk Level:</span>
                          <Badge
                            variant={
                              result.result.riskLevel === "high"
                                ? "destructive"
                                : result.result.riskLevel === "medium"
                                  ? "secondary"
                                  : "default"
                            }
                          >
                            {result.result.riskLevel}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-3">AI Analysis Metrics</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Detection Confidence:</span>
                          <span className="font-medium">{result.result.confidence.toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Processing Time:</span>
                          <span className="font-medium">23.4 seconds</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Model Version:</span>
                          <span className="font-medium">NeuroAI v2.1.3</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="recommendations" className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Clinical Recommendations</h4>
                  <div className="space-y-3">
                    {result.result.recommendations.map((recommendation, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-card rounded-lg">
                        <div className="flex-shrink-0 w-6 h-6 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground text-sm font-medium">
                          {index + 1}
                        </div>
                        <p className="text-sm text-foreground">{recommendation}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                    <div>
                      <h5 className="font-medium text-orange-800">Important Notice</h5>
                      <p className="text-sm text-orange-700 mt-1">
                        This AI analysis is intended to assist medical professionals and should not replace clinical
                        judgment. Always consult with qualified healthcare providers for diagnosis and treatment
                        decisions.
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
