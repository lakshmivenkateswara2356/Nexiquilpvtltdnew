import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Camera, CheckCircle2, Clock3, Flag, Mic, ShieldCheck, Send, VideoOff } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Section } from '../components/ui/Container';
import { useNavigation } from '../context/NavigationContext';

type ExamQuestion = {
  id: number;
  question: string;
  options: string[];
  answer: string;
};

const EXAM_TIME_SECONDS = 60 * 60;
const MAX_WARNINGS = 3;

const EXAM_QUESTIONS: ExamQuestion[] = [
  { id: 1, question: 'If all roses are flowers and some flowers fade quickly, which of the following is definitely true?', options: ['All roses fade quickly', 'Some roses fade quickly', 'All flowers are roses', 'Some flowers are roses'], answer: 'Some flowers are roses' },
  { id: 2, question: 'Find the odd one out: 2, 5, 10, 17, 26, 37', options: ['10', '17', '26', '37'], answer: '10' },
  { id: 3, question: 'A train travels 120 km in 2 hours. What is its average speed?', options: ['40 km/h', '50 km/h', '60 km/h', '70 km/h'], answer: '60 km/h' },
  { id: 4, question: 'If TODAY is coded as UPEZ, how is TOMORROW coded?', options: ['UPNPSXQ', 'UPPNSXQ', 'UPNQTXQ', 'UPNPSXQ'], answer: 'UPNPSXQ' },
  { id: 5, question: 'Which number completes the series: 3, 6, 11, 18, 27, ?', options: ['34', '36', '38', '40'], answer: '38' },
  { id: 6, question: 'Choose the correct analogy: Book : Author :: Painting : ?', options: ['Artist', 'Frame', 'Gallery', 'Museum'], answer: 'Artist' },
  { id: 7, question: 'If a statement says, “No students are lazy,” which conclusion is valid?', options: ['All students are lazy', 'Some students are not lazy', 'All lazy people are students', 'No lazy people are students'], answer: 'Some students are not lazy' },
  { id: 8, question: 'A box contains 5 red, 4 blue, and 3 green balls. What is the probability of drawing a blue ball?', options: ['1/3', '4/12', '4/11', '5/12'], answer: '4/12' },
  { id: 9, question: 'Select the word that is the opposite of “cautious”:', options: ['Alert', 'Careful', 'Reckless', 'Prudent'], answer: 'Reckless' },
  { id: 10, question: 'If 12 workers complete a task in 8 days, how many days will 16 workers take if they work at the same rate?', options: ['4', '5', '6', '7'], answer: '6' },
  { id: 11, question: 'Pointing to a photograph, Riya says, “He is my father’s only son.” How is the person in the photograph related to Riya?', options: ['Brother', 'Father', 'Uncle', 'Husband'], answer: 'Brother' },
  { id: 12, question: 'Arrange the words in a meaningful order: 1. Seed 2. Plant 3. Flower 4. Fruit 5. Tree', options: ['1,2,5,3,4', '1,2,3,5,4', '1,2,4,3,5', '1,3,2,5,4'], answer: '1,2,5,3,4' },
  { id: 13, question: 'Which is the next letter in the sequence: B, E, I, N, ?', options: ['Q', 'R', 'S', 'T'], answer: 'Q' },
  { id: 14, question: 'X is taller than Y but shorter than Z. Y is shorter than W. Which statement must be true?', options: ['Z is shortest', 'W is tallest', 'X is taller than W', 'Z is taller than W'], answer: 'W is tallest' },
  { id: 15, question: 'A father is 3 times as old as his son. In 12 years, he will be twice as old. What is the son’s current age?', options: ['10', '12', '14', '16'], answer: '12' },
  { id: 16, question: 'If “BREAD” is written as “CBSFE,” how is “CLOTH” written?', options: ['DMPUI', 'DMQVI', 'DMPUJ', 'DMPUI'], answer: 'DMPUI' },
  { id: 17, question: 'Choose the correct spelling:', options: ['Accomodate', 'Acommodate', 'Accommodate', 'Acommadate'], answer: 'Accommodate' },
  { id: 18, question: 'In a row of students, A is 12th from the left and 15th from the right. How many students are there?', options: ['25', '26', '27', '28'], answer: '26' },
  { id: 19, question: 'Which word does not belong with the others?', options: ['Triangle', 'Square', 'Circle', 'Pencil'], answer: 'Pencil' },
  { id: 20, question: 'A is B’s brother. C is D’s mother. B is C’s son. How is A related to D?', options: ['Grandson', 'Son', 'Nephew', 'Brother'], answer: 'Grandson' },
  { id: 21, question: 'If 5 books cost ₹450, what is the cost of 8 books?', options: ['₹620', '₹680', '₹720', '₹760'], answer: '₹720' },
  { id: 22, question: 'Choose the sentence with correct grammar:', options: ['Neither of the boys are late', 'Neither of the boys is late', 'Neither boys are late', 'None of the boys are late'], answer: 'Neither of the boys is late' },
  { id: 23, question: 'Which of the following is a prime number?', options: ['51', '57', '61', '69'], answer: '61' },
  { id: 24, question: 'A shop gives a 10% discount on a product marked ₹500. What is the sale price?', options: ['₹450', '₹475', '₹490', '₹495'], answer: '₹450' },
  { id: 25, question: 'If all cats are mammals and some mammals are pets, which conclusion is best?', options: ['All pets are cats', 'Some cats are pets', 'Some pets are mammals', 'All mammals are cats'], answer: 'Some pets are mammals' },
  { id: 26, question: 'What is the angle between the hands of a clock at 3:00?', options: ['30°', '45°', '60°', '90°'], answer: '90°' },
  { id: 27, question: 'Select the pair with the same relationship: Doctor : Hospital :: Teacher : ?', options: ['School', 'Patient', 'Clinic', 'Medicine'], answer: 'School' },
  { id: 28, question: 'A code uses each letter shifted by +1 in alphabet. If “PLAN” becomes “QBOO”, then what is “TEST”?', options: ['UFTU', 'TFTU', 'UFTV', 'UETU'], answer: 'UFTU' },
  { id: 29, question: 'Which of the following is the largest number?', options: ['0.25', '0.5', '0.625', '0.75'], answer: '0.75' },
  { id: 30, question: 'A statement says: “Some dancers are singers.” Which conclusion is definitely true?', options: ['All dancers are singers', 'All singers are dancers', 'Some singers are dancers', 'No singers are dancers'], answer: 'Some singers are dancers' },
];

export function CareerExamPage() {
  const { navigate } = useNavigation();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(EXAM_TIME_SECONDS);
  const [warnings, setWarnings] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [examStarted, setExamStarted] = useState(false);
  const [permissionState, setPermissionState] = useState<'idle' | 'requesting' | 'granted' | 'denied' | 'unsupported'>('idle');
  const [permissionError, setPermissionError] = useState('');
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);

  const requestMediaPermissions = useCallback(async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setPermissionState('unsupported');
      setPermissionError('Your browser does not support camera and microphone access.');
      return;
    }

    setPermissionState('requesting');
    setPermissionError('');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: true,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.muted = true;
        videoRef.current.play().catch(() => undefined);
      }

      setMediaStream(stream);
      setPermissionState('granted');
      setExamStarted(true);
    } catch (error) {
      console.error(error);
      setPermissionState('denied');
      setPermissionError('Camera and microphone access is required to proceed with the assessment. Please allow access and try again.');
    }
  }, []);

  useEffect(() => {
    return () => {
      if (mediaStream) {
        mediaStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [mediaStream]);

  const formattedTime = useMemo(() => {
    const minutes = Math.floor(timeLeft / 60)
      .toString()
      .padStart(2, '0');
    const seconds = (timeLeft % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  }, [timeLeft]);

  const submitExam = useCallback(() => {
    if (isSubmitted) return;

    setIsSubmitted(true);

    const score = EXAM_QUESTIONS.reduce((total, question) => {
      if (answers[question.id] === question.answer) return total + 1;
      return total;
    }, 0);

    const result = {
      score,
      totalQuestions: EXAM_QUESTIONS.length,
      percentage: Math.round((score / EXAM_QUESTIONS.length) * 100),
      warnings,
      submittedAt: new Date().toISOString(),
      timeLeft,
      candidate: JSON.parse(localStorage.getItem('nexiquill_pending_candidate') || '{}'),
    };

    localStorage.setItem('nexiquill_latest_exam_result', JSON.stringify(result));
    navigate('career-result');
  }, [answers, isSubmitted, navigate, timeLeft, warnings]);

  useEffect(() => {
    if (isSubmitted || !examStarted) return;

    const timer = window.setInterval(() => {
      setTimeLeft((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          submitExam();
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [examStarted, isSubmitted, submitExam]);

  useEffect(() => {
    if (isSubmitted || !examStarted) return;

    const handleBlur = () => {
      setWarnings((current) => {
        const next = current + 1;
        if (next >= MAX_WARNINGS) {
          submitExam();
        }
        return next;
      });
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        handleBlur();
      }
    };

    window.addEventListener('blur', handleBlur);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [examStarted, isSubmitted, submitExam]);

  const updateAnswer = (questionId: number, option: string) => {
    setAnswers((current) => ({ ...current, [questionId]: option }));
  };

  if (!examStarted) {
    return (
      <Section className="pt-32 pb-20">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_0_40px_rgba(15,23,42,0.5)]">
          <Badge>Secure Exam Access</Badge>
          <h1 className="mt-4 font-display text-4xl font-semibold text-white">Professional candidate screening</h1>
          <p className="mt-4 max-w-2xl text-slate-400">
            This assessment requires camera and microphone access. We use it to maintain a secure and professional exam environment. Please allow access before starting.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Exam security check
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-emerald-200">
                  Live verification
                </span>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
                <video ref={videoRef} autoPlay muted playsInline className="h-72 w-full object-cover" />
                {!mediaStream && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80 text-slate-400">
                    <div className="flex flex-col items-center gap-3 text-center">
                      <VideoOff className="h-10 w-10 text-slate-500" />
                      <span>Camera preview will appear here</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-3 text-sm text-slate-200">
                  <Camera className="h-4 w-4 text-aqua-400" />
                  <span>Camera access</span>
                  <span className={`ml-auto rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] ${permissionState === 'granted' ? 'bg-emerald-500/10 text-emerald-200' : 'bg-amber-500/10 text-amber-200'}`}>
                    {permissionState === 'granted' ? 'Ready' : 'Pending'}
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-3 text-sm text-slate-200">
                  <Mic className="h-4 w-4 text-aqua-400" />
                  <span>Microphone access</span>
                  <span className={`ml-auto rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] ${permissionState === 'granted' ? 'bg-emerald-500/10 text-emerald-200' : 'bg-amber-500/10 text-amber-200'}`}>
                    {permissionState === 'granted' ? 'Ready' : 'Pending'}
                  </span>
                </div>

                {permissionError && (
                  <div className="rounded-2xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">
                    {permissionError}
                  </div>
                )}

                <button
                  type="button"
                  onClick={requestMediaPermissions}
                  disabled={permissionState === 'requesting'}
                  className="btn-glow flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {permissionState === 'requesting' ? 'Requesting access...' : permissionState === 'granted' ? 'Start assessment' : 'Allow camera & mic'}
                </button>

                {permissionState === 'granted' && (
                  <div className="flex items-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-sm text-emerald-200">
                    <CheckCircle2 className="h-4 w-4" />
                    Permissions granted successfully.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section className="pt-32 pb-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/70 p-5 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Badge>Screening Assessment</Badge>
            <h1 className="mt-3 font-display text-3xl font-semibold text-white">
              Reasoning & Aptitude Test
            </h1>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-aqua-400/30 bg-aqua-400/10 px-4 py-3 text-sm text-aqua-100">
            <Clock3 className="h-4 w-4" />
            <span className="font-semibold">Time remaining: {formattedTime}</span>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
          <AlertTriangle className="h-4 w-4" />
          <span>Tab switch warnings: {warnings} / {MAX_WARNINGS}</span>
          <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 text-xs uppercase tracking-[0.2em]">
            {warnings >= MAX_WARNINGS ? 'Auto-submit triggered' : 'Keep focus on the exam'}
          </span>
        </div>

        <div className="space-y-6">
          {EXAM_QUESTIONS.map((question, index) => (
            <div key={question.id} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-[0_0_40px_rgba(15,23,42,0.5)]">
              <div className="mb-4 flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-slate-300">
                  Question {index + 1}
                </p>
              </div>

              <h2 className="text-lg font-medium text-white leading-relaxed">
                {question.question}
              </h2>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {question.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => updateAnswer(question.id, option)}
                    className={`rounded-2xl border px-4 py-3 text-left text-sm transition-all duration-200 ${
                      answers[question.id] === option
                        ? 'border-aqua-400 bg-aqua-500/10 text-aqua-100 shadow-lg shadow-aqua-500/10'
                        : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:bg-white/[0.04]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Flag className="h-4 w-4 text-aqua-400" />
            <span>Complete all 30 questions before the timer ends.</span>
          </div>

          <button
            type="button"
            onClick={submitExam}
            className="btn-glow inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
          >
            <Send className="h-4 w-4" />
            Submit exam
          </button>
        </div>
      </div>
    </Section>
  );
}
