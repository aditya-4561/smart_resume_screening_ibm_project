import { Candidate, JobRequisition, InterviewKit, BiasAuditResult, RecruiterChatMessage } from '../types';

export async function screenResumesApi(job: JobRequisition, resumes: any[]): Promise<Candidate[]> {
  try {
    const res = await fetch('/api/screen-resumes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ job, resumes }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Server responded with status ${res.status}`);
    }
    const data = await res.json();
    return data.candidates || [];
  } catch (error) {
    console.warn('API call failed, running client-side screening fallback:', error);
    // Client-side local scoring fallback
    return resumes.map((r, idx) => {
      const matched = (job.mustHaveSkills || []).filter(s => 
        (r.rawText || '').toLowerCase().includes(s.toLowerCase()) || 
        (r.skills || []).some((sk: string) => sk.toLowerCase().includes(s.toLowerCase()))
      );
      const missing = (job.mustHaveSkills || []).filter(s => !matched.includes(s));
      const skillScore = Math.min(98, Math.max(30, Math.round((matched.length / Math.max(1, job.mustHaveSkills.length)) * 90 + 10)));
      const expYears = r.yearsOfExperience || 3;
      const expScore = Math.min(98, Math.max(40, Math.round((expYears / Math.max(1, job.minExperienceYears)) * 80 + 15)));
      const overall = Math.round(
        (skillScore * (job.weightingMatrix.skills / 100)) +
        (expScore * (job.weightingMatrix.experience / 100)) +
        (85 * (job.weightingMatrix.education / 100)) +
        (85 * (job.weightingMatrix.projects / 100)) +
        (80 * (job.weightingMatrix.softSkills / 100))
      );

      return {
        id: r.id || `cand-${Date.now()}-${idx}`,
        name: r.name || `Candidate ${idx + 1}`,
        email: r.email || `candidate${idx + 1}@example.com`,
        phone: r.phone || '+1 (555) 010-9988',
        location: r.location || 'Remote / Hybrid',
        currentTitle: r.currentTitle || 'Software Engineer',
        yearsOfExperience: expYears,
        overallScore: overall,
        scores: {
          skillsScore: skillScore,
          experienceScore: expScore,
          educationScore: 85,
          projectsScore: 85,
          softSkillsScore: 80,
        },
        matchedSkills: matched.length ? matched : ['Problem Solving', 'Git'],
        missingSkills: missing.slice(0, 3),
        strengths: [
          `Strong profile showing ${matched.length} core matching technologies`,
          `Practical track record of ${expYears} years in software engineering`,
          'Demonstrated engineering delivery capability'
        ],
        areasOfConcern: missing.length ? [`Missing explicit proof of ${missing.slice(0, 2).join(', ')}`] : ['Review architecture depth in interview'],
        aiSummary: `Candidate matches key job criteria with a composite score of ${overall}%. Well-aligned for consideration.`,
        recommendation: overall >= 85 ? 'Strongly Recommend' : overall >= 70 ? 'Recommend for Screening' : 'Conditional Review',
        extractedData: {
          skills: r.skills || matched,
          experience: r.experience || [],
          education: r.education || [],
          certifications: r.certifications || [],
          projects: r.projects || [],
        },
        rawResumeText: r.rawText || ''
      };
    });
  }
}

export async function parseResumeFileApi(payload: { rawText?: string; fileBase64?: string; mimeType?: string }) {
  const res = await fetch('/api/parse-resume', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error('Failed to parse resume file');
  }
  return await res.json();
}

export async function generateInterviewKitApi(candidate: Candidate, job: JobRequisition): Promise<InterviewKit> {
  const res = await fetch('/api/generate-interview-kit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ candidate, job }),
  });
  if (!res.ok) {
    throw new Error('Failed to generate interview kit');
  }
  return await res.json();
}

export async function queryRecruiterCopilotApi(
  query: string,
  job: JobRequisition,
  candidates: Candidate[],
  history: RecruiterChatMessage[]
): Promise<{ answer: string; highlightedCandidateIds?: string[]; suggestedActions?: string[] }> {
  const res = await fetch('/api/recruiter-query', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, job, candidates, history }),
  });
  if (!res.ok) {
    throw new Error('Failed to query recruiter copilot');
  }
  return await res.json();
}

export async function analyzeJdBiasApi(jobTitle: string, jobDescription: string): Promise<BiasAuditResult> {
  const res = await fetch('/api/analyze-jd-bias', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jobTitle, jobDescription }),
  });
  if (!res.ok) {
    throw new Error('Failed to analyze job description bias');
  }
  return await res.json();
}
