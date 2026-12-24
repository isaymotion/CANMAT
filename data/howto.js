/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>. */
window.HOWTO = {
  prefix: 'canmat:v1:',
  restore: ['last'],   // the tour opens section 1: put the reader's own place back afterwards
  quick: ['around', 'read', 'practice', 'lookup', 'display', 'backup'],
  topics: [
    {
      id: 'read', title: 'Read a guideline', summary: 'Short sections, high yield and quizzes',
      body: [
        'Tap **Read** and pick a section. The four guidelines are Bipolar 2018, MDD 2023, Perinatal 2024 and OCD 2025. Page numbers show where each part is in the original article.',
        'Each section has a row of buttons at the top:',
        { list: ['**Read**: the section, starting with a short summary.', '**High yield**: the must-know facts.', '**Flashcards** and **Quiz**: test yourself on that section only.'] },
        '**Jump to a section** takes you straight to one part. Tap the ribbon beside a heading to keep it under **Bookmarks**.'
      ],
      tour: [
        { quick: true, home: true, target: ['.tabbar a[href="#/read"]', { sel: '#sidenav a[href="#/read"]', text: 'Bipolar, MDD, perinatal and OCD are all here, in short sections. Click to see the list.' }], title: 'Read the guidelines', text: 'Bipolar, MDD, perinatal and OCD are all here, in short sections.' },
        { quick: true, at: '#/read/bd/1', target: 'main a[href="#/hy/bd/1"]', title: 'Then test yourself', text: 'Every section has its own high yield page, flashcards and quiz in this row.' },
        { at: '#/read/bd/1', target: ['.jump summary', '.jumpnav'], title: 'Jump to a section', text: 'Go straight to the part you need instead of scrolling.' },
        { at: '#/read/bd/1', target: 'main button.bm', title: 'Bookmark a part', text: 'Tap the ribbon beside a heading to find it again under Bookmarks.' }
      ]
    },
    {
      id: 'practice', title: 'Practice choosing treatment', summary: 'Cases, drills and flashcards',
      body: [
        { list: ['**Climb the ladder**: 46 short cases. Choose each step of treatment.', '**Rank the line**: tap treatments in the order CANMAT says to try them. Bipolar I only.', '**Trap deck**: true or false statements that are easy to get wrong.', '**Line and level drill**: practice the line of treatment and the level of evidence.'] },
        'For **Flashcards**, answer in your head, tap **Show answer**, then rate yourself **Again**, **Hard**, **Good** or **Easy**. Cards you find hard come back sooner.',
        'The cases are invented for practice.'
      ],
      tour: [
        { quick: true, at: '#/ladder', target: 'main a[href="#/ladder/l1"]', title: 'Climb the ladder', text: 'Pick a case and choose the treatment step by step, the way the guideline does.' },
        { at: '#/rank', target: 'main a[href="#/rank/mono"]', title: 'Rank the line', text: 'Tap treatments in the order CANMAT says to try them.' },
        { quick: true, at: '#/cards', target: ['.fc', '#deck'], title: 'Today’s flashcards', text: 'Answer in your head, tap Show answer, then rate yourself. Cards you find hard come back sooner.' },
        { at: '#/cards', target: ['#flip', '#deck'], title: 'Check your answer', text: 'The answer opens under the question.', act: 'Tap Show answer.', try: true },
        { at: '#/cards', target: ['.rate', '#deck'], title: 'Rate how well you knew it', text: 'Again brings the card back soon. Good and Easy save it for later.' }
      ]
    },
    {
      id: 'lookup', title: 'Look something up on duty', summary: 'Next step, one-page summaries, drugs',
      body: [
        'Tap **Look up** at the bottom, or find these in the menu under **Look it up**:',
        { list: ['**Next-step finder**: pick the phase and what has been tried, and see the step the guideline points to.', '**One-page summaries**: the treatments in order, with what to watch out for.', '**One drug, every phase**: where one treatment stands in each diagnosis.', '**Diagnostic helper** and **Look-alikes**: sort out a depression or a possible high.'] },
        { note: 'This is a study app. Check doses and decisions against the original guideline and with your consultant.' }
      ],
      tour: [
        { quick: true, at: '#/next', target: 'main a[href="#/next/mania/one"]', title: 'Find the next step', text: 'Pick the phase, then what has happened so far. You get the step the guideline points to, with its page.' },
        { at: '#/one', target: 'main a[href="#/one/dep"]', title: 'One page per phase', text: 'Pick a phase to see its treatments in order and what to watch out for.' },
        { at: '#/drug', target: 'main a[href="#/drug/lithium"]', title: 'Check one drug', text: 'See where a treatment stands in every diagnosis, all in one place.' }
      ]
    },
    {
      id: 'plan', title: 'Prepare for an exam', summary: 'Study plan, timed exam, weak topics',
      body: [
        { steps: ['Open **Study plan**, choose what to cover and set the date to finish by. The app divides the sections over the weeks.', 'Take a **Timed exam** from the sections you pick. Answers are shown at the end.', 'Check **Weak topics** to see what you miss most often.'] },
        'A topic appears under Weak topics once you have answered it three times and missed at least one.'
      ],
      tour: [
        { at: '#/plan', target: 'main input[type="date"]', title: 'Set a finish date', text: 'Choose what to cover above, then the date. The app divides the sections over the weeks.' },
        { at: '#/exam', target: 'main h1', title: 'Take a timed exam', text: 'Tick the sections you want. Answers are shown at the end.' },
        { at: '#/weak', target: 'main h1', title: 'See what to go over', text: 'Topics you keep missing are listed here, weakest first.' }
      ]
    },
    {
      id: 'teach', title: 'Teach a group', summary: 'Questions on a shared screen, and handouts',
      body: ['**Teaching mode** shows one question at a time on a shared screen. Count the votes, reveal the answer, and see at the end what to go over again. It does not change your own cards or scores.', '**PDF handouts** gives you the tables as an answer key or a blank worksheet.'],
      tour: [
        { at: '#/teach', target: '#ts', title: 'Teaching mode', text: 'Choose what to show and which guideline it comes from, then start.' },
        { at: '#/handouts', target: 'main h1', title: 'PDF handouts', text: 'Get each table as an answer key or as a blank worksheet.' }
      ]
    }
  ]
};
