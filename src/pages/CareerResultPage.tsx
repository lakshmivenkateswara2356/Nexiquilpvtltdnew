import { Award, CheckCircle2, RotateCcw, TrendingUp } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Section } from '../components/ui/Container';
import { useNavigation } from '../context/NavigationContext';

interface ExamResultData {
  score: number;
  totalQuestions: number;
  percentage: number;
  warnings: number;
  submittedAt: string;
  timeLeft: number;
  candidate: {
    fullName?: string;
    email?: string;
    role?: string;
  };
}

export function CareerResultPage() {
  const { navigate } = useNavigation();

  const stored = localStorage.getItem('nexiquill_latest_exam_result');
  const result: ExamResultData | null = stored ? JSON.parse(stored) : null;

  const percentage = result ? result.percentage : 0;
  const passed = percentage >= 60;

  return (
    <Section className="pt-32 pb-20">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_0_40px_rgba(15,23,42,0.5)]">
        <Badge>{passed ? 'Assessment Passed' : 'Assessment Reviewed'}</Badge>

        <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-display text-4xl font-semibold text-white">
              {result?.candidate?.fullName || 'Candidate'}
            </h1>
            <p className="mt-2 text-slate-400">
              {result?.candidate?.role || 'Career application'}
            </p>
          </div>

          <div className="rounded-3xl border border-aqua-400/30 bg-aqua-400/10 px-6 py-4 text-right">
            <p className="text-xs uppercase tracking-[0.2em] text-aqua-100">Score</p>
            <div className="mt-1 text-3xl font-bold text-white">
              {result ? `${result.score}/${result.totalQuestions}` : '0/0'}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Percentage</p>
            <p className="mt-3 flex items-center gap-2 text-3xl font-bold text-white">
              <TrendingUp className="h-5 w-5 text-aqua-400" />
              {percentage}%
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Warnings</p>
            <p className="mt-3 flex items-center gap-2 text-3xl font-bold text-white">
              <Award className="h-5 w-5 text-amber-400" />
              {result?.warnings ?? 0}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Status</p>
            <p className="mt-3 flex items-center gap-2 text-xl font-bold text-white">
              <CheckCircle2 className={`h-5 w-5 ${passed ? 'text-emerald-400' : 'text-amber-400'}`} />
              {passed ? 'Qualified' : 'Needs review'}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/60 p-6 text-sm text-slate-300">
          <p className="font-medium text-white">Result summary</p>
          <div className="mt-4 space-y-2">
            <p>Email: {result?.candidate?.email || 'Not provided'}</p>
            <p>Submitted at: {result ? new Date(result.submittedAt).toLocaleString() : 'Not available'}</p>
            <p>Time remaining when submission happened: {result ? `${Math.floor(result.timeLeft / 60).toString().padStart(2, '0')}:${(result.timeLeft % 60).toString().padStart(2, '0')}` : '00:00'}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => navigate('careers')}
            className="btn-glow inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
          >
            <RotateCcw className="h-4 w-4" />
            Back to careers
          </button>
        </div>
      </div>
    </Section>
  );
}
