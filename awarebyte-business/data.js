/* ============================================================================
   AwareByte — canonical demonstration dataset
   One source of truth, shared by the customer dashboard and the sample report,
   so every figure is mathematically consistent across both.
   ENTIRELY FICTIONAL. No real organisation, person or data.
   Rates are derived from counts at render time; never hard-code a percentage.
   ========================================================================== */
window.AWAREBYTE = (function () {
  const org = {
    name: "Ashford & Finch Accountants",
    short: "Ashford & Finch",
    employees: 48,
    enrolled: 48,
    sector: "Professional Services",
    country: "United Kingdom",
    since: "January 2026",
    plan: "Growing",
    contact: "Practice Manager",
  };

  // Raw, consistent counts per quarter. Percentages are computed from these.
  const quarters = [
    { id:"Q1", label:"Q1 2026", enrolled:45, campaign:"Parcel delivery notice",
      sent:45, clicked:10, reported:5,  lesson:"Welcome: why this matters",
      lessonMins:3, completed:44, ttrMin:250 },
    { id:"Q2", label:"Q2 2026", enrolled:47, campaign:"Shared document request",
      sent:47, clicked:8,  reported:13, lesson:"Links and lookalike domains",
      lessonMins:2, completed:46, ttrMin:110 },
    { id:"Q3", label:"Q3 2026", enrolled:48, campaign:"Password expiry warning",
      sent:48, clicked:5,  reported:20, lesson:"Password reset emails",
      lessonMins:2, completed:47, ttrMin:42 },
    { id:"Q4", label:"Q4 2026", enrolled:48, campaign:"Invoice payment redirect",
      sent:48, clicked:3,  reported:28, lesson:"Spotting payment-redirect fraud",
      lessonMins:2, completed:44, ttrMin:14 },
  ];

  // Aggregate department view for Q4 (reported in aggregate — never per person).
  // completed sums to Q4 completed (44); reportRate is weighted to ~the Q4 rate.
  const departments = [
    { name:"Audit",       people:14, completed:14, reportRate:64 },
    { name:"Tax",         people:11, completed:10, reportRate:55 },
    { name:"Advisory",    people:9,  completed:8,  reportRate:56 },
    { name:"Bookkeeping", people:8,  completed:7,  reportRate:50 },
    { name:"Operations",  people:6,  completed:5,  reportRate:67 },
  ];

  const recommendations = [
    { title:"Turn on multi-factor authentication for email",
      priority:"High",
      body:"The single biggest improvement you can make. Even if someone's password is stolen, it alone won't let an attacker into their mailbox. Most email providers include this at no extra cost.",
      effort:"Half a day for IT" },
    { title:"Add a one-click \u201cReport\u201d button to everyone's email",
      priority:"Medium",
      body:"Your team's reporting is already rising. A built-in button makes the right action the easy action, and routes reports straight to the right place for review.",
      effort:"A short IT task" },
    { title:"Give the four people yet to finish this quarter's lesson a gentle nudge",
      priority:"Low",
      body:"A short, supportive reminder is all it takes. We can send this on your behalf if you'd prefer \u2014 no naming, no pressure.",
      effort:"We can handle it" },
  ];

  const activity = [
    { date:"2026-12-02", kind:"Lesson",     text:"Q4 lesson \u201cSpotting payment-redirect fraud\u201d published" },
    { date:"2026-11-18", kind:"Simulation", text:"Q4 simulation \u201cInvoice payment redirect\u201d sent to 48 employees" },
    { date:"2026-10-06", kind:"Report",     text:"Q3 quarterly management report delivered" },
    { date:"2026-09-22", kind:"People",     text:"3 new employees enrolled onto the programme" },
    { date:"2026-08-19", kind:"Simulation", text:"Q3 simulation \u201cPassword expiry warning\u201d sent to 48 employees" },
  ];

  const nextReview = { simulation:"2027-02-12", report:"2027-03-05", quarter:"Q1 2027" };

  // ---- derived helpers ----------------------------------------------------
  const pct = (n, d) => Math.round((n / d) * 100);
  const q = id => quarters.find(x => x.id === id);
  const latest = quarters[quarters.length - 1];
  const prev = quarters[quarters.length - 2];
  const first = quarters[0];

  function ttrText(mins) {
    if (mins < 60) return mins + " min";
    const h = Math.floor(mins / 60), m = mins % 60;
    return h + "h" + (m ? " " + m + "m" : "");
  }

  return {
    org, quarters, departments, recommendations, activity, nextReview,
    latest, prev, first, pct, q, ttrText,
    // convenience derived figures used in copy
    clickRate: qq => pct(qq.clicked, qq.sent),
    reportRate: qq => pct(qq.reported, qq.sent),
    completionRate: qq => pct(qq.completed, qq.enrolled),
  };
})();
