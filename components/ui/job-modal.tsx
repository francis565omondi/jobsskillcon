import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, Clock, Building, DollarSign, Calendar, UserPlus, Bookmark, Share2, X } from "lucide-react"
import { Job } from "@/lib/jobsService"
import Link from "next/link"

interface JobModalProps {
  job: Job | null
  isOpen: boolean
  onClose: () => void
  onApply: (jobId: string) => void
}

export function JobModal({ job, isOpen, onClose, onApply }: JobModalProps) {
  if (!job) return null

  const getSalaryDisplay = (job: Job) => {
    if (job.salary_min && job.salary_max) {
      return `KSh ${job.salary_min.toLocaleString()} - ${job.salary_max.toLocaleString()}`
    } else if (job.salary_min) {
      return `KSh ${job.salary_min.toLocaleString()}+`
    }
    return "Salary not specified"
  }

  const getJobTypeBadge = (type: string) => {
    switch (type) {
      case "full-time":
        return <Badge className="bg-blue-100 text-blue-700 border-0 font-semibold">Full-time</Badge>
      case "part-time":
        return <Badge className="bg-purple-100 text-purple-700 border-0 font-semibold">Part-time</Badge>
      case "contract":
        return <Badge className="bg-orange-100 text-orange-700 border-0 font-semibold">Contract</Badge>
      case "internship":
        return <Badge className="bg-green-100 text-green-700 border-0 font-semibold">Internship</Badge>
      default:
        return <Badge variant="outline">{type}</Badge>
    }
  }

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 24) {
      return `${diffInHours} hours ago`
    } else if (diffInHours < 48) {
      return "1 day ago"
    } else {
      const diffInDays = Math.floor(diffInHours / 24)
      return `${diffInDays} days ago`
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="relative">
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-8 w-8 p-0"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-orange-600 font-bold text-lg">
                  {job.company?.charAt(0) || 'C'}
                </span>
              </div>
              <div>
                <DialogTitle className="text-2xl font-bold text-gray-900 mb-2">{job.title}</DialogTitle>
                <p className="text-lg text-gray-600 font-medium">{job.company}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="rounded-xl">
                <Bookmark className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" className="rounded-xl">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Job Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-gray-500" />
              <span className="text-gray-700">{job.location}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-gray-500" />
              <span className="text-gray-700">{getJobTypeBadge(job.type)}</span>
            </div>
            <div className="flex items-center space-x-3">
              <DollarSign className="w-5 h-5 text-gray-500" />
              <span className="text-gray-700 font-semibold">{getSalaryDisplay(job)}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-gray-500" />
              <span className="text-gray-700">Posted {getTimeAgo(job.created_at)}</span>
            </div>
          </div>

          <Separator />

          {/* Job Description */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Job Description</h3>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {job.description || "No description provided."}
              </p>
            </div>
          </div>

          {/* Requirements */}
          {job.requirements && job.requirements.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {job.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Benefits */}
          {job.benefits && job.benefits.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Benefits</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {job.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Additional Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {job.experience_level && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Experience Level</h4>
                <p className="text-gray-700 capitalize">{job.experience_level}</p>
              </div>
            )}
            {job.category && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Category</h4>
                <p className="text-gray-700 capitalize">{job.category}</p>
              </div>
            )}
            {job.remote !== undefined && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Remote Work</h4>
                <p className="text-gray-700">{job.remote ? "Yes" : "No"}</p>
              </div>
            )}
            {job.contact_email && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Contact Email</h4>
                <p className="text-gray-700">{job.contact_email}</p>
              </div>
            )}
          </div>

          {/* Company Information */}
          {job.company_description && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">About {job.company}</h3>
              <p className="text-gray-700 leading-relaxed">{job.company_description}</p>
            </div>
          )}

          <Separator />

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-4 text-lg font-semibold rounded-xl"
              onClick={() => onApply(job.id)}
            >
              <UserPlus className="mr-2 h-5 w-5" />
              Apply Now
            </Button>
            <Button 
              variant="outline" 
              className="py-4 text-lg font-semibold rounded-xl"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
} 