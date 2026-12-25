/* Fix my sales problem: content and engine.
   Scenario text uses only Prashant's verified results and chapters of The Practical MBA Playbook.
   All effect sizes are teaching estimates, not forecasts. */
(function (G) {
'use strict';

var SHARED_ROUND = {
  h: 'One habit to keep',
  s: 'You have twelve weeks of results. Pick the one routine you will keep every week after this.',
  bk: 'Ch. 29 The digital funnel',
  rule: 'Fix the weakest conversion step first, and measure by cohort, not by averages.',
  pr: '',
  o: [
    { t: 'A 30 minute weekly funnel review: one number per stage, one fix for the week.', best: 1, e: { c: 0.05, q: 0.03 },
      n: 'Small, steady fixes compound. The team always knows which step to work on next.', act: 'Hold a 30 minute weekly funnel review: one number per stage, one fix per week.' },
    { t: 'A polished monthly dashboard for the board, covering every stage of the funnel.', e: { c: 0.01 },
      n: 'It looks good, but a month is a long time between a leak and the fix.', act: 'Review the funnel weekly, not only monthly.' },
    { t: 'A deep review whenever the numbers look off, with the whole team in the room.', e: {},
      n: 'By the time it looks off, you have already lost several weeks.', act: 'Review the funnel on a fixed day each week.' }
  ]
};

var SC = {
  leaky: {
    name: 'Leads come in, deals do not close',
    sub: 'Plenty of pipeline, thin revenue',
    q: 0.35, d: 0.55, c: 0.12, att: 0.004, ramp: 8, cap: 4, m: 55, hireLag: 4,
    clues: [
      { h: 'Listen to five call recordings', t: 'In four of the five calls the rep talks for most of the time. The customer is asked two questions, both about budget. Nobody asks what problem they are trying to solve.' },
      { h: 'Look at the funnel', t: 'FUNNEL' },
      { h: 'Look at the team', t: 'The reps work full days and have been in the role for over a year. Several have missed target for three quarters in a row.' }
    ],
    cause: [
      { t: 'The way we qualify leads and run calls is broken.', ok: 1, n: 'Right. Good people with a weak process miss target, and swapping the people does not fix the process.' },
      { t: 'The reps are not strong enough to hit this target.', n: 'Tempting, but the clues say hardworking people are following a weak process. Replacing them costs hiring, training and lost revenue.' },
      { t: 'We simply need more leads coming in at the top.', n: 'More leads into a leaky funnel makes each customer more expensive. Look at the weakest step first.' }
    ],
    rounds: [
      { h: 'A hard call from the top',
        s: 'Revenue has missed target for three quarters. Your head of sales says: replace half the team and start fresh. What do you do?',
        bk: 'Ch. 2 Structured problem solving, Ch. 43 Talent',
        rule: 'Find the root cause before you act, and test it with evidence.',
        pr: 'At upGrad, in my second month, my centre head asked me to replace half of my sales team. I argued the cause was the process, and asked for two quarterly sales cycles so the result could be judged.',
        o: [
          { t: 'Ask for two sales cycles to fix the process first, then judge the team.', best: 1, e: { mor: 6, tm: 6, c: 0.04 },
            n: 'The team gets room to improve, and you get time to find the real cause and prove it.', act: 'Agree a fixed window of two sales cycles before judging the team.' },
          { t: 'Replace the half that missed target longest, and hire experience.', e: { swap: 0.5, mor: -12, tm: -6 },
            n: 'Revenue dips while new people ramp up, and the people who stay watch their colleagues go. The process that missed target is still there.' },
          { t: 'Keep the team, and buy more leads so every rep has enough chances.', e: { L: 0.3, q: -0.22 },
            n: 'More top of funnel, but a leaky funnel stays leaky. Each customer now costs more to win.' }
        ] },
      { h: 'Find where it breaks',
        s: 'You have your window. How do you start?',
        bk: 'Ch. 29 The digital funnel',
        rule: 'Fix the weakest conversion step first. Buying more traffic for a leaky funnel wastes money.',
        pr: 'The funnel analysis found two broken stages: lead qualification and conversion.',
        o: [
          { t: 'Map the funnel stage by stage and find the two weakest steps.', best: 1, e: { q: 0.08, d: 0.05 }, lag: 2,
            n: 'You now know where leads are lost, and the team can aim at two steps, not at everything.', act: 'Map the funnel stage by stage and fix the two weakest steps first.' },
          { t: 'Study the monthly revenue report by rep and region.', e: {},
            n: 'Revenue tells you that you missed, not where. Nothing changes this fortnight.' },
          { t: 'Sit down with each rep and ask what is going wrong.', e: { mor: 3, q: 0.02 },
            n: 'Good for morale and full of useful colour, but opinions are not a diagnosis.' }
        ] },
      { h: 'Fix the call',
        s: 'The funnel says conversion is weak. In the recordings the rep pitches and the customer barely speaks.',
        bk: 'Ch. 27 Customer behaviour, Ch. 30 Services marketing',
        rule: 'Start from what the customer needs. Understand the problem before pushing a solution.',
        pr: 'The calls were monotonous: the team talked about the organisation and the customer hardly spoke. I rebuilt the call, the pitch deck and the discovery questions: listen first, build the pitch around the customer\'s real problem.',
        o: [
          { t: 'Rebuild the call: discovery questions first, pitch built around the customer\'s problem.', best: 1, e: { q: 0.1, c: 0.22, mor: 3 }, lag: 4,
            n: 'Customers feel heard. Qualification and the close both improve, though it takes a few weeks to show.', act: 'Rebuild the call: ask discovery questions first and build the pitch around the customer\'s real problem.' },
          { t: 'Rewrite the pitch deck and the script, so every rep explains the product clearly and well.', e: { c: 0.06 },
            n: 'A small gain. The customer is still not being heard, so the deck can only do so much.' },
          { t: 'Double the daily calls per rep, so each one meets more ready buyers.', e: { d: 0.05, mor: -8, tm: -4 },
            n: 'More conversations of the same quality. Reps tire and the close rate does not move.' }
        ] },
      { h: 'Follow up properly',
        s: 'Leads go cold between touches, and nobody agrees what happens after a demo.',
        bk: 'Ch. 29 The digital funnel, Ch. 32 Process analysis',
        rule: 'Map the process, remove the bottleneck, then add technology. Automating a messy process only speeds up the mess.',
        pr: 'I restructured the pipeline with CRM led follow ups and segmentation.',
        o: [
          { t: 'Run follow ups from the CRM and split leads into segments, each with its own play.', best: 1, e: { d: 0.12, c: 0.1, q: 0.04 },
            n: 'Fewer leads are forgotten, and each segment hears what matters to it.', act: 'Run follow ups from the CRM and give each lead segment its own play.' },
          { t: 'Hire two junior reps whose only job is to chase leads after a demo.', e: { hire: 2, d: 0.04 },
            n: 'More hands, but the same broken follow up. They need weeks to ramp, too.' },
          { t: 'Offer a discount that expires in a week, to give customers a reason to sign.', e: { c: 0.12, V: -0.12 }, lag: 1,
            n: 'Deals close, at a lower price. The habit of discounting is hard to undo.' }
        ] },
      { h: 'Make it stick',
        s: 'The new way works in the pilot group. How do you spread it across the whole team?',
        bk: 'Ch. 43 Talent, Ch. 44 Goals and feedback',
        rule: 'Frequent check ins plus calibrated assessment beat an annual review.',
        pr: 'I trained the team and coached them with dashboards and behavioural data. Conversion per counselling session rose from 14% to 30% within six months, with the same people and no new hires.',
        o: [
          { t: 'Train everyone in batches, then coach weekly with call and funnel data.', best: 1, e: { c: 0.12, d: 0.06, att: -0.1, mor: 5 }, lag: 4,
            n: 'The change becomes how the team works, not a pilot. Reps see their own numbers improve.', act: 'Train in batches, then coach weekly with call and funnel data.' },
          { t: 'Hold a full workshop day for the whole team, led by the best rep from the pilot group.', e: { c: 0.03 },
            n: 'The energy fades within weeks. Old habits return without follow through.' },
          { t: 'Write the new playbook up properly and email it to everyone.', e: {},
            n: 'Most people skim it. Nothing changes without practice and coaching.' }
        ] }
    ]
  },

  churn: {
    name: 'Good people keep leaving',
    sub: 'Attrition drains the team and the revenue',
    q: 0.45, d: 0.6, c: 0.16, att: 0.022, ramp: 10, cap: 4, m: 38, hireLag: 5,
    clues: [
      { h: 'Read the exit notes', t: 'Leavers say they felt pressured, could not see how to grow, and wanted guidance, not a boss who only asks for the number.' },
      { h: 'Look at the numbers', t: 'FUNNEL' },
      { h: 'Check pay', t: 'Pay is in line with the market. Commission is paid on revenue. The two best performers left in the last two months.' }
    ],
    cause: [
      { t: 'Managers push for the number and do not develop their people.', ok: 1, n: 'Right. People leave managers more than companies, and they leave when they cannot grow.' },
      { t: 'Pay is too low, so competitors find it easy to take our people.', n: 'Pay matches the market, and the exit notes do not mention it. Money rarely fixes a management problem.' },
      { t: 'The market is competitive, and good sales people always move on.', n: 'That is true everywhere. The exit notes point to something inside the team that you can change.' }
    ],
    rounds: [
      { h: 'The second resignation',
        s: 'Your best rep has just resigned, the second in two months. The team is tense. What is your first move?',
        bk: 'Ch. 43 Talent: onboarding and retention',
        rule: 'Learn why people leave while they are still here. Run stay interviews with high performers.',
        pr: 'In 2019 I pushed my team hard for the weekly target. For two or three months it worked. Then two top performers left, and attrition reached 20%. I learned it from their feedback after they were gone.',
        o: [
          { t: 'Hold a stay conversation with every top performer: what keeps you, what is missing?', best: 1, e: { mor: 4, att: -0.1 },
            n: 'People feel heard, and you learn what to fix before the next resignation, not after.', act: 'Hold a stay conversation with every top performer: what keeps you, what is missing?' },
          { t: 'Make the rep a strong counter offer today, before a competitor confirms the start date.', e: { mor: 2, att: -0.04 },
            n: 'It buys a few months. The reason they wanted to leave is still there, and others notice who gets paid to stay.' },
          { t: 'Share the rep\'s target across the team for now, so the quarter stays within reach.', e: { mor: -10, tm: -6, att: 0.15 },
            n: 'The remaining reps now carry more, under more pressure. Another resignation is likely.' }
        ] },
      { h: 'What good management looks like',
        s: 'The leavers wanted guidance. You can change how your managers manage.',
        bk: 'Ch. 44 Goals and feedback, Ch. 45 Leading teams',
        rule: 'Design jobs for autonomy, mastery and meaning. Fixing pay does not fix management.',
        pr: 'After a manager bootcamp of about a month I started weekly one on ones, learning goals and weekly team meetings, and celebrated small wins in public. Attrition fell from 20% to 5% within four months.',
        o: [
          { t: 'Weekly one on ones with a learning goal for every rep, plus a weekly team meeting.', best: 1, e: { att: -0.25, mor: 8, tm: 12, c: 0.05 }, lag: 4,
            n: 'Reps feel guided, not just measured. Resignations slow and the numbers start to recover.', act: 'Hold weekly one on ones with a learning goal for each rep, and a weekly team meeting.' },
          { t: 'Take the managers on a two day offsite to reset motivation and agree shared values.', e: { mor: 6, tm: 2 },
            n: 'A good week, then back to the old habits. Nothing in the daily routine has changed.' },
          { t: 'Publish a live leaderboard, so good work is seen and every rep knows where they stand.', e: { c: 0.04, mor: -6, tm: -4, att: 0.05 },
            n: 'Winners enjoy it. Everyone else feels watched.' }
        ] },
      { h: 'What the pay plan rewards',
        s: 'Commission is paid on revenue alone. Reps push discounts and chase quick closes.',
        bk: 'Ch. 44 Pay for performance and its traps',
        rule: 'Tie sales commission to margin or contribution, and reward the team as well as the individual.',
        pr: '',
        o: [
          { t: 'Pay commission on margin and add a team bonus.', best: 1, e: { V: 0.06, mor: 3, att: -0.08, c: 0.02 },
            n: 'Reps stop giving away margin, and helping a colleague now pays too.', act: 'Pay commission on margin, not revenue alone, and add a team bonus.' },
          { t: 'Raise the commission rate, to reward the bigger deals.', e: { c: 0.04, mor: 3, att: -0.03, V: -0.04 },
            n: 'It costs more and rewards the same behaviour. Discounting continues.' },
          { t: 'Move to a higher flat salary with no commission.', e: { c: -0.1, mor: 2 },
            n: 'Stability, but the drive to win deals fades.' }
        ] },
      { h: 'Make the hole smaller',
        s: 'You still have to replace the people who left. How do you bring the new ones in?',
        bk: 'Ch. 43 Onboarding and retention',
        rule: 'Structure the first weeks. Early experience shapes who stays.',
        pr: 'I built a structured learning programme that cut new rep ramp time from 12 weeks to 7.',
        o: [
          { t: 'A structured ramp programme with a buddy and weekly milestones across the first seven weeks.', best: 1, e: { ramp: -0.35, mor: 2 },
            n: 'New reps reach normal output weeks sooner and feel looked after from day one.', act: 'Give new reps a structured ramp programme with a buddy and weekly milestones.' },
          { t: 'Put them on live calls from day one with a senior rep nearby, so they learn by doing.', e: { ramp: 0.1, att: 0.08 },
            n: 'Fast, but rough. Several new hires feel lost and leave early.' },
          { t: 'An intensive classroom week on product, pitch and tools, then their own leads.', e: { ramp: -0.1 },
            n: 'A good start that fades, with no follow through.' }
        ] },
      { h: 'Give them somewhere to go',
        s: 'Your top performers ask: what is my next step here?',
        bk: 'Ch. 44 Designing jobs that motivate',
        rule: 'Autonomy, mastery and meaning keep good people longer than a bonus does.',
        pr: '',
        o: [
          { t: 'A visible path for each top performer: a skills ladder, a mentor and a stretch project.', best: 1, e: { att: -0.2, mor: 6, tm: 6, c: 0.05 }, lag: 4,
            n: 'People see a future here. The best ones stay and pull the others up.', act: 'Give each top performer a visible path: a skills ladder, a mentor and a stretch project.' },
          { t: 'Promise each of them a promotion within a year if they keep hitting their current numbers.', e: { mor: 2, att: -0.02 },
            n: 'A promise without a path. Some stay, many keep looking.' },
          { t: 'Tell them honestly that openings are rare, and that results get noticed when one comes.', e: { att: 0.1 },
            n: 'Honest, but it reads as no future. Your next resignation is already being planned.' }
        ] }
    ]
  },

  ramp: {
    name: 'New reps take too long to produce',
    sub: 'Hiring is on plan, revenue is not',
    q: 0.45, d: 0.6, c: 0.16, att: 0.008, ramp: 14, cap: 4, m: 55, hireLag: 4, hires: [1, 2, 3, 4, 5, 6], growth: 1,
    clues: [
      { h: 'Look at the ramp curve', t: 'New reps need about fourteen weeks to reach a normal month. Each one learns from whoever sits next to them, so every hire gets different training.' },
      { h: 'Look at the hiring plan', t: 'Growth plan: six new reps this quarter. Every early hire costs a full salary and delivers little for months.' },
      { h: 'Check the first thirty days', t: 'New reps get product training, then go straight onto live calls. There is no practice, no milestones, and nobody measures progress.' }
    ],
    cause: [
      { t: 'There is no structured way to learn the job.', ok: 1, n: 'Right. A repeatable programme with milestones shortens ramp time for every hire after.' },
      { t: 'We are hiring people who are wrong for this job.', n: 'Hiring may matter, but the clues show a training gap. Better hires would still wait weeks to become productive.' },
      { t: 'The product is too hard for a new rep to sell.', n: 'Nothing in the clues says so. Reps pick up the product, but they are never taught how to sell it step by step.' }
    ],
    rounds: [
      { h: 'The shadow rule',
        s: 'Today new reps learn by sitting next to whoever is free. How do you start fixing it?',
        bk: 'Ch. 43 Onboarding and retention, Ch. 2 Breaking a problem down',
        rule: 'Break the job into the tasks that matter, then teach and test each one.',
        pr: '',
        o: [
          { t: 'Define what a new rep must be able to do at week 2, week 4 and week 7.', best: 1, e: { ramp: -0.12 },
            n: 'Everyone now knows what good looks like and when. Gaps show early.', act: 'Define clear milestones for new reps at week 2, week 4 and week 7.' },
          { t: 'Hire an outside trainer for one intensive week in the classroom.', e: { ramp: -0.1 },
            n: 'Helpful, but the week ends and the weak spots stay hidden.' },
          { t: 'Let each manager train their own hires, since they know the team.', e: {},
            n: 'Quality depends on who you get. The slow ramp continues.' }
        ] },
      { h: 'Practice before real calls',
        s: 'New reps are learning on live customers.',
        bk: 'Ch. 43 Onboarding, Ch. 45 Leading teams',
        rule: 'Practise in a safe place first. Mistakes are cheaper before the customer is on the line.',
        pr: '',
        o: [
          { t: 'Role plays and call reviews before reps touch live leads.', best: 1, e: { ramp: -0.12, c: 0.05, mor: 2 },
            n: 'Reps arrive on live calls with the basics done, and managers see problems early.', act: 'Run role plays and call reviews before new reps touch live leads.' },
          { t: 'Give new reps only the easiest leads for their first month.', e: { ramp: -0.05 },
            n: 'Safe, but easy leads do not teach the hard parts.' },
          { t: 'Put them on live calls from day one, with a script to follow.', e: { c: -0.04, mor: -5 },
            n: 'Fast, but costly. You lose leads and their confidence.' }
        ] },
      { h: 'Train in batches',
        s: 'You hire in a stream. Every start date gets a different experience.',
        bk: 'Ch. 43 Talent, Ch. 32 Process analysis',
        rule: 'Run the programme as a repeatable process: same steps, same checks, same data.',
        pr: 'At BYJU\'S I trained 2,000+ sales professionals in batches of 70 to 100. 80% moved from trainee to associate.',
        o: [
          { t: 'Group new hires into batches with one short, repeatable programme and the same checks.', best: 1, e: { ramp: -0.12, c: 0.05 },
            n: 'Quality stays the same for every hire, and you can improve the programme each batch.', act: 'Group new hires into batches and run one repeatable programme with the same checks.' },
          { t: 'Pair every new hire with an experienced buddy who trains them one to one.', e: { ramp: -0.05, mor: 2 },
            n: 'Warm, but the training depends on the buddy and their free time.' },
          { t: 'Build a library of short videos, so new hires can learn at their own pace.', e: { ramp: -0.05 },
            n: 'Handy as a reference. Few people learn to sell from videos alone.' }
        ] },
      { h: 'Measure the flow',
        s: 'You cannot see who is falling behind until it is too late.',
        bk: 'Ch. 32 Process analysis',
        rule: 'Track flow, not just output. A bottleneck you cannot see cannot be fixed.',
        pr: 'I built a structured learning programme that cut new rep ramp time from 12 weeks to 7.',
        o: [
          { t: 'Track weekly milestones on a simple dashboard and coach the reps who lag.', best: 1, e: { ramp: -0.1, c: 0.06 },
            n: 'Problems surface in week 3, not week 13, and coaching goes where it is needed.', act: 'Track weekly milestones on a simple dashboard and coach the reps who fall behind.' },
          { t: 'Compare monthly revenue per rep and step in when someone falls behind.', e: {},
            n: 'It tells you who is behind, a month late.' },
          { t: 'Give everyone a fair run, then hold a full performance review at six months.', e: { ramp: 0.05, att: 0.05 },
            n: 'Too late. Struggling reps leave before you notice.' }
        ] },
      { h: 'Hire smarter',
        s: 'Six hires are planned. How do you choose?',
        bk: 'Ch. 43 Hiring that predicts performance',
        rule: 'Use structured interviews, work samples and scoring rubrics, not chemistry.',
        pr: '',
        o: [
          { t: 'Structured interviews: three critical tasks, set questions, a work sample and a scoring rubric.', best: 1, e: { c: 0.08, att: -0.1, ramp: -0.04 },
            n: 'You hire for evidence of the job, not for charm. Early performance and retention improve.', act: 'Hire with structured interviews: three critical tasks, set questions, a work sample and a rubric.' },
          { t: 'Relaxed conversations with several of the team, then hire the people everyone liked.', e: { att: 0.1 },
            n: 'Likeable people, uneven results, and more exits in the first year.' },
          { t: 'Hire the candidates with the most years in similar companies.', e: { ramp: -0.1, V: -0.04 },
            n: 'Experience helps with ramp, but costs more and does not predict fit.' }
        ] }
    ]
  },

  forecast: {
    name: 'We keep missing the forecast',
    sub: 'Nobody trusts the number',
    q: 0.42, d: 0.58, c: 0.15, att: 0.006, ramp: 9, cap: 4, m: 55, hireLag: 4, acc: 52,
    clues: [
      { h: 'Compare forecast and actual', t: 'Over the last four quarters, the forecast was too high three times, by a fifth to a third.' },
      { h: 'See how the forecast is made', t: 'Each rep gives a gut feeling per deal. Managers add a little extra to be safe. Finance sees the number last. The same number is also the quota.' },
      { h: 'Ask sales and finance', t: 'Sales says finance does not trust them. Finance says sales hold back. Each team works from its own spreadsheet.' }
    ],
    cause: [
      { t: 'The forecast is a hope and a target at once, and nobody tests it against history.', ok: 1, n: 'Right. A number that is also a quota gets bent, and a number never measured against actuals never improves.' },
      { t: 'The reps are not being honest about their deals, so the number starts out wrong.', n: 'Unlikely. Gut feel plus a quota attached makes any honest person hedge.' },
      { t: 'The market is too unpredictable this year for anyone to forecast with confidence.', n: 'Markets are uncertain, but good forecasts report an error range and get tested. This one does neither.' }
    ],
    rounds: [
      { h: 'One number, two jobs',
        s: 'The forecast is also the quota. Reps hedge, managers pad, and finance discounts it.',
        bk: 'Ch. 33 Demand management and forecasting',
        rule: 'Separate the forecast from the plan and the quota. Letting forecasts become targets bends them.',
        pr: '',
        o: [
          { t: 'Separate the forecast, the plan and the quota into three numbers.', best: 1, e: { acc: 12, mor: 2, c: 0.04 },
            n: 'The forecast becomes an honest estimate. Nobody needs to hedge it any more.', act: 'Separate the forecast, the plan and the quota into three numbers.' },
          { t: 'Ask every rep to be more realistic, and explain why accuracy matters.', e: { acc: 2 },
            n: 'Everyone agrees, then goes back to protecting themselves.' },
          { t: 'Take 20% off every forecast as a buffer, since it runs high.', e: { acc: 3 },
            n: 'Wrong in a new direction, and nobody can say why.' }
        ] },
      { h: 'Test it',
        s: 'The forecast is a single number with no error range, and it is never compared with the outcome.',
        bk: 'Ch. 33 Measuring forecast error',
        rule: 'Report the forecast and its expected error. Test it on history before you trust it.',
        pr: '',
        o: [
          { t: 'Measure the error every month and report a range, not one number.', best: 1, e: { acc: 14 }, lag: 3,
            n: 'You see which deals, reps and months miss the most, and the model gets better each cycle.', act: 'Measure forecast error every month and report a range, not a single number.' },
          { t: 'Buy a forecasting tool that scores each deal from the CRM data.', e: { acc: 4 },
            n: 'The tool automates the same weak inputs. A tool does not fix a broken process.' },
          { t: 'Review the forecast in depth at the end of every quarter with the board.', e: { acc: 1 },
            n: 'Three months between feedback loops is too slow to learn anything.' }
        ] },
      { h: 'Clean the pipeline',
        s: 'The pipeline is full of stale deals and unclear stages. Two reps use the same stage name for different things.',
        bk: 'Ch. 32 Process analysis, Ch. 29 The digital funnel',
        rule: 'Define each stage and its exit criteria. A clear process is easier to measure and to improve.',
        pr: '',
        o: [
          { t: 'Agree stage definitions and exit criteria, and clean stale deals every week.', best: 1, e: { acc: 10, c: 0.1, d: 0.08 },
            n: 'The pipeline now tells the truth, and managers can coach on real deals.', act: 'Agree stage definitions and exit criteria, and clean stale deals every week.' },
          { t: 'Let each rep define the stages in the way that suits their own customers best.', e: { acc: -2 },
            n: 'Flexibility feels good, but the data cannot be compared.' },
          { t: 'Add more stages, so the pipeline shows where every deal stands.', e: { acc: 1, c: -0.02 },
            n: 'More fields, more admin, the same unclear definitions.' }
        ] },
      { h: 'Sales and finance in one room',
        s: 'Sales and finance work from separate spreadsheets and only meet when the number is wrong.',
        bk: 'Ch. 33 Shaping demand and planning together',
        rule: 'Run one monthly planning meeting with finance in the room.',
        pr: 'At BYJU\'S I ran pipeline reviews, territory planning and forecasting for a sales organisation of 120+ people across 10 cities.',
        o: [
          { t: 'Hold one monthly planning meeting with sales, finance and operations in the room.', best: 1, e: { acc: 10, mor: 2, c: 0.07 },
            n: 'Everyone argues about the same numbers, and the plan updates when facts change.', act: 'Hold one monthly planning meeting with sales, finance and operations in the room.' },
          { t: 'Send finance a clear weekly email with the pipeline and the risks.', e: { acc: 3 },
            n: 'Better than nothing, but nobody discusses it.' },
          { t: 'Keep both spreadsheets, and ask each team to explain the gap when they disagree.', e: {},
            n: 'The gap between the two numbers stays, and so does the blame.' }
        ] },
      { h: 'Learn from the misses',
        s: 'Wins and losses vanish into the CRM without a lesson.',
        bk: 'Ch. 22 Decision analysis',
        rule: 'Record why you decided, then compare with what happened. That is how judgement improves.',
        pr: '',
        o: [
          { t: 'Review each big win and loss and record why.', best: 1, e: { c: 0.1, q: 0.05, acc: 5 },
            n: 'Patterns appear: which deals you win, which you lose, and which signals mattered.', act: 'Review each big win and loss and record why.' },
          { t: 'Look closely at the lost deals, where the lessons are.', e: { c: 0.02 },
            n: 'You miss what is working, so you cannot repeat it.' },
          { t: 'Skip it this quarter, since selling time comes first.', e: {},
            n: 'The same mistakes repeat quarter after quarter.' }
        ] }
    ]
  },

  partner: {
    name: 'We need a second channel',
    sub: 'Direct sales has hit a ceiling',
    q: 0.4, d: 0.58, c: 0.15, att: 0.006, ramp: 9, cap: 4, m: 55, hireLag: 4,
    clues: [
      { h: 'Look at where customers come from', t: 'Every new customer comes from direct outbound or inbound. The cost of winning each one keeps rising, and the team is at its reach limit.' },
      { h: 'Ask your best customers', t: 'Customers say they first heard of you from other firms that already serve them: advisers, resellers and platforms they trust.' },
      { h: 'Look at the market', t: 'Competitors are signing partners in cities where you have no presence.' }
    ],
    cause: [
      { t: 'Direct reach is capped. Partners who already hold the customer\'s trust can extend it.', ok: 1, n: 'Right. A good partner shares a customer you could not reach alone, and brings trust you would take years to earn.' },
      { t: 'We are not spending enough on ads, so too few new customers ever hear about us at all.', n: 'More spend widens the funnel at a higher cost. The clues say trusted introductions are what is working.' },
      { t: 'Our prices are too high, and customers choose cheaper competitors before they call us.', n: 'Nothing says price is the issue. Reach and trust are.' }
    ],
    rounds: [
      { h: 'Who first?',
        s: 'You decide to build a partner channel. Where do you begin?',
        bk: 'Ch. 27 Segmentation and positioning, Ch. 48 Ecosystems',
        rule: 'Study the market before you enter. Personalise the offer for the customer.',
        pr: 'At BYJU\'S I launched Disney BYJU\'S Early Learn in five tier two and three cities. We had feedback from 400+ households, and took three product changes to Disney. The partner led channel brought in USD 135K in four months.',
        o: [
          { t: 'Start with a few partners who already serve your customer. Listen to them and their customers first.', best: 1, e: { P: 0.1 }, lag: 4,
            n: 'You shape the offer around real needs, and the first partners are active, not just signed.', act: 'Start with a small set of partners who already serve your customer, and listen to them first.' },
          { t: 'Sign as many partners as you can in the first quarter, then keep the ones that turn out to sell well.', e: { P: 0.05, q: -0.08, mor: -3 },
            n: 'Plenty of signatures, few active partners, and a lot of noise to manage.' },
          { t: 'Offer the highest commission in the market, so the strongest partners come to you.', e: { P: 0.04, V: -0.05 },
            n: 'Partners are attracted by money, not fit. Margin shrinks and few leads arrive.' }
        ] },
      { h: 'Design the deal',
        s: 'Interest is high. What does the partnership look like on paper?',
        bk: 'Ch. 45 Negotiation: claiming and creating value',
        rule: 'Know each side\'s walk away point, and look for ways to create value, not only to divide it.',
        pr: 'At Boston Institute of Analytics I structured and closed five B2B partnerships that cut onboarding time by 25%.',
        o: [
          { t: 'Write down the roles, how leads pass between you, and how each side is paid.', best: 1, e: { P: 0.1 },
            n: 'Both sides know what to expect, and disputes stay small.', act: 'Write down the partner deal: roles, how leads pass, and how each side is paid.' },
          { t: 'Shake hands, swap logos and settle the details later.', e: { P: 0.03 },
            n: 'Friendly, but the first lead dispute ends it.' },
          { t: 'Send your standard contract, so every partner is on the same terms.', e: { P: 0.04, mor: -2 },
            n: 'Safe for you, unattractive for them. The best partners walk away.' }
        ] },
      { h: 'Help them sell you',
        s: 'Partners do not know how to explain what you do.',
        bk: 'Ch. 43 Onboarding, Ch. 30 Services marketing',
        rule: 'Underpromise and overdeliver. Make it easy for the front line to do the right thing.',
        pr: 'At upGrad I built and ran a network of 40 channel partners across six regions and three continents. Pipeline volume grew 22%.',
        o: [
          { t: 'Give each partner a simple kit: a pitch, demo access and one named contact on your team.', best: 1, e: { P: 0.12, q: 0.03 }, lag: 4,
            n: 'Partners can start selling the same week, and quality leads arrive.', act: 'Give each partner a simple kit: a pitch, demo access and one named contact.' },
          { t: 'Send every partner a detailed PDF on the product and the pricing.', e: { P: 0.03 },
            n: 'Few read it. Leads come in confused.' },
          { t: 'Hold a launch webinar where your best rep shows partners how to sell it.', e: { P: 0.05 },
            n: 'A nice day, then silence.' }
        ] },
      { h: 'Handle the conflict',
        s: 'Your reps worry partners will take their deals.',
        bk: 'Ch. 44 Pay and fairness, Ch. 45 Leading change',
        rule: 'Align incentives with the new way, or the change will fail.',
        pr: '',
        o: [
          { t: 'Agree in writing who owns which customer, and credit reps for partner deals.', best: 1, e: { mor: 4, P: 0.06, att: -0.05 },
            n: 'Reps become partner champions, and arguments end before they start.', act: 'Agree in writing who owns each customer, and credit reps for partner deals.' },
          { t: 'Give it a few months, since the worry usually fades once partner deals arrive.', e: { mor: -6 },
            n: 'Quiet resistance builds. Partner leads get slow follow up.' },
          { t: 'Keep partners away from any account that one of your own reps already works on.', e: { P: -0.04 },
            n: 'Peace, but you have blocked the best use of partners.' }
        ] },
      { h: 'Measure each partner',
        s: 'Six partners are active. Which ones do you invest in?',
        bk: 'Ch. 29 Unit economics and incrementality',
        rule: 'Use fully loaded costs, and measure real lift, not vanity numbers.',
        pr: '',
        o: [
          { t: 'Track each partner\'s leads, conversion and revenue, then put more behind the top three.', best: 1, e: { P: 0.1, c: 0.04 },
            n: 'Effort goes where return is highest, and weaker partners get honest feedback.', act: 'Track each partner\'s leads, conversion and revenue, and put more behind the top three.' },
          { t: 'Report the number of signed partners each month, and set a target to double it this year.', e: {},
            n: 'It looks like progress and tells you nothing about revenue.' },
          { t: 'Look at the total revenue from partners, and invest more while it is growing.', e: { P: 0.02 },
            n: 'You cannot tell a star from a drag when all you see is the sum.' }
        ] }
    ]
  }
};

var ORDER = ['leaky', 'churn', 'ramp', 'forecast', 'partner'];
ORDER.forEach(function (k) { SC[k].rounds.push(SHARED_ROUND); SC[k].key = k; });

/* ---------------- engine ---------------- */
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

function init(sc, inp) {
  var s = { w: 0, ten: inp.reps, newc: [], pend: [], fx: [], oneoff: [], hist: [],
    q: sc.q, d: sc.d, c: sc.c, V: inp.deal, att: sc.att, ramp: sc.ramp, cap: sc.cap,
    m: sc.m, tm: sc.m, acc: sc.acc || 50, L0: inp.leads / 4.33, sc: sc, reps0: inp.reps };
  s.cap = (s.L0 * sc.q * sc.d / inp.reps) / 0.75; /* capacity per rep: team starts at 75% utilisation */
  (sc.hires || []).forEach(function (w) { s.pend.push({ w: w, n: 1 }); });
  return s;
}
function clone(s) { return JSON.parse(JSON.stringify(s)); }
function phase(s, f) { return Math.min(1, Math.max(0, (s.w - f.t0) / f.lag)); }
function fxsum(s, k) { var v = 0; s.fx.forEach(function (f) { if (f.k === k) v += f.v * phase(s, f); }); return v; }
function mul(s, k) { return Math.max(0.05, 1 + fxsum(s, k)); }

function step(s) {
  s.w++;
  var attM = Math.max(0.2, 1 + fxsum(s, 'att'));
  var mA = clamp(1 + (50 - s.m) / 70, 0.5, 2.2);
  var leave = s.ten * s.att * attM * mA;
  s.ten -= leave;
  if (leave > 0) s.pend.push({ w: s.w + (s.sc.hireLag || 4), n: leave });
  var rest = [];
  s.pend.forEach(function (p) { if (p.w <= s.w) s.newc.push({ n: p.n, age: 0 }); else rest.push(p); });
  s.pend = rest;
  var rampW = Math.max(3, s.ramp * mul(s, 'ramp'));
  var eff = s.ten, rampN = 0, keep = [];
  s.newc.forEach(function (g) {
    g.age++;
    eff += g.n * (0.25 + 0.75 * Math.min(1, g.age / rampW));
    if (g.age >= rampW) s.ten += g.n; else { keep.push(g); rampN += g.n; }
  });
  s.newc = keep;
  var heads = s.ten + s.newc.reduce(function (a, g) { return a + g.n; }, 0);
  var L = s.L0 * mul(s, 'L') * (s.sc.growth ? heads / s.reps0 : 1);
  var P = Math.max(0, fxsum(s, 'P')) * s.L0;
  var q = Math.min(0.9, s.q * mul(s, 'q')), d = Math.min(0.95, s.d * mul(s, 'd')), c = Math.min(0.6, s.c * mul(s, 'c'));
  var qual = L * q + P * Math.min(0.85, q * 1.5);
  var want = qual * d, util = want / Math.max(0.1, eff * s.cap * mul(s, 'cap'));
  var demos = want * (1 - 0.35 * Math.max(0, util - 0.75));
  var won = demos * c * (0.7 + 0.6 * s.m / 100);
  var oo = 0;
  s.oneoff.forEach(function (o) { if (s.w > o.w0 && s.w <= o.w0 + o.len) oo = Math.max(oo, o.v); });
  var V = s.V * mul(s, 'V');
  var rev = won * V * (1 - oo);
  s.m = clamp(s.m + (s.tm - s.m) * 0.15, 0, 100);
  var h = { w: s.w, rev: rev, leads: L + P, qual: qual, demos: demos, won: won, ten: s.ten, rampN: rampN, m: s.m, acc: s.acc, cr: c, leave: leave };
  s.hist.push(h);
  return h;
}

function apply(s, o, clear) {
  var e = o.e || {}, lag = o.lag || 3, boost = (o.best && clear) ? 1.15 : 1;
  Object.keys(e).forEach(function (k) {
    var v = e[k];
    if (k === 'mor') s.m = clamp(s.m + v, 0, 100);
    else if (k === 'tm') s.tm = clamp(s.tm + v, 0, 100);
    else if (k === 'acc') s.acc = clamp(s.acc + v, 0, 98);
    else if (k === 'swap') { var n = s.ten * v; s.ten -= n; s.pend.push({ w: s.w + (s.sc.hireLag || 4), n: n }); s.oneoff.push({ w0: s.w, len: 3, v: 0.18 }); }
    else if (k === 'hire') s.pend.push({ w: s.w + 2, n: v });
    else s.fx.push({ k: k, v: v * boost, t0: s.w, lag: lag });
  });
}

function run(s, weeks) { for (var i = 0; i < weeks; i++) step(s); }

G.SIM = { SC: SC, ORDER: ORDER, init: init, clone: clone, step: step, apply: apply, run: run };
})(typeof window !== 'undefined' ? window : globalThis);

/* Fix my sales problem: interface */
(function () {
'use strict';
var SIM = window.SIM;
var root = document.getElementById('sim');
if (!SIM || !root) return;

var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var CAL = 'https://calendly.com/prashant-k-jindal/30min';
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function money(n) { n = Math.round(n); if (n >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M'; if (n >= 1e4) return '$' + Math.round(n / 1e3) + 'K'; if (n >= 1e3) return '$' + (n / 1e3).toFixed(1) + 'K'; return '$' + n; }
function pct(x) { return Math.round(x * 100) + '%'; }
function sleep(ms) { return new Promise(function (r) { setTimeout(r, reduce ? 0 : ms); }); }

var ICON = {
  leaky: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 8h36L29 24v12l-10 5V24z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 40v5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  churn: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="19" cy="15" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M7 38c0-7 5-11 12-11s12 4 12 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M33 20h11m0 0-4-4m4 4-4 4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ramp: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 41h38" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M7 37c10 0 12-3 17-11s9-13 17-16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="41" cy="10" r="3" fill="currentColor"/></svg>',
  forecast: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 40V8M6 40h36" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M10 32l9-9 6 5 12-14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 26l9-5 6 9 12-6" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round" opacity=".6"/></svg>',
  partner: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="15" cy="24" r="8" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="33" cy="24" r="8" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M24 17.5a8 8 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>'
};

var G = null;
var card = document.getElementById('smCard');
var dash = document.getElementById('smDash');
var stepsEl = document.getElementById('smSteps');
var live = document.getElementById('smLive');

function fresh() {
  return { key: '', sc: null, inp: { reps: 10, leads: 400, deal: 4000 }, name: window.__smFor || '', s: null, base: null, opened: {}, clear: false,
    round: 0, choices: [], matched: 0, busy: false };
}

/* ---------- order of options: rotate so the best one is not always first ---------- */
function order(si, ri) { var r = (si * 2 + ri) % 3; return [0, 1, 2].map(function (j) { return (j + r) % 3; }); }
var LET = ['A', 'B', 'C'];
function si() { return SIM.ORDER.indexOf(G.key); }

function setSteps(n) {
  var labels = ['Problem', 'Numbers', 'Diagnose', 'Twelve weeks', 'Result'];
  stepsEl.innerHTML = labels.map(function (l, i) {
    return '<li class="' + (i < n ? 'done' : '') + (i === n ? ' now' : '') + '"' + (i === n ? ' aria-current="step"' : '') + '><span>' + l + '</span></li>';
  }).join('');
}
function announce(t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); }
function show(html, focusSel) {
  card.classList.remove('in'); card.innerHTML = html;
  void card.offsetWidth; card.classList.add('in');
  var f = card.querySelector(focusSel || '.sm-h'); if (f) { f.setAttribute('tabindex', '-1'); try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } }
  var top = root.getBoundingClientRect().top + window.scrollY - 96;
  if (window.scrollY > top + 40) window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
}

/* ---------- 1. pick the problem ---------- */
function renderPick() {
  G = fresh(); dash.hidden = true; root.classList.remove('playing'); setSteps(0);
  var intro = '';
  if (window.__smFor) intro = '<p class="sm-for">Prepared for <b>' + esc(window.__smFor) + '</b>. Pick the problem closest to yours.</p>';
  show('<h3 class="sm-h">Which problem is closest to yours?</h3>' + intro +
    '<div class="sm-picks">' + SIM.ORDER.map(function (k) {
      var sc = SIM.SC[k];
      return '<button class="sm-pick" data-k="' + k + '"><span class="ic">' + ICON[k] + '</span><span class="tt">' + esc(sc.name) + '</span><span class="st">' + esc(sc.sub) + '</span></button>';
    }).join('') + '</div>' +
    '<p class="sm-note">None fits exactly? Pick the nearest one. The thinking carries over, and we can run your real numbers together afterwards.</p>');
  announce('Pick a problem');
  card.querySelectorAll('.sm-pick').forEach(function (b) { b.onclick = function () { G.key = b.dataset.k; G.sc = SIM.SC[G.key]; renderNumbers(); }; });
}

/* ---------- 2. numbers ---------- */
function renderNumbers() {
  setSteps(1);
  show('<h3 class="sm-h">Set the scene</h3><p class="sm-lede">These are sample numbers for a small B2B sales team. Change them to look like yours, or keep them and start.</p>' +
    '<div class="sm-fields">' +
    field('reps', 'Salespeople', G.inp.reps, 3, 40, 1, '') +
    field('leads', 'New leads a month', G.inp.leads, 50, 3000, 10, '') +
    field('deal', 'Average deal size', G.inp.deal, 500, 100000, 500, '$') + '</div>' +
    '<p class="sm-note">The funnel rates, team morale and everything else come from the problem you picked. Currency is a sample label.</p>' +
    '<div class="sm-act"><button class="btn" id="go">Start the diagnosis</button><button class="btn ghost" id="bk">Change problem</button></div>');
  card.querySelectorAll('.sm-f input').forEach(function (i) { i.oninput = function () { var v = +i.value; if (v > 0) G.inp[i.name] = v; }; });
  card.querySelector('#go').onclick = function () {
    ['reps', 'leads', 'deal'].forEach(function (k) { var el = card.querySelector('input[name=' + k + ']'); var f = { reps: [3, 40], leads: [50, 3000], deal: [500, 100000] }[k]; var v = +el.value; G.inp[k] = Math.min(f[1], Math.max(f[0], v > 0 ? Math.round(v) : G.inp[k])); });
    G.s = SIM.init(G.sc, G.inp); G.base = SIM.init(G.sc, G.inp); SIM.run(G.base, 12);
    var pv = SIM.clone(SIM.init(G.sc, G.inp)); SIM.step(pv); G.preview = pv.hist[0];
    renderClues();
  };
  card.querySelector('#bk').onclick = renderPick;
}
function field(n, l, v, mn, mx, st, pre) {
  return '<label class="sm-f"><span>' + l + ' <small>' + pre + mn.toLocaleString('en-US') + ' to ' + pre + mx.toLocaleString('en-US') + '</small></span><span class="inp">' + (pre ? '<em>' + pre + '</em>' : '') + '<input name="' + n + '" type="number" inputmode="numeric" min="' + mn + '" max="' + mx + '" step="' + st + '" value="' + v + '"></span></label>';
}

/* ---------- 3. diagnosis ---------- */
function clueText(c) {
  if (c.t !== 'FUNNEL') return esc(c.t);
  var h = G.preview, L = h.leads;
  return 'Of every 100 leads, ' + Math.round(100 * h.qual / L) + ' qualify, ' + Math.round(100 * h.demos / L) + ' get a demo and about ' + (100 * h.won / L).toFixed(1) + ' buy. The team of ' + G.inp.reps + ' makes about ' + money(h.rev) + ' a week.';
}
function renderClues() {
  setSteps(2); dash.hidden = false; root.classList.add('playing'); drawDash();
  var sc = G.sc, n = Object.keys(G.opened).length;
  show('<h3 class="sm-h">Before you act, look at the evidence</h3><p class="sm-lede">' + esc(sc.name) + '. A good leader gathers facts before choosing a fix. Open at least two of these.</p>' +
    '<div class="sm-clues">' + sc.clues.map(function (c, i) {
      var o = G.opened[i];
      return '<button class="sm-clue' + (o ? ' open' : '') + '" data-i="' + i + '" aria-expanded="' + (o ? 'true' : 'false') + '"><span class="ch">' + esc(c.h) + '</span><span class="ct">' + (o ? clueText(c) : 'Tap to open') + '</span></button>';
    }).join('') + '</div>' +
    '<div class="sm-act"><button class="btn" id="go"' + (n < 2 ? ' disabled' : '') + '>What is the real cause?</button></div>');
  card.querySelectorAll('.sm-clue').forEach(function (b) { b.onclick = function () { G.opened[b.dataset.i] = 1; renderClues(); var x = card.querySelector('.sm-clue[data-i="' + b.dataset.i + '"]'); if (x) x.focus(); }; });
  var go = card.querySelector('#go'); if (go) go.onclick = renderCause;
}
function renderCause() {
  var sc = G.sc, ord = order(si(), 9);
  show('<h3 class="sm-h">What is the real cause?</h3><p class="sm-lede">Pick the one you would bet on.</p><div class="sm-opts">' +
    ord.map(function (j, k) { return '<button class="sm-opt" data-j="' + j + '"><span class="lt">' + LET[k] + '</span><span class="tx">' + esc(sc.cause[j].t) + '</span></button>'; }).join('') + '</div>');
  card.querySelectorAll('.sm-opt').forEach(function (b) {
    b.onclick = function () {
      var c = sc.cause[+b.dataset.j]; G.clear = !!c.ok; G.cause = +b.dataset.j;
      show('<h3 class="sm-h">' + (c.ok ? 'Good call.' : 'Not quite.') + '</h3><p class="sm-lede">' + esc(c.n) + '</p>' +
        (c.ok ? '<p class="sm-tag good">Clarity bonus: your good decisions work about 15% better in this run.</p>' : '<p class="sm-tag">The right answer was: ' + esc(sc.cause.filter(function (x) { return x.ok; })[0].t) + '</p>') +
        '<div class="sm-act"><button class="btn" id="go">Start week 1</button></div>');
      card.querySelector('#go').onclick = function () { renderRound(); };
    };
  });
}

/* ---------- 4. rounds ---------- */
function renderRound() {
  setSteps(3);
  var sc = G.sc, r = sc.rounds[G.round], ord = order(si(), G.round), wk = G.round * 2 + 1;
  show('<p class="sm-wk">Weeks ' + wk + ' and ' + (wk + 1) + ' of 12 · Decision ' + (G.round + 1) + ' of ' + sc.rounds.length + '</p><h3 class="sm-h">' + esc(r.h) + '</h3><p class="sm-lede">' + esc(r.s) + '</p><div class="sm-opts">' +
    ord.map(function (j, k) { return '<button class="sm-opt" data-j="' + j + '"><span class="lt">' + LET[k] + '</span><span class="tx">' + esc(r.o[j].t) + '</span></button>'; }).join('') + '</div>');
  announce('Decision ' + (G.round + 1));
  card.querySelectorAll('.sm-opt').forEach(function (b) { b.onclick = function () { choose(+b.dataset.j); }; });
}

function choose(j, silent) {
  if (G.busy) return; G.busy = true;
  var sc = G.sc, r = sc.rounds[G.round], o = r.o[j];
  G.choices.push(j); if (o.best) G.matched++;
  SIM.apply(G.s, o, G.clear);
  var before = G.s.hist.length ? G.s.hist[G.s.hist.length - 1].rev : G.preview.rev;
  if (silent) { SIM.run(G.s, 2); G.busy = false; return Promise.resolve(); }
  card.querySelectorAll('.sm-opt').forEach(function (b) { b.disabled = true; if (+b.dataset.j === j) b.classList.add('picked'); });
  return sleep(350).then(function () {
    card.innerHTML = '<p class="sm-wk">Running weeks ' + (G.round * 2 + 1) + ' and ' + (G.round * 2 + 2) + '…</p><h3 class="sm-h">' + esc(r.h) + '</h3><div class="sm-sim" aria-hidden="true"><i></i></div>';
    card.classList.add('in');
    stepOne();
    return sleep(900);
  }).then(function () { stepOne(); return sleep(900); }).then(function () {
    G.busy = false;
    var after = G.s.hist[G.s.hist.length - 1].rev;
    renderLesson(j, before, after);
  });
}
function stepOne() { SIM.step(G.s); drawDash(true); }

function renderLesson(j, before, after) {
  var sc = G.sc, r = sc.rounds[G.round], o = r.o[j], best = r.o.filter(function (x) { return x.best; })[0];
  var d = (after - before) / before, dir = d > 0.02 ? 'up' : d < -0.02 ? 'down' : 'flat';
  var last = G.round === sc.rounds.length - 1;
  var verdict = o.best ? 'You made Prashant\'s call.' : 'Prashant would have chosen differently.';
  show('<p class="sm-wk">Weeks ' + (G.round * 2 + 1) + ' and ' + (G.round * 2 + 2) + ' done</p>' +
    '<h3 class="sm-h">' + esc(verdict) + '</h3>' +
    '<p class="sm-yours"><b>You chose:</b> ' + esc(o.t) + '</p>' +
    '<p class="sm-what">' + esc(o.n) + '</p>' +
    '<p class="sm-delta ' + dir + '">Weekly revenue: ' + money(before) + ' to ' + money(after) + (Math.abs(d) >= 0.01 ? ' (' + (d > 0 ? '+' : '') + Math.round(d * 100) + '%)' : ' (about the same)') + '</p>' +
    (o.best ? '' : '<p class="sm-best"><b>Prashant\'s call:</b> ' + esc(best.t) + '</p>') +
    (r.pr ? '<blockquote class="sm-pr"><span>What I did</span>' + esc(r.pr) + '</blockquote>' : '') +
    '<p class="sm-book"><span>From the book</span> ' + esc(r.rule) + ' <i>' + esc(r.bk) + '</i></p>' +
    '<div class="sm-act"><button class="btn" id="nx">' + (last ? 'See your result' : 'Next decision') + '</button></div>');
  card.querySelector('#nx').onclick = function () { G.round++; if (G.round >= sc.rounds.length) renderResult(); else renderRound(); };
}

/* ---------- 5. result ---------- */
function sum(h) { return h.reduce(function (a, x) { return a + x.rev; }, 0); }
function planBlock(title, items, picks) {
  return '<div class="sm-pl"><h4>' + title + '</h4><ul>' + items.map(function (it) {
    return '<li class="' + (it.chose ? 'yes' : 'no') + '">' + esc(it.act) + '<em>' + (it.chose ? 'You chose this' : 'You went another way') + '</em></li>';
  }).join('') + '</ul></div>';
}
function renderResult() {
  setSteps(4);
  var sc = G.sc, you = sum(G.s.hist), base = sum(G.base.hist), delta = you / base - 1;
  var plan = sc.rounds.map(function (r, i) { var b = r.o.filter(function (x) { return x.best; })[0]; return { act: b.act, chose: G.choices[i] === r.o.indexOf(b) }; });
  var n = sc.rounds.length;
  var sign = delta >= 0.005 ? '+' : '';
  var size = Math.abs(Math.round(delta * 100));
  var miss = plan.filter(function (x) { return !x.chose; }).length;
  var headline = delta >= 0.15 ? (miss > 2 ? 'A good result, with ' + ['no', 'one', 'two', 'three', 'four', 'five', 'six'][miss] + ' calls I would make differently.' : 'A strong turnaround.') : delta >= 0.03 ? (miss > 3 ? 'Revenue rose, but most calls were off.' : 'A solid start.') : delta > -0.03 ? 'About where you began.' : 'The fix made it worse.';
  var line = delta >= 0.03 ? 'In this simulation your decisions earned about ' + size + '% more revenue over 12 weeks than doing nothing.'
    : delta > -0.03 ? 'Your decisions roughly matched doing nothing. The right fix at the right time matters more than activity.'
    : 'Your decisions earned about ' + size + '% less than doing nothing over 12 weeks. That is a lesson worth learning in a game and not with a real team.';
  var who = G.name ? ' for ' + esc(G.name) : '';
  show('<div class="sm-result"><p class="sm-wk">Your 12 week result' + who + '</p><h3 class="sm-h">' + headline + '</h3>' +
    '<p class="sm-big"><b>' + sign + Math.round(delta * 100) + '%</b><span>revenue vs doing nothing (simulated)</span></p>' +
    '<p class="sm-lede">' + esc(line) + '</p>' +
    '<p class="sm-match">You matched my call in <b>' + G.matched + ' of ' + n + '</b> decisions' + (G.clear ? ', and you found the real cause.' : '. The real cause was the hard part.') + '</p>' +
    '<div class="sm-plan"><h4 class="sm-ph">The 90 day plan I would run</h4><div class="sm-pls">' +
    planBlock('Days 1 to 30', plan.slice(0, 2)) + planBlock('Days 31 to 60', plan.slice(2, 4)) + planBlock('Days 61 to 90', plan.slice(4, n)) + '</div></div>' +
    '<p class="sm-note">A teaching model with sample numbers and estimated effects. It shows how to think about the problem, and it does not predict your revenue. Lessons come from my results at BYJU\'S, upGrad and Boston Institute of Analytics and from <a href="/playbook">The Practical MBA Playbook</a>.</p>' +
    '<p class="sm-sign"><b>Prashant Kumar Jindal</b> prashantkjindal.com, prashant.k.jindal@gmail.com</p>' +
    '<div class="sm-act"><a class="btn" href="' + CAL + '" target="_blank" rel="noopener">Run this on your real numbers</a><button class="btn ghost" id="pdf">Save plan as PDF</button><button class="btn ghost" id="cp">Copy result link</button><button class="btn ghost" id="again">Try another problem</button></div></div>');
  document.getElementById('smDash').classList.add('final');
  card.querySelector('#again').onclick = function () { history.replaceState(null, '', location.pathname + location.search); dash.classList.remove('final'); renderPick(); };
  card.querySelector('#pdf').onclick = function () { window.print(); };
  card.querySelector('#cp').onclick = function () {
    var u = location.origin + location.pathname + shareHash();
    history.replaceState(null, '', u);
    var done = function () { var b = card.querySelector('#cp'); b.textContent = 'Link copied'; setTimeout(function () { b.textContent = 'Copy result link'; }, 2200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(done, function () { window.prompt('Copy this link', u); });
    else window.prompt('Copy this link', u);
  };
  drawDash();
  announce('Your result: ' + sign + Math.round(delta * 100) + ' percent versus doing nothing');
}

/* ---------- share link ---------- */
function shareHash() {
  var p = new URLSearchParams();
  p.set('s', G.key); p.set('i', [G.inp.reps, G.inp.leads, G.inp.deal].join(',')); p.set('c', G.choices.join('')); p.set('d', G.clear ? '1' : '0');
  if (G.name) p.set('n', G.name);
  return '#play&' + p.toString();
}
function replayFromHash() {
  var h = location.hash; if (h.indexOf('#play&') !== 0) return false;
  var p = new URLSearchParams(h.slice(6)), k = p.get('s'), sc = SIM.SC[k]; if (!sc) return false;
  var i = (p.get('i') || '').split(',').map(Number), c = (p.get('c') || '').split('').map(Number);
  if (i.length !== 3 || i.some(function (x) { return !(x > 0) || x > 200000; }) || c.length !== sc.rounds.length || c.some(function (x) { return !(x >= 0 && x <= 2); })) return false;
  G = fresh(); G.key = k; G.sc = sc; G.inp = { reps: Math.min(40, i[0]), leads: Math.min(3000, i[1]), deal: Math.min(100000, i[2]) };
  G.name = (p.get('n') || '').slice(0, 40); G.clear = p.get('d') === '1';
  G.s = SIM.init(sc, G.inp); G.base = SIM.init(sc, G.inp); SIM.run(G.base, 12);
  var pv = SIM.init(sc, G.inp); SIM.step(pv); G.preview = pv.hist[0];
  c.forEach(function (j, r) { G.round = r; choose(j, true); });
  G.round = sc.rounds.length; dash.hidden = false; root.classList.add('playing');
  renderResult(); return true;
}

/* ---------- dashboard ---------- */
function drawDash(anim) {
  var s = G.s, base = G.base, hist = s.hist, cur = hist.length ? hist[hist.length - 1] : G.preview;
  var max = 0, lo = Infinity; base.hist.concat(hist).forEach(function (h) { if (h.rev > max) max = h.rev; if (h.rev < lo) lo = h.rev; });
  max *= 1.08; lo = Math.max(0, lo * 0.78);
  var W = 360, H = 150, pl = 6, pr = 6, pt = 8, pb = 18;
  function X(w) { return pl + (w - 1) / 11 * (W - pl - pr); }
  function Y(v) { return pt + (1 - (v - lo) / (max - lo)) * (H - pt - pb); }
  function path(a) { return a.map(function (h, i) { return (i ? 'L' : 'M') + X(h.w).toFixed(1) + ' ' + Y(h.rev).toFixed(1); }).join(''); }
  var chart = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="sm-chart" role="img" aria-label="Weekly revenue over twelve weeks, your result against doing nothing">' +
    [0.25, 0.5, 0.75].map(function (f) { var y = pt + f * (H - pt - pb); return '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y + '" y2="' + y + '" class="gl"/>'; }).join('') +
    [1, 4, 8, 12].map(function (w) { return '<text x="' + X(w) + '" y="' + (H - 3) + '" text-anchor="middle" class="ax">wk ' + w + '</text>'; }).join('') +
    '<path d="' + path(base.hist) + '" class="base"/>' + (hist.length ? '<path d="' + path(hist) + '" class="you"/><circle cx="' + X(cur.w).toFixed(1) + '" cy="' + Y(cur.rev).toFixed(1) + '" r="4" class="dot"/>' : '') + '</svg>';
  var f = [['Leads', cur.leads], ['Qualified', cur.qual], ['Demos', cur.demos], ['Won', cur.won]], top = Math.max(cur.leads, 1);
  var funnel = f.map(function (x, i) {
    return '<div class="fr"><span class="fl">' + x[0] + '</span><span class="fb"><i style="width:' + Math.max(3, x[1] / top * 100).toFixed(1) + '%"></i></span><span class="fv">' + (x[1] >= 10 ? Math.round(x[1]) : x[1].toFixed(1)) + '</span></div>';
  }).join('');
  var full = Math.round(cur.ten), ramp = Math.round(cur.rampN), dots = '';
  for (var i = 0; i < Math.min(18, full); i++) dots += '<i class="p"></i>';
  for (var k = 0; k < Math.min(10, ramp); k++) dots += '<i class="p r"></i>';
  var circ = 2 * Math.PI * 15, mo = Math.max(0, Math.min(100, cur.m));
  var youT = sum(hist), baseT = sum(base.hist.slice(0, hist.length)), dd = baseT ? youT / baseT - 1 : 0;
  var kpi = G.key === 'forecast' ? ['Forecast accuracy', Math.round(cur.acc) + '%'] : ['Revenue per week', money(cur.rev)];
  dash.innerHTML =
    '<div class="sm-dh"><span>Live dashboard</span><span class="sm-lg"><i class="a"></i>You<i class="b"></i>Doing nothing</span></div>' + chart +
    '<div class="sm-kp"><div><small>' + kpi[0] + '</small><b>' + kpi[1] + '</b></div>' +
    '<div><small>vs doing nothing</small><b class="' + (dd > 0.005 ? 'up' : dd < -0.005 ? 'dn' : '') + '">' + (hist.length ? (dd > 0 ? '+' : '') + Math.round(dd * 100) + '%' : '0%') + '</b></div>' +
    '<div class="mo"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="t"/><circle cx="18" cy="18" r="15" class="v" stroke-dasharray="' + (circ * mo / 100).toFixed(1) + ' ' + circ.toFixed(1) + '"/></svg><span><small>Team morale</small><b>' + Math.round(mo) + '</b></span></div></div>' +
    '<div class="sm-fn"><h5>Weekly funnel</h5>' + funnel + '</div>' +
    '<div class="sm-tm"><h5>Team <small>' + (full + ramp) + ' people' + (ramp ? ', ' + ramp + ' still learning' : '') + '</small></h5><div class="pp">' + dots + '</div></div>';
  if (anim && !reduce) dash.classList.add('pulse'), setTimeout(function () { dash.classList.remove('pulse'); }, 600);
}

/* ---------- boot ---------- */
(function boot() {
  var q = new URLSearchParams(location.search);
  var nm = (q.get('for') || '').replace(/[^\p{L}\p{N} .&'-]/gu, '').slice(0, 40);
  if (nm) { window.__smFor = nm; var t = document.getElementById('smFor'); if (t) { t.hidden = false; t.textContent = 'Prepared for ' + nm; } }
  if (replayFromHash()) return;
  renderPick();
  var pr = q.get('problem'); if (pr && SIM.SC[pr]) { G.key = pr; G.sc = SIM.SC[pr]; G.name = nm; renderNumbers(); }
  else if (nm) G.name = nm;
})();
})();
