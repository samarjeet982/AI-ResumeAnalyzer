import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import ResumeCard from "~/components/ResumeCard";
import {usePuterStore} from "~/lib/puter";
import {Link, useNavigate} from "react-router";
import {useEffect, useState} from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart feedback for your dream job!" },
  ];
}

export default function Home() {
  const { auth, kv } = usePuterStore();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loadingResumes, setLoadingResumes] = useState(false);

  useEffect(() => {
    if(!auth.isAuthenticated) navigate('/auth?next=/');
  }, [auth.isAuthenticated])

  useEffect(() => {
    const loadResumes = async () => {
      setLoadingResumes(true);

      const resumes = (await kv.list('resume:*', true)) as KVItem[];

      const parsedResumes = resumes?.map((resume) => (
          JSON.parse(resume.value) as Resume
      ))

      setResumes(parsedResumes || []);
      setLoadingResumes(false);
    }

    loadResumes()
  }, []);

  return <main className="landing-main bg-[url('/images/bg-main.svg')] bg-cover bg-center">
    <Navbar />

    <section className="landing-hero">
      <div className="hero-card">
        <div className="hero-glow" />
        <div className="hero-copy animate-hero-fade">
          <span className="hero-badge">AI Resume Companion</span>
          <h1>Track Your Applications & Resume Ratings</h1>
          <p className="hero-subtitle">
            A smarter dashboard for every job seeker — instantly review resumes, monitor submissions, and improve your job hunt with AI-driven guidance.
          </p>
          <div className="hero-actions">
            <Link to="/upload" className="primary-button hero-button">
              Upload Resume
            </Link>
            <Link to="/resume" className="secondary-button">
              Explore Dashboard
            </Link>
          </div>
        </div>

        <div className="hero-stats animate-hero-float">
          <div className="stat-card">
            <p>Instant feedback</p>
            <strong>Resume scoring in seconds</strong>
          </div>
          <div className="stat-card">
            <p>Application tracking</p>
            <strong>Stay in control of every submission</strong>
          </div>
          <div className="stat-card">
            <p>Smart insights</p>
            <strong>Recommendations tuned for your goals</strong>
          </div>
        </div>
      </div>

      <div className="feature-pill-row animate-pill-in">
        <div className="feature-pill">AI-powered scoring</div>
        <div className="feature-pill">Interview-ready tips</div>
        <div className="feature-pill">Progress tracking</div>
      </div>
    </section>

    <section className="main-section">
      <div className="page-heading py-16 animate-hero-fade delay-200">
        {!loadingResumes && resumes?.length === 0 ? (
          <h2>No resumes found. Upload your first resume to get feedback.</h2>
        ) : (
          <h2>Review your submissions and check AI-powered feedback.</h2>
        )}
      </div>

      {loadingResumes && (
        <div className="flex flex-col items-center justify-center">
          <img src="/images/resume-scan-2.gif" className="w-[200px]" alt="Loading resume analytics" />
        </div>
      )}

      {!loadingResumes && resumes.length > 0 && (
        <div className="resumes-section">
          {resumes.map((resume) => (
            <ResumeCard key={resume.id} resume={resume} />
          ))}
        </div>
      )}

      {!loadingResumes && resumes?.length === 0 && (
        <div className="flex flex-col items-center justify-center mt-10 gap-4">
          <Link to="/upload" className="primary-button w-fit text-xl font-semibold hero-button">
            Upload Resume
          </Link>
        </div>
      )}
    </section>
  </main>
}
