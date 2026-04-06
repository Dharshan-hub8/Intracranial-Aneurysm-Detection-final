"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Upload, FileImage, X, CheckCircle, AlertCircle } from "lucide-react"
import { useDropzone } from "react-dropzone"
import { useToast } from "@/hooks/use-toast"

interface UploadedFile {
  id: string
  file: File
  status: "uploading" | "processing" | "completed" | "error"
  progress: number
  result?: {
    confidence: number
    detected: boolean
    riskLevel: "low" | "medium" | "high"
  }
}

export function FileUploadSection() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const { toast } = useToast()

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const newFiles: UploadedFile[] = acceptedFiles.map((file) => ({
        id: Math.random().toString(36).substr(2, 9),
        file,
        status: "uploading",
        progress: 0,
      }))

      setUploadedFiles((prev) => [...prev, ...newFiles])

      // Simulate file upload and processing
      newFiles.forEach((uploadedFile) => {
        simulateFileProcessing(uploadedFile.id)
      })

      toast({
        title: "Files Uploaded",
        description: `${acceptedFiles.length} file(s) uploaded successfully`,
      })
    },
    [toast],
  )

  const simulateFileProcessing = (fileId: string) => {
    // Simulate upload progress
    let progress = 0
    const uploadInterval = setInterval(() => {
      progress += 10
      setUploadedFiles((prev) => prev.map((file) => (file.id === fileId ? { ...file, progress } : file)))

      if (progress >= 100) {
        clearInterval(uploadInterval)
        // Start processing
        setUploadedFiles((prev) => prev.map((file) => (file.id === fileId ? { ...file, status: "processing" } : file)))

        // Simulate AI processing
        setTimeout(() => {
          const mockResult = {
            confidence: Math.random() * 30 + 70, // 70-100%
            detected: Math.random() > 0.7, // 30% chance of detection
            riskLevel: (["low", "medium", "high"] as const)[Math.floor(Math.random() * 3)],
          }

          setUploadedFiles((prev) =>
            prev.map((file) =>
              file.id === fileId
                ? {
                    ...file,
                    status: "completed",
                    result: mockResult,
                  }
                : file,
            ),
          )
        }, 3000)
      }
    }, 200)
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".tiff", ".tif"],
      "application/dicom": [".dcm"],
      "application/octet-stream": [".nii", ".nii.gz"],
    },
    maxSize: 100 * 1024 * 1024, // 100MB
  })

  const removeFile = (fileId: string) => {
    setUploadedFiles((prev) => prev.filter((file) => file.id !== fileId))
  }

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Upload Medical Images</CardTitle>
          <CardDescription>
            Supported formats: DICOM (.dcm), NIfTI (.nii, .nii.gz), TIFF, PNG, JPEG (Max 100MB per file)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive
                ? "border-secondary bg-secondary/5"
                : "border-border hover:border-secondary/50 hover:bg-secondary/5"
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            {isDragActive ? (
              <p className="text-lg font-medium text-secondary">Drop the files here...</p>
            ) : (
              <div>
                <p className="text-lg font-medium text-foreground mb-2">
                  Drag & drop medical images here, or click to select
                </p>
                <p className="text-sm text-muted-foreground">
                  Upload CT or MRI scans for AI-powered aneurysm detection
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Processing Queue</CardTitle>
            <CardDescription>Track the progress of your uploaded files</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {uploadedFiles.map((uploadedFile) => (
              <div key={uploadedFile.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <FileImage className="h-5 w-5 text-secondary" />
                    <div>
                      <p className="font-medium text-sm">{uploadedFile.file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {(uploadedFile.file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {uploadedFile.status === "completed" && <CheckCircle className="h-5 w-5 text-green-500" />}
                    {uploadedFile.status === "error" && <AlertCircle className="h-5 w-5 text-red-500" />}
                    <Button variant="ghost" size="sm" onClick={() => removeFile(uploadedFile.id)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {uploadedFile.status === "uploading" && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Uploading...</span>
                      <span>{uploadedFile.progress}%</span>
                    </div>
                    <Progress value={uploadedFile.progress} className="h-2" />
                  </div>
                )}

                {uploadedFile.status === "processing" && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>AI Analysis in progress...</span>
                      <span className="text-secondary">Processing</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                )}

                {uploadedFile.status === "completed" && uploadedFile.result && (
                  <div className="space-y-2 pt-2 border-t">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Result: </span>
                        <span
                          className={`font-medium ${uploadedFile.result.detected ? "text-red-600" : "text-green-600"}`}
                        >
                          {uploadedFile.result.detected ? "Aneurysm Detected" : "No Aneurysm"}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Confidence: </span>
                        <span className="font-medium">{uploadedFile.result.confidence.toFixed(1)}%</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Risk Level: </span>
                        <span
                          className={`font-medium capitalize ${
                            uploadedFile.result.riskLevel === "high"
                              ? "text-red-600"
                              : uploadedFile.result.riskLevel === "medium"
                                ? "text-orange-600"
                                : "text-green-600"
                          }`}
                        >
                          {uploadedFile.result.riskLevel}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
