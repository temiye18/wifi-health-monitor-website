import {
  AiBrain01Icon,
  CpuIcon,
  Clock01Icon,
  Database01Icon,
  Download04Icon,
  Rocket01Icon,
  SourceCodeIcon,
  Tick02Icon,
} from '@hugeicons/core-free-icons';
import type {
  IFaqItem,
  IForecastPhase,
  IGuarantee,
  IProblem,
  ISetupStep,
  ISpecGroup,
} from '@/interfaces';

export const PROBLEMS: readonly IProblem[] = [
  {
    question: 'Why is my WiFi so slow?',
    story:
      'You pay for fast internet, but the connection feels sluggish. Is it the router? The ISP? The neighbours? You have no idea.',
  },
  {
    question: 'Is my ISP throttling me?',
    story:
      'Netflix buffers at peak hours. Downloads crawl at night. You suspect throttling, but you have no proof.',
  },
  {
    question: 'When should I download this?',
    story:
      'That 50 GB game update. Start it now or wait? You are flying blind and hoping for the best.',
  },
];

export const FORECAST_PHASES: readonly IForecastPhase[] = [
  {
    name: 'Statistical analysis',
    when: 'From the first minute',
    points: [
      'Works at once, with little data',
      'Linear regression for signal trends',
      'Pattern detection for speed changes',
    ],
    accuracyLow: 30,
    accuracyHigh: 75,
    note: 'You get value on day one while the ML model trains.',
  },
  {
    name: 'Machine learning',
    when: 'After 500 readings, about a week',
    points: [
      'Automatic upgrade to ML.NET forecasting',
      'Singular Spectrum Analysis (SSA)',
      '12 steps ahead, which is 6 minutes',
    ],
    accuracyLow: 60,
    accuracyHigh: 85,
    note: 'It learns the patterns of your own network.',
  },
];

export const FORECAST_EXAMPLES: readonly string[] = [
  'Signal degradation predicted. Currently 72%, will reach 48% in 6 minutes.',
  'Speed typically drops 35% around 8 PM based on historical patterns.',
  'Network congestion expected during this hour.',
];

export const GUARANTEES: readonly IGuarantee[] = [
  {
    title: '100% local processing',
    detail: 'All data stays on your computer. Zero cloud uploads.',
  },
  {
    title: 'No account',
    detail: 'No sign-up, no email, no personal information.',
  },
  {
    title: 'No telemetry',
    detail: 'The app does not track you, phone home or send analytics.',
  },
  {
    title: 'Works offline',
    detail: 'Monitoring needs no internet. Only speed tests do.',
  },
  {
    title: 'Data you can open',
    detail: 'One SQLite database in your AppData folder. You own it.',
  },
  {
    title: 'Open source',
    detail: 'The code is on GitHub. See exactly what the app does.',
  },
];

export const SETUP_STEPS: readonly ISetupStep[] = [
  {
    icon: Download04Icon,
    title: 'Download',
    detail: 'Get the .zip or the single .exe from the release page. No installer, no account.',
  },
  {
    icon: Rocket01Icon,
    title: 'Launch',
    detail: 'Double-click WiFiHealthMonitor.exe. It starts monitoring at once.',
  },
  {
    icon: Clock01Icon,
    title: 'Watch',
    detail: 'Live data shows instantly. History and forecasts improve as data builds up.',
  },
  {
    icon: Tick02Icon,
    title: 'Fix',
    detail: 'Follow the recommendations to make your WiFi better for good.',
  },
];

export const SETUP_NOTES: readonly string[] = [
  'If you took the .zip, extract it to any folder first.',
  'If Windows SmartScreen appears, click “More info”, then “Run anyway”.',
  'The app keeps its database in %APPDATA%\\WiFiHealthMonitor\\.',
];

export const SPEC_GROUPS: readonly ISpecGroup[] = [
  {
    icon: SourceCodeIcon,
    title: 'Architecture',
    lines: [
      '.NET 8.0 with WPF, native on Windows',
      'Service-oriented, clean separation',
      'Event-driven UI updates',
      'Full error handling and logging',
    ],
  },
  {
    icon: AiBrain01Icon,
    title: 'Forecast engine',
    lines: [
      'ML.NET 5.0 time-series forecasting',
      'SSA for pattern detection',
      'Hybrid design for value on day one',
      'Retrains itself every 24 hours',
    ],
  },
  {
    icon: Database01Icon,
    title: 'Data',
    lines: [
      'SQLite, light and reliable',
      'Indexed queries for fast history',
      'One reading every 30 seconds',
      'About 1–2 MB of data per week',
    ],
  },
  {
    icon: CpuIcon,
    title: 'System',
    lines: [
      'Windows APIs: netsh, wmic',
      'Ookla Speedtest CLI',
      'Under 2% CPU, about 100 MB RAM',
      'Self-contained single-file build',
    ],
  },
];

export const FAQ_ITEMS: readonly IFaqItem[] = [
  {
    question: 'Does this slow down my internet?',
    answer:
      'No. Monitoring is passive: it only reads metrics Windows already has. Speed tests run only when you start one, or once an hour if you leave auto-tests on.',
  },
  {
    question: 'Do I need to install .NET?',
    answer:
      'No. The app is self-contained, with the .NET runtime bundled in. Download it and run it.',
  },
  {
    question: 'Is my data private?',
    answer:
      'Yes, fully. All data stays on your PC in a SQLite database. No cloud uploads, no telemetry, no tracking.',
  },
  {
    question: 'How accurate are the predictions?',
    answer:
      'Statistical mode: 30–75%. ML.NET mode: 60–85%. Accuracy depends on how consistent your network is. A more predictable network gives better forecasts.',
  },
  {
    question: 'Will this work on Mac or Linux?',
    answer:
      'Not now. The app uses Windows-only APIs such as netsh and wmic. Mac and Linux versions may come later if people ask for them.',
  },
  {
    question: 'Can I use this on Ethernet?',
    answer:
      'Not yet. The app monitors WiFi connections. Ethernet support is on the roadmap.',
  },
  {
    question: 'How much data does it collect?',
    answer:
      'Very little. One reading every 30 seconds is about 2,880 records a day. The database grows about 1–2 MB a week, and you can delete it at any time to start fresh.',
  },
  {
    question: 'What if I find a bug?',
    answer:
      'Open an issue on GitHub. The project is actively maintained, and bug reports get a quick reply.',
  },
  {
    question: 'Can I contribute?',
    answer: 'Yes. The code is open source on GitHub, and pull requests are welcome.',
  },
  {
    question: 'Why was this built?',
    answer:
      'Frustration. The author never knew why their WiFi was slow, so they built a tool to find out, then saw that other people might want it too.',
  },
];
