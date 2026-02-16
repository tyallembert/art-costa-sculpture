"use client";

import { useState } from "react";
import { Mail, MailOpen, Phone, Calendar, ChevronDown, ChevronUp } from "lucide-react";
import { markAsRead } from "./actions";
import type { ContactSubmission } from "./page";

interface SubmissionsListProps {
  submissions: ContactSubmission[];
}

export default function SubmissionsList({ submissions: initialSubmissions }: SubmissionsListProps) {
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const handleToggle = async (submission: ContactSubmission) => {
    setExpandedId(expandedId === submission.id ? null : submission.id);

    if (!submission.read) {
      await markAsRead(submission.id);
      setSubmissions((prev) =>
        prev.map((s) => (s.id === submission.id ? { ...s, read: true } : s))
      );
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (submissions.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No submissions yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {submissions.map((submission) => (
        <div
          key={submission.id}
          className={`border rounded-lg transition-all ${
            submission.read ? "bg-background" : "bg-primary/5 border-primary/20"
          }`}
        >
          <button
            onClick={() => handleToggle(submission)}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-4">
              <div className="text-muted-foreground">
                {submission.read ? (
                  <MailOpen className="w-5 h-5" />
                ) : (
                  <Mail className="w-5 h-5 text-primary" />
                )}
              </div>
              <div>
                <div className="font-medium">
                  {submission.first_name} {submission.last_name}
                  {!submission.read && (
                    <span className="ml-2 text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                      New
                    </span>
                  )}
                </div>
                <div className="text-sm text-muted-foreground">
                  {submission.subject}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-xs text-muted-foreground hidden sm:block">
                {formatDate(submission.created_at)}
              </div>
              {expandedId === submission.id ? (
                <ChevronUp className="w-5 h-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              )}
            </div>
          </button>

          {expandedId === submission.id && (
            <div className="px-4 pb-4 pt-0 border-t">
              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <a
                    href={`mailto:${submission.email}`}
                    className="text-primary hover:underline"
                  >
                    {submission.email}
                  </a>
                </div>
                {submission.phone && (
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <a
                      href={`tel:${submission.phone}`}
                      className="text-primary hover:underline"
                    >
                      {submission.phone}
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm sm:hidden">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  {formatDate(submission.created_at)}
                </div>
              </div>
              <div className="mt-4">
                <h4 className="text-sm font-medium mb-2">Project Description</h4>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {submission.project_description}
                </p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
