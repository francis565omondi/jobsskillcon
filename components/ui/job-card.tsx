import { Card, CardHeader, CardContent, CardTitle } from './card';
import { Badge } from './badge';
import { Button } from './button';
import { Bookmark, Bookmark as BookmarkFilled, Share2, Clock, MapPin } from 'lucide-react';
import Link from 'next/link';

export interface JobCardProps {
  job: any;
  isSaved: boolean;
  onSave: (jobId: string) => void;
  onShare: (jobId: string) => void;
  onApply: (jobId: string) => void;
}

export function JobCard({ job, isSaved, onSave, onShare, onApply }: JobCardProps) {
  return (
    <Card className="simple-card hover-lift rounded-2xl border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-orange-600 font-bold text-sm">
                {job.company?.charAt(0) || 'C'}
              </span>
            </div>
            <div>
              <CardTitle className="text-lg font-bold text-gray-900 line-clamp-2 mb-1">{job.title}</CardTitle>
              <p className="text-sm text-gray-600 font-medium">{job.company}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge className="bg-blue-100 text-blue-700 border-0 text-xs font-semibold">
              <Clock className="w-3 h-3 mr-1" />
              {job.created_at ? new Date(job.created_at).toLocaleDateString() : 'Recently'}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center text-gray-600 text-sm mb-2">
          <MapPin className="w-4 h-4 mr-1 text-orange-600" />
          {job.location}
        </div>
        <div className="flex flex-row gap-2 mt-2">
          <Button
            variant={isSaved ? 'default' : 'outline'}
            size="icon"
            aria-label={isSaved ? 'Unsave job' : 'Save job'}
            onClick={() => onSave(job.id)}
            className="rounded-full"
          >
            {isSaved ? (
              <BookmarkFilled className="w-5 h-5 text-orange-600 fill-orange-600" />
            ) : (
              <Bookmark className="w-5 h-5 text-orange-600" />
            )}
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Share job"
            onClick={() => onShare(job.id)}
            className="rounded-full"
          >
            <Share2 className="w-5 h-5 text-orange-600" />
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href={`/jobs/${job.id}`}>View Details</Link>
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onApply(job.id)}
            className="bg-orange-600 text-white font-bold rounded-xl px-4 py-2 ml-2 hover:bg-orange-700 transition-colors shadow-sm"
          >
            Apply Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
} 