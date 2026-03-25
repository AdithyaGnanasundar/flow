export type ActivityLabel =
  | "Reading notes"
  | "Switching tabs"
  | "Watching video"
  | "Idle";

export type StudySegment = {
  id: string;
  label: ActivityLabel;
  detail: string;
  duration: number;
  focusScore: number;
  switchIntensity: number;
  signal: string;
  note: string;
  start: number;
  end: number;
};

type SegmentBlueprint = Omit<StudySegment, "start" | "end">;

const segmentBlueprints: SegmentBlueprint[] = [
  {
    id: "notes-1",
    label: "Reading notes",
    detail: "Building context from handwritten notes and slides",
    duration: 420,
    focusScore: 86,
    switchIntensity: 1.3,
    signal: "Stable and climbing",
    note: "Early session momentum is strong.",
  },
  {
    id: "switch-1",
    label: "Switching tabs",
    detail: "Comparing references and opening too many side resources",
    duration: 90,
    focusScore: 34,
    switchIntensity: 8.4,
    signal: "Fragmented",
    note: "Context switching begins to spike.",
  },
  {
    id: "video-1",
    label: "Watching video",
    detail: "Replaying a concept explanation to fill a knowledge gap",
    duration: 240,
    focusScore: 63,
    switchIntensity: 2.4,
    signal: "Moderately focused",
    note: "Attention stays active, but depth softens.",
  },
  {
    id: "notes-2",
    label: "Reading notes",
    detail: "Linking concepts back to the original study outline",
    duration: 372,
    focusScore: 92,
    switchIntensity: 0.9,
    signal: "Deep focus burst",
    note: "Cleanest concentration window of the session.",
  },
  {
    id: "switch-2",
    label: "Switching tabs",
    detail: "Jumping between answer keys, docs, and chat windows",
    duration: 78,
    focusScore: 28,
    switchIntensity: 8.7,
    signal: "Volatile",
    note: "Short burst of scattered intent.",
  },
  {
    id: "notes-3",
    label: "Reading notes",
    detail: "Settling back into structured revision",
    duration: 240,
    focusScore: 84,
    switchIntensity: 1.4,
    signal: "Recovered",
    note: "Focus returns once the workspace narrows.",
  },
  {
    id: "video-2",
    label: "Watching video",
    detail: "Reviewing examples and pausing to catch details",
    duration: 300,
    focusScore: 58,
    switchIntensity: 2.8,
    signal: "Split attention",
    note: "Passive review starts to dilute depth.",
  },
  {
    id: "idle-1",
    label: "Idle",
    detail: "Brief lapse while deciding what to tackle next",
    duration: 180,
    focusScore: 12,
    switchIntensity: 0.6,
    signal: "Attention break",
    note: "Recovery takes a minute here.",
  },
  {
    id: "notes-4",
    label: "Reading notes",
    detail: "Returning to the main study path",
    duration: 360,
    focusScore: 89,
    switchIntensity: 1.1,
    signal: "Strong recovery",
    note: "Focus rebounds once the task is singular again.",
  },
  {
    id: "switch-3",
    label: "Switching tabs",
    detail: "Opening unrelated references during recall checks",
    duration: 120,
    focusScore: 24,
    switchIntensity: 8.3,
    signal: "High volatility",
    note: "Another switch-heavy patch interrupts flow.",
  },
  {
    id: "notes-5",
    label: "Reading notes",
    detail: "Focused pass through the most important material",
    duration: 420,
    focusScore: 87,
    switchIntensity: 1.2,
    signal: "Locked in",
    note: "The closing third starts well.",
  },
  {
    id: "video-3",
    label: "Watching video",
    detail: "Quick recap video before the finish",
    duration: 120,
    focusScore: 54,
    switchIntensity: 2.6,
    signal: "Surface-level review",
    note: "Video review keeps attention present but shallow.",
  },
  {
    id: "idle-2",
    label: "Idle",
    detail: "Brief pause after cognitive fatigue sets in",
    duration: 180,
    focusScore: 10,
    switchIntensity: 0.5,
    signal: "Dropped off",
    note: "Fatigue shows up late in the session.",
  },
  {
    id: "notes-6",
    label: "Reading notes",
    detail: "Final review of key definitions and cues",
    duration: 240,
    focusScore: 82,
    switchIntensity: 1.5,
    signal: "Intentional",
    note: "A short, focused landing.",
  },
  {
    id: "switch-4",
    label: "Switching tabs",
    detail: "Last-minute toggling before stopping",
    duration: 150,
    focusScore: 26,
    switchIntensity: 8.1,
    signal: "Restless",
    note: "Momentum drops when the finish line gets close.",
  },
  {
    id: "video-4",
    label: "Watching video",
    detail: "One final recap clip to close the hour",
    duration: 90,
    focusScore: 67,
    switchIntensity: 2.1,
    signal: "Soft finish",
    note: "The session ends in review mode.",
  },
];

export const totalSessionSeconds = segmentBlueprints.reduce(
  (sum, segment) => sum + segment.duration,
  0,
);

export const demoCompressionSeconds = 24;

export const studySequence: StudySegment[] = segmentBlueprints.reduce<StudySegment[]>(
  (segments, segment) => {
    const start = segments.at(-1)?.end ?? 0;
    segments.push({
      ...segment,
      start,
      end: start + segment.duration,
    });

    return segments;
  },
  [],
);

export const activityPalette: Record<
  ActivityLabel,
  {
    soft: string;
    strong: string;
    text: string;
    glow: string;
  }
> = {
  "Reading notes": {
    soft: "bg-sky-100",
    strong: "bg-sky-500",
    text: "text-sky-700",
    glow: "from-sky-300/40 via-sky-100/70 to-white",
  },
  "Switching tabs": {
    soft: "bg-blue-100",
    strong: "bg-blue-400",
    text: "text-blue-700",
    glow: "from-blue-300/35 via-blue-100/70 to-white",
  },
  "Watching video": {
    soft: "bg-cyan-100",
    strong: "bg-cyan-400",
    text: "text-cyan-700",
    glow: "from-cyan-300/35 via-cyan-100/70 to-white",
  },
  Idle: {
    soft: "bg-slate-100",
    strong: "bg-slate-300",
    text: "text-slate-600",
    glow: "from-slate-200/40 via-white to-white",
  },
};

export const processingMessages = [
  "Reconstructing attention segments from the simulated study hour...",
  "Clustering switch-heavy moments and mapping recovery windows...",
  "Generating AI-style focus insights and recommendations...",
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function getActivityAtTime(seconds: number) {
  const safeSecond = clamp(seconds, 0, totalSessionSeconds - 1);

  return (
    studySequence.find(
      (segment) => safeSecond >= segment.start && safeSecond < segment.end,
    ) ?? studySequence[studySequence.length - 1]
  );
}

export function formatClock(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.round(totalSeconds % 60);

  if (minutes === 0) {
    return `${seconds}s`;
  }

  if (seconds === 0) {
    return `${minutes}m`;
  }

  return `${minutes}m ${seconds}s`;
}

export type TimelinePoint = {
  minuteMark: number;
  label: string;
  focusScore: number;
  switchIntensity: number;
  state: ActivityLabel;
  zone: string;
};

const timelineStepSeconds = 180;

export const attentionTimeline: TimelinePoint[] = Array.from(
  { length: Math.ceil(totalSessionSeconds / timelineStepSeconds) },
  (_, index) => {
    const elapsed = Math.min(totalSessionSeconds, (index + 1) * timelineStepSeconds);
    const segment = getActivityAtTime(elapsed - 1);
    const drift = Math.sin((index + 1) * 0.82) * 6 + Math.cos((index + 1) * 0.44) * 4;
    const focusScore = Math.round(clamp(segment.focusScore + drift, 8, 98));
    const switchIntensity = Number(
      clamp(
        segment.switchIntensity + (Math.sin((index + 1) * 0.7) + 1) * 0.55,
        0.3,
        9.5,
      ).toFixed(1),
    );

    return {
      minuteMark: Math.round(elapsed / 60),
      label: `${Math.round(elapsed / 60)}m`,
      focusScore,
      switchIntensity,
      state: segment.label,
      zone:
        focusScore >= 78
          ? "Deep focus"
          : focusScore >= 50
            ? "Active but fragmented"
            : "Distracted",
    };
  },
);

export const metrics = [
  {
    id: "focus-streak",
    label: "Longest Focus Streak",
    value: 372,
    display: "duration" as const,
    tone: "Deep work peaked during structured reading blocks.",
  },
  {
    id: "task-switches",
    label: "Task Switches",
    value: 47,
    display: "count" as const,
    tone: "Most switches happened around reference-heavy moments.",
  },
  {
    id: "distraction-time",
    label: "Distraction Time",
    value: 1320,
    display: "minutes" as const,
    tone: "Late-session fatigue contributed to the biggest drop-offs.",
  },
  {
    id: "avg-focus",
    label: "Average Focus Window",
    value: 220,
    display: "duration" as const,
    tone: "You sustain solid attention in short, repeatable bursts.",
  },
];

export const insights = [
  {
    title: "You tend to lose focus after roughly eight minutes of uninterrupted review.",
    detail:
      "The sharpest drop-offs happen right after longer note-reading bursts, which hints at cognitive fatigue rather than low intent.",
  },
  {
    title: "Frequent task switching is compressing your deep-work windows.",
    detail:
      "Switch-heavy moments cluster around reference checking, making it harder to re-enter a high-focus state once you leave it.",
  },
  {
    title: "Your strongest concentration shows up early in the session.",
    detail:
      "The cleanest focus stretch appears in the first third, before media review and late-session fatigue begin to dilute attention.",
  },
];

export const recommendation =
  "Try structuring study sessions into 10-minute focus blocks with short breaks after any video-heavy review.";

