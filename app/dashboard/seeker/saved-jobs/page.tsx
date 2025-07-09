"use client";

import { useEffect, useState } from "react";
import { JobCard } from "@/components/ui/job-card";
import { getSavedJobs, unsaveJob, saveJob } from "@/lib/savedJobsService";
import { JobsService } from "@/lib/jobsService";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";

export default function SavedJobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const fetchSaved = async () => {
      const session = localStorage.getItem("skillconnect_session");
      if (!session) {
        toast({ title: "Please log in to view saved jobs", variant: "destructive" });
        router.push("/auth/login?redirect=/dashboard/seeker/saved-jobs");
        return;
      }
      const sessionData = JSON.parse(session);
      if (!sessionData.isLoggedIn) {
        toast({ title: "Please log in to view saved jobs", variant: "destructive" });
        router.push("/auth/login?redirect=/dashboard/seeker/saved-jobs");
        return;
      }
      const ids = await getSavedJobs(sessionData.userId);
      setSavedJobIds(ids);
      // Fetch job details for each saved job
      const jobDetails = await Promise.all(
        ids.map(async (id) => {
          try {
            return await JobsService.getJobById(id);
          } catch {
            return null;
          }
        })
      );
      setJobs(jobDetails.filter(Boolean));
      setLoading(false);
    };
    fetchSaved();
  }, [router, toast]);

  const handleSave = async (jobId: string) => {
    const session = localStorage.getItem("skillconnect_session");
    if (!session) {
      toast({ title: "Please log in to save jobs", variant: "destructive" });
      return;
    }
    const sessionData = JSON.parse(session);
    if (!sessionData.isLoggedIn) {
      toast({ title: "Please log in to save jobs", variant: "destructive" });
      return;
    }
    if (savedJobIds.includes(jobId)) {
      await unsaveJob(jobId, sessionData.userId);
      setSavedJobIds(ids => ids.filter(id => id !== jobId));
      setJobs(jobs => jobs.filter(job => job.id !== jobId));
      toast({ title: "Job removed from favorites" });
    } else {
      await saveJob(jobId, sessionData.userId);
      setSavedJobIds(ids => [...ids, jobId]);
      toast({ title: "Job saved to favorites" });
    }
  };

  const handleShare = async (jobId: string) => {
    const url = `${window.location.origin}/jobs/${jobId}`;
    if (navigator.share) {
      try {
        await navigator.share({ url });
        toast({ title: "Job link shared!" });
      } catch {
        // user cancelled
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        toast({ title: "Job link copied to clipboard!" });
      } catch {
        toast({ title: "Failed to copy link", variant: "destructive" });
      }
    }
  };

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Saved Jobs</h1>
        {loading ? (
          <div>Loading...</div>
        ) : jobs.length === 0 ? (
          <div className="text-gray-600 text-lg">You have no saved jobs yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={savedJobIds.includes(job.id)}
                onSave={handleSave}
                onShare={handleShare}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
} 