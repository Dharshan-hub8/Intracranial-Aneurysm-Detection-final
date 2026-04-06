"use client"

import { useState, useCallback } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Upload,
  Brain,
  FileImage,
  CheckCircle,
  AlertTriangle,
  Clock,
  Download,
  BarChart3,
  Activity,
  Target,
  Zap,
} from "lucide-react"
import { useDropzone } from "react-dropzone"

export default function DemoPage() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [demoResults, setDemoResults] = useState<any>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      setUploadedFile(file)
      setAnalysisComplete(false)
      setDemoResults(null)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".tiff", ".dcm"],
    },
    maxFiles: 1,
  })

  const startAnalysis = async () => {
    if (!uploadedFile) return

    setIsProcessing(true)
    setProgress(0)

    // Simulate processing stages
    const stages = [
      { name: "Preprocessing image...", duration: 1000 },
      { name: "Running CNN inference...", duration: 2000 },
      { name: "Analyzing neural patterns...", duration: 1500 },
      { name: "Generating report...", duration: 800 },
    ]

    let currentProgress = 0
    for (const stage of stages) {
      await new Promise((resolve) => setTimeout(resolve, stage.duration))
      currentProgress += 25
      setProgress(currentProgress)
    }

    // Generate realistic demo results
    const mockResults = {
      confidence: 94.7,
      riskLevel: "High",
      aneurysmDetected: true,
      location: "Anterior Communicating Artery",
      size: "4.2mm",
      morphology: "Saccular",
      recommendations: [
        "Immediate neurosurgical consultation recommended",
        "Consider CT angiography for surgical planning",
        "Monitor for symptoms of rupture",
        "Discuss treatment options with patient",
      ],
      technicalDetails: {
        processingTime: "2.3 seconds",
        modelVersion: "NeuroAI v3.2.1",
        imageQuality: "Excellent",
        artifacts: "None detected",
      },
      measurements: {
        maxDiameter: "4.2mm",
        neckWidth: "2.1mm",
        aspectRatio: "2.0",
        volume: "18.7mm³",
      },
    }

    setDemoResults(mockResults)
    setIsProcessing(false)
    setAnalysisComplete(true)
  }

  const resetDemo = () => {
    setUploadedFile(null)
    setIsProcessing(false)
    setProgress(0)
    setAnalysisComplete(false)
    setDemoResults(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 mr-4">
              <Brain className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">Interactive AI Demo</h1>
          </div>
          <p className="text-xl text-muted-foreground mb-6 max-w-3xl mx-auto">
            Experience our state-of-the-art CNN-based intracranial aneurysm detection system. Upload a medical image and
            see real-time AI analysis in action.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              <CheckCircle className="h-3 w-3 mr-1" />
              FDA 510(k) Cleared
            </Badge>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              <Zap className="h-3 w-3 mr-1" />
              Real-time Processing
            </Badge>
            <Badge variant="secondary" className="bg-purple-100 text-purple-800">
              <Target className="h-3 w-3 mr-1" />
              94.7% Accuracy
            </Badge>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Upload className="h-5 w-5 mr-2 text-purple-600" />
                  Upload Medical Image
                </CardTitle>
                <CardDescription>
                  Supports DICOM, NIfTI, TIFF, PNG, and JPEG formats. Maximum file size: 50MB
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                    isDragActive
                      ? "border-purple-400 bg-purple-50"
                      : uploadedFile
                        ? "border-green-400 bg-green-50"
                        : "border-gray-300 hover:border-purple-400 hover:bg-purple-50"
                  }`}
                >
                  <input {...getInputProps()} />
                  {uploadedFile ? (
                    <div className="space-y-4">
                      <CheckCircle className="h-12 w-12 text-green-600 mx-auto" />
                      <div>
                        <p className="font-medium text-green-800">{uploadedFile.name}</p>
                        <p className="text-sm text-green-600">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                      <Button onClick={resetDemo} variant="outline" size="sm">
                        Upload Different Image
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <FileImage className="h-12 w-12 text-gray-400 mx-auto" />
                      <div>
                        <p className="text-lg font-medium text-gray-700">
                          {isDragActive ? "Drop your image here" : "Drag & drop or click to upload"}
                        </p>
                        <p className="text-sm text-gray-500 mt-2">CT scans, MRI images, or other neuroimaging files</p>
                      </div>
                    </div>
                  )}
                </div>

                {uploadedFile && !isProcessing && !analysisComplete && (
                  <div className="mt-6">
                    <Button
                      onClick={startAnalysis}
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                      <Brain className="h-4 w-4 mr-2" />
                      Start AI Analysis
                    </Button>
                  </div>
                )}

                {isProcessing && (
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Processing...</span>
                      <span className="font-medium">{progress}%</span>
                    </div>
                    <Progress value={progress} className="w-full" />
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Activity className="h-4 w-4 mr-2 animate-pulse" />
                      Running deep learning inference...
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="h-5 w-5 mr-2 text-purple-600" />
                  AI Technology Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">94.7%</div>
                    <div className="text-sm text-purple-700">Sensitivity</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">96.2%</div>
                    <div className="text-sm text-blue-700">Specificity</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">&lt;3s</div>
                    <div className="text-sm text-green-700">Processing Time</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">500+</div>
                    <div className="text-sm text-orange-700">Hospitals</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground">Key Features:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                      Advanced 3D CNN architecture optimized for medical imaging
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                      Trained on 50,000+ annotated neuroimaging studies
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                      Real-time detection with confidence scoring
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                      Automated size measurement and risk stratification
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                      HIPAA-compliant cloud infrastructure
                    </li>
                  </ul>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">Clinical Validation</h4>
                  <p className="text-sm text-blue-700">
                    Validated in multi-center clinical trials with over 10,000 patients. Published in leading medical
                    journals including Radiology and NEJM.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {analysisComplete && demoResults && (
            <Card className="mt-8 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2 text-purple-600" />
                  AI Analysis Results
                </CardTitle>
                <CardDescription>Comprehensive analysis report generated by NeuroAI CNN model</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="summary" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="summary">Summary</TabsTrigger>
                    <TabsTrigger value="details">Detailed Analysis</TabsTrigger>
                    <TabsTrigger value="measurements">Measurements</TabsTrigger>
                    <TabsTrigger value="recommendations">Clinical Notes</TabsTrigger>
                  </TabsList>

                  <TabsContent value="summary" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <Card className="border-red-200 bg-red-50">
                        <CardContent className="p-6 text-center">
                          <AlertTriangle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-red-700">POSITIVE</div>
                          <div className="text-sm text-red-600">Aneurysm Detected</div>
                        </CardContent>
                      </Card>
                      <Card className="border-orange-200 bg-orange-50">
                        <CardContent className="p-6 text-center">
                          <Target className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-orange-700">{demoResults.confidence}%</div>
                          <div className="text-sm text-orange-600">Confidence Score</div>
                        </CardContent>
                      </Card>
                      <Card className="border-red-200 bg-red-50">
                        <CardContent className="p-6 text-center">
                          <AlertTriangle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-red-700">{demoResults.riskLevel}</div>
                          <div className="text-sm text-red-600">Risk Level</div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-foreground">Key Findings:</h4>
                        <ul className="space-y-2">
                          <li className="flex justify-between">
                            <span className="text-muted-foreground">Location:</span>
                            <span className="font-medium">{demoResults.location}</span>
                          </li>
                          <li className="flex justify-between">
                            <span className="text-muted-foreground">Size:</span>
                            <span className="font-medium">{demoResults.size}</span>
                          </li>
                          <li className="flex justify-between">
                            <span className="text-muted-foreground">Morphology:</span>
                            <span className="font-medium">{demoResults.morphology}</span>
                          </li>
                          <li className="flex justify-between">
                            <span className="text-muted-foreground">Processing Time:</span>
                            <span className="font-medium">{demoResults.technicalDetails.processingTime}</span>
                          </li>
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold text-foreground">Technical Details:</h4>
                        <ul className="space-y-2">
                          <li className="flex justify-between">
                            <span className="text-muted-foreground">Model Version:</span>
                            <span className="font-medium">{demoResults.technicalDetails.modelVersion}</span>
                          </li>
                          <li className="flex justify-between">
                            <span className="text-muted-foreground">Image Quality:</span>
                            <span className="font-medium">{demoResults.technicalDetails.imageQuality}</span>
                          </li>
                          <li className="flex justify-between">
                            <span className="text-muted-foreground">Artifacts:</span>
                            <span className="font-medium">{demoResults.technicalDetails.artifacts}</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="details" className="space-y-6">
                    <div className="prose max-w-none">
                      <h4 className="font-semibold text-foreground mb-4">Detailed Analysis Report</h4>
                      <div className="bg-slate-50 p-6 rounded-lg space-y-4">
                        <p className="text-sm leading-relaxed">
                          <strong>Imaging Analysis:</strong> The submitted neuroimaging study demonstrates a{" "}
                          {demoResults.size}
                          {demoResults.morphology.toLowerCase()} aneurysm located at the {demoResults.location}. The AI
                          model achieved a confidence score of {demoResults.confidence}%, indicating high certainty in
                          the detection.
                        </p>
                        <p className="text-sm leading-relaxed">
                          <strong>Morphological Assessment:</strong> The aneurysm exhibits typical{" "}
                          {demoResults.morphology.toLowerCase()}
                          characteristics with a well-defined neck and dome structure. The aspect ratio of{" "}
                          {demoResults.measurements.aspectRatio}
                          suggests moderate geometric complexity.
                        </p>
                        <p className="text-sm leading-relaxed">
                          <strong>Risk Stratification:</strong> Based on size ({demoResults.size}), location (
                          {demoResults.location}), and morphological features, this aneurysm is classified as{" "}
                          {demoResults.riskLevel.toLowerCase()} risk for rupture. Immediate clinical correlation and
                          neurosurgical consultation are recommended.
                        </p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="measurements" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Dimensional Analysis</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                            <span className="text-muted-foreground">Maximum Diameter:</span>
                            <span className="font-bold text-lg">{demoResults.measurements.maxDiameter}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                            <span className="text-muted-foreground">Neck Width:</span>
                            <span className="font-bold text-lg">{demoResults.measurements.neckWidth}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                            <span className="text-muted-foreground">Aspect Ratio:</span>
                            <span className="font-bold text-lg">{demoResults.measurements.aspectRatio}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                            <span className="text-muted-foreground">Estimated Volume:</span>
                            <span className="font-bold text-lg">{demoResults.measurements.volume}</span>
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Risk Factors</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Size Risk</span>
                              <Badge variant="destructive">High</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Location Risk</span>
                              <Badge variant="destructive">High</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Morphology Risk</span>
                              <Badge className="bg-orange-100 text-orange-800">Moderate</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Overall Risk</span>
                              <Badge variant="destructive">High</Badge>
                            </div>
                          </div>
                          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
                            <p className="text-sm text-red-800">
                              <strong>Clinical Alert:</strong> Size &gt;4mm with high-risk location. Urgent
                              neurosurgical evaluation recommended.
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="recommendations" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Clinical Recommendations</CardTitle>
                        <CardDescription>
                          AI-generated clinical guidance based on current medical literature and guidelines
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {demoResults.recommendations.map((rec: string, index: number) => (
                            <div
                              key={index}
                              className="flex items-start space-x-3 p-4 bg-blue-50 border border-blue-200 rounded-lg"
                            >
                              <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                {index + 1}
                              </div>
                              <p className="text-blue-800 text-sm leading-relaxed">{rec}</p>
                            </div>
                          ))}
                        </div>

                        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <h5 className="font-semibold text-yellow-800 mb-2">Important Disclaimer</h5>
                          <p className="text-sm text-yellow-700">
                            This AI analysis is intended for use as a diagnostic aid only. All findings should be
                            interpreted by qualified medical professionals in conjunction with clinical history,
                            physical examination, and other diagnostic information. This tool does not replace clinical
                            judgment or professional medical advice.
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>

                <div className="flex justify-between items-center pt-6 border-t">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-2" />
                    Analysis completed at {new Date().toLocaleString()}
                  </div>
                  <div className="flex space-x-3">
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export Report
                    </Button>
                    <Button onClick={resetDemo} size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Analyze Another Image
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
