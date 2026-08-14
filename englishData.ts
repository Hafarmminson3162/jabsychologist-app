export interface EnglishDisorderTranslation {
  name: string;
  category: string;
  chapterName: string;
  clinicalDescription: string;
  differentiationFromNormalStress: string;
  dsm5CriteriaSummary: string[];
}

export const ENGLISH_DISORDERS: Record<string, EnglishDisorderTranslation> = {
  healthy_normal: {
    name: 'Normal & Stable Mental Health',
    category: 'Normal Health Status',
    chapterName: 'Healthy Mental State Assessment',
    clinicalDescription: 'Normal, balanced, and stable mental health status. Does not meet diagnostic criteria for any mental disorder under DSM-5.',
    differentiationFromNormalStress: 'Optimal mental well-being, relaxed mood, no signs of functional impairment, burnout, or persistent anxiety.',
    dsm5CriteriaSummary: [
      'Does not meet any DSM-5 diagnostic criteria for mental disorders.',
      'Emotion regulation, cognitive function, and behavior are completely normal.',
      'Maintains balanced, positive social, occupational, and academic functioning.'
    ]
  },
  normal_occupational_stress: {
    name: 'Work Stress & Occupational Burnout',
    category: 'Normal Stress Reaction',
    chapterName: 'Control Stress Scale',
    clinicalDescription: 'Temporary fatigue, tension, and overload related to high workload. Does not fulfill criteria for a clinical DSM-5 disorder.',
    differentiationFromNormalStress: 'This represents typical work-related stress. Unlike psychiatric disorders: symptoms subside significantly on days off; self-esteem remains intact; reality testing is undamaged.',
    dsm5CriteriaSummary: [
      'Tension and fatigue directly linked to high workload or academic pressure.',
      'Symptoms diminish noticeably during rest or reduced workload.',
      'Absence of delusions, hallucinations, suicidal ideation, or clinical compulsions.'
    ]
  },
  adjustment_disorder: {
    name: 'Adjustment Disorder',
    category: 'Trauma- and Stressor-Related Disorders',
    chapterName: 'Trauma and Stressor-Related Disorders',
    clinicalDescription: 'Anxiety or depressive symptoms developing within 3 months of an identifiable stressor (breakup, job change, loss). Distress is out of proportion to stressor severity.',
    differentiationFromNormalStress: 'Marked impairment in social and occupational functioning, persistent helplessness that does not immediately resolve after work hours.',
    dsm5CriteriaSummary: [
      'Emotional/behavioral symptoms within 3 months of stressor onset.',
      'Distress out of proportion to expected reaction.',
      'Symptoms do not persist for more than an additional 6 months after stressor terminates.'
    ]
  },
  gad: {
    name: 'Generalized Anxiety Disorder (GAD)',
    category: 'Anxiety Disorders',
    chapterName: 'Anxiety Disorders',
    clinicalDescription: 'Excessive, persistent anxiety and worry about various life areas lasting at least 6 months that the individual finds difficult to control.',
    differentiationFromNormalStress: 'Pervasive worry affecting all life domains rather than work alone, accompanied by muscle tension, sleep disturbance, and persistent restlessness.',
    dsm5CriteriaSummary: [
      'Excessive anxiety and worry occurring most days for at least 6 months about multiple events.',
      'Difficulty controlling the worry.',
      'At least 3 symptoms: restlessness, fatigue, impaired concentration, muscle tension, sleep disturbance.'
    ]
  },
  mdd: {
    name: 'Major Depressive Disorder (MDD)',
    category: 'Depressive Disorders',
    chapterName: 'Depressive Disorders',
    clinicalDescription: 'Severely depressed mood or loss of interest/pleasure (anhedonia) in almost all activities lasting continuously for at least 2 weeks.',
    differentiationFromNormalStress: 'Inability to feel pleasure even in personal hobbies, accompanied by profound feelings of worthlessness, guilt, and persistent negative thoughts that do not recover with rest.',
    dsm5CriteriaSummary: [
      'At least 5 symptoms lasting at least 2 weeks (must include depressed mood or anhedonia).',
      'Weight/appetite changes, insomnia or hypersomnia.',
      'Feelings of worthlessness or recurrent thoughts of death / suicide.'
    ]
  },
  adhd: {
    name: 'Attention-Deficit / Hyperactivity Disorder (ADHD)',
    category: 'Neurodevelopmental Disorders',
    chapterName: 'Neurodevelopmental Disorders',
    clinicalDescription: 'A persistent pattern of inattention and/or hyperactivity-impulsivity that interferes with functioning or development, with childhood onset.',
    differentiationFromNormalStress: 'Present since childhood (before age 12), neurodevelopmental in origin, rather than appearing temporarily solely during times of work pressure.',
    dsm5CriteriaSummary: [
      'Difficulty sustaining attention in tasks or play activities.',
      'Easily distracted by extraneous stimuli, forgetful, poor organization.',
      'Fidgets, restless, excessive talking, or impulsive decision-making.'
    ]
  },
  social_anxiety: {
    name: 'Social Anxiety Disorder (Social Phobia)',
    category: 'Anxiety Disorders',
    chapterName: 'Anxiety Disorders',
    clinicalDescription: 'Marked fear or anxiety about one or more social situations in which the individual is exposed to possible scrutiny by others.',
    differentiationFromNormalStress: 'Intense fear of negative evaluation or humiliation in public, leading to persistent social avoidance lasting over 6 months.',
    dsm5CriteriaSummary: [
      'Fear or anxiety about social situations involving scrutiny by others.',
      'Fear of acting in a way that will be negatively evaluated or humiliating.',
      'Avoidance of social situations lasting 6 months or longer.'
    ]
  },
  panic_disorder: {
    name: 'Panic Disorder',
    category: 'Anxiety Disorders',
    chapterName: 'Anxiety Disorders',
    clinicalDescription: 'Recurrent unexpected panic attacks featuring an abrupt surge of intense fear reaching a peak within minutes with cardiovascular and neurological symptoms.',
    differentiationFromNormalStress: 'Panic attacks occur unexpectedly without warning and independent of stressors, accompanied by rapid heartbeat, sweating, fear of dying or losing control.',
    dsm5CriteriaSummary: [
      'Recurrent unexpected panic attacks peaking within minutes.',
      'Persistent concern for at least 1 month about additional attacks or their consequences.',
      'Accompanied by fear of dying, choking sensations, dizziness, or shaking.'
    ]
  },
  ocd: {
    name: 'Obsessive-Compulsive Disorder (OCD)',
    category: 'Obsessive-Compulsive and Related Disorders',
    chapterName: 'Obsessive-Compulsive and Related Disorders',
    clinicalDescription: 'Presence of intrusive unwanted obsessive thoughts and/or repetitive compulsive behaviors aimed at reducing anxiety or preventing events.',
    differentiationFromNormalStress: 'Compulsive behaviors (counting, handwashing, checking locks, ordering) take at least 1 hour per day and cause marked functional impairment, beyond typical thoroughness.',
    dsm5CriteriaSummary: [
      'Intrusive unwanted thoughts causing marked anxiety.',
      'Repetitive mental or behavioral rituals performed to reduce distress.',
      'Consumes >1 hour per day or causes significant distress.'
    ]
  },
  ptsd: {
    name: 'Post-Traumatic Stress Disorder (PTSD)',
    category: 'Trauma- and Stressor-Related Disorders',
    chapterName: 'Trauma and Stressor-Related Disorders',
    clinicalDescription: 'Development of characteristic symptoms following exposure to actual or threatened death, serious injury, or sexual violence.',
    differentiationFromNormalStress: 'Uncontrollable intrusive traumatic memories (flashbacks), nightmares, active avoidance of trauma reminders, and persistent hyperarousal.',
    dsm5CriteriaSummary: [
      'Re-experiencing trauma (nightmares, flashbacks, physical reactivity).',
      'Avoidance of trauma-related stimuli.',
      'Negative alterations in cognitions and mood, marked hyperarousal.'
    ]
  },
  bipolar: {
    name: 'Bipolar Spectrum Disorders (I & II)',
    category: 'Bipolar and Related Disorders',
    chapterName: 'Bipolar and Related Disorders',
    clinicalDescription: 'Alternating periods between manic/hypomanic episodes (elevated mood, grandiosity, decreased sleep need) and major depressive episodes.',
    differentiationFromNormalStress: 'Distinct abnormal manic episodes (sleeping 2-3 hours without fatigue, grandiosity, impulsive spending) alternating with deep depression, independent of work cycles.',
    dsm5CriteriaSummary: [
      'At least one manic (Bipolar I) or hypomanic (Bipolar II) episode.',
      'Alternating major depressive episodes.',
      'Abnormally increased energy and goal-directed activity without sleep need.'
    ]
  },
  insomnia_disorder: {
    name: 'Clinical Insomnia Disorder',
    category: 'Sleep-Wake Disorders',
    chapterName: 'Sleep-Wake Disorders',
    clinicalDescription: 'Difficulty initiating or maintaining sleep, or early-morning awakening with inability to return to sleep, occurring at least 3 nights/week for at least 3 months.',
    differentiationFromNormalStress: 'Unlike temporary insomnia from tight deadlines, clinical insomnia persists over 3 months even when adequate sleep opportunity and environment exist.',
    dsm5CriteriaSummary: [
      'Dissatisfaction with sleep quantity or quality (onset or maintenance).',
      'Occurs at least 3 nights per week for at least 3 months.',
      'Causes significant daytime distress or impairment in functioning.'
    ]
  },
  schizophrenia_spectrum: {
    name: 'Schizophrenia Spectrum & Other Psychotic Disorders',
    category: 'Schizophrenia Spectrum',
    chapterName: 'Schizophrenia Spectrum and Other Psychotic Disorders',
    clinicalDescription: 'Severe mental disorder characterized by delusions, hallucinations, disorganized speech, and impaired reality testing.',
    differentiationFromNormalStress: 'Complete breakdown of reality testing, auditory/visual hallucinations, persecutory or grandiose delusions unrelated to reality.',
    dsm5CriteriaSummary: [
      'Hallucinations (hearing voices, seeing things) and/or delusions.',
      'Disorganized speech, grossly disorganized or catatonic behavior.',
      'Negative symptoms (flat affect, avolition, social withdrawal).'
    ]
  },
  personality_disorder: {
    name: 'Personality Disorders Spectrum (Cluster A, B, C)',
    category: 'Personality Disorders',
    chapterName: 'Personality Disorders',
    clinicalDescription: 'An enduring pattern of inner experience and behavior that deviates markedly from cultural expectations, pervasive and inflexible.',
    differentiationFromNormalStress: 'Not a temporary reaction to stress, but an enduring pattern of cognition, affectivity, and interpersonal style persisting since adolescence.',
    dsm5CriteriaSummary: [
      'Enduring, stable pattern of behavior and emotional experience since youth.',
      'Inflexible across a broad range of personal and social situations.',
      'Leads to clinically significant distress or social/occupational impairment.'
    ]
  }
};

export const ENGLISH_QUESTIONS: Record<string, string> = {
  Q_0001: 'Have you experienced persistent depressed mood, sadness, emptiness, or tearfulness most of the day for the past 2 weeks?',
  Q_0002: 'Have you noticed a significant loss of interest or pleasure in almost all activities you used to enjoy (anhedonia)?',
  Q_0003: 'Do you feel excessively worthless, guilty, or believe you are a burden to others?',
  Q_0004: 'Do you feel persistent feelings of hopelessness, helplessness, or seeing no way out for the future?',
  Q_0005: 'Do your depressive/sad symptoms noticeably REDUCE or disappear during weekends or when away from work?',
  Q_0006: 'Have you ever had multi-day periods where your mood was abnormally elevated, full of energy, and speaking very rapidly?',
  Q_0007: 'During those elevated periods, did you feel you only needed 2-3 hours of sleep per day without feeling fatigued?',
  Q_0008: 'Did you tend to engage in reckless behavior, impulsive spending, or grandiosity during those periods?',
  Q_0009: 'Do you worry excessively and persistently about many different life areas (finances, family, future) that is hard to control?',
  Q_0010: 'Do you frequently feel nervous, tense, or on edge, as if on the verge of panic?',
  Q_0011: 'Have you experienced sudden, unexpected panic attacks (racing heart, sweating, shortness of breath, fear of dying) peaking in minutes?',
  Q_0012: 'Do you constantly fear or worry that another similar panic attack will happen again unexpectedly?',
  Q_0013: 'Do you feel intense fear of being scrutinized, negatively judged, or embarrassed in social situations or presentations?',
  Q_0014: 'Do you deliberately avoid meetings, crowded events, or gatherings due to fear of being noticed or judged?',
  Q_0015: 'Are you troubled by intrusive, unwanted recurrent thoughts, images, or urges that cause significant anxiety?',
  Q_0016: 'Do you feel driven to perform repetitive compulsive rituals (handwashing, checking locks, counting, arranging)?',
  Q_0017: 'Do these checking, washing, or ordering rituals consume more than 1 hour per day and delay your work?',
  Q_0018: 'Do you frequently have nightmares or vivid flashbacks about a traumatic past event or violence?',
  Q_0019: 'Do you actively try to avoid memories, thoughts, people, or places that remind you of that traumatic event?',
  Q_0020: 'Are you in a state of hypervigilance, easily startled, or constantly tense since that event occurred?',
  Q_0021: 'Do you find it extremely difficult to maintain attention on detailed tasks or long reading materials?',
  Q_0022: 'Are you frequently distracted, misplacing belongings, forgetting appointments, or struggling to organize tasks on time?',
  Q_0023: 'Did these attention problems, forgetfulness, or restlessness ALREADY EXIST IN CHILDHOOD (before age 12)?',
  Q_0024: 'Do you often interrupt others, speak out of turn, or make impulsive decisions without considering consequences?',
  Q_0025: 'Does it take you more than 30 minutes of tossing and turning to fall asleep, occurring at least 3 nights per week?',
  Q_0026: 'Do you wake up multiple times during the night or wake up too early (e.g. 3-4 AM) unable to fall back asleep?',
  Q_0027: 'Has this sleep difficulty persisted CONTINUOUSLY FOR OVER 3 MONTHS despite adequate sleep opportunity?',
  Q_0028: 'Have you ever heard voices, sounds, or commands when no one else was around to hear them?',
  Q_0029: 'Do you firmly believe that an organization, force, or person is watching, tracking, or poisoning you?',
  Q_0030: 'Do you feel your thoughts are suddenly blocked, chaotic, or that strangers are inserting thoughts into your mind?',
  Q_0031: 'Do you have an intense fear of abandonment and experience intense, unstable emotional reactions in close relationships?',
  Q_0032: 'Do you feel your self-image is unstable, with a persistent feeling of internal emptiness since adolescence?',
  Q_0033: 'Do you feel emotional exhaustion after a long day of dealing with work pressure or expectations?',
  Q_0034: 'Have you become distant, cynical, or irritable toward clients, colleagues, or superiors due to workload pressure?',
  Q_0035: 'Do you still feel enjoyment and enthusiasm when participating in personal hobbies, sports, or traveling with friends?',
  Q_0036: 'Does your body frequently experience neck/shoulder tension, muscle headaches, or eye strain from prolonged sitting?',
  Q_0037: 'Have you felt excessive sadness or crying after a job change, unemployment, or conflict at work in the past 3 months?',
  Q_0038: 'Do you wake up during the night with a racing heart because of dreams or anxiety about unfinished work tasks?',
  Q_0039: 'Do you frequently procrastinate on tedious tasks until right before the deadline before you can focus?',
  Q_0040: 'Do you repeatedly check emails or documents out of obsessive fear of making mistakes despite checking thoroughly?',
  Q_0041: 'Do you experience intense tension, chills, or sweating when entering your office or meeting a difficult supervisor?',
  Q_0042: 'Do you exhibit extreme perfectionism to the point of refusing to delegate tasks and working late hours?',
  Q_0043: 'Have you experienced decreased appetite or stress-eating during the past 2 weeks?',
  Q_0044: 'Do you feel severe daytime sleepiness even when you spent over 8 hours in bed the previous night?',
  Q_0045: 'Do you feel nervous, have a racing heart, or sweaty palms when preparing to make a work phone call or email?',
  Q_0046: 'Has your mood shifted like a roller coaster within the same day without a clear understanding of why?',
  Q_0047: 'Have you felt that your surroundings or your own body feel strange, detached, as if in a movie (derealization/depersonalization)?',
  Q_0048: 'Do you tap your feet, click pens, or continuously shift positions when required to sit still during meetings?',
  Q_0049: 'Do you feel uneasy if items on your desk are not aligned neatly or symmetrically arranged?',
  Q_0050: 'Do you experience recurrent nightmares or sleep loss after receiving harsh criticism from a supervisor?',
  Q_0051: 'Do you wake up feeling heavy-chested, exhausted every morning and reluctant to face the new day?',
  Q_0052: 'Do you feel deep loneliness or difficulty trusting anyone even when surrounded by close friends or family?',
  Q_0053: 'Have you visited cardiology, GI, or neurology for chest pain, shortness of breath, or stomach distress with no organic cause found?'
};

export const ENGLISH_SCALES: Record<string, {
  name: string;
  tag: string;
  description: string;
  questions: { text: string; options: string[] }[];
  getSeverityLabel: (score: number) => { level: string; advice: string };
}> = {
  'PHQ-9': {
    name: 'Patient Health Questionnaire PHQ-9 (Depression)',
    tag: 'Depression',
    description: 'Standardized 9-question scale used worldwide to screen and measure the severity of depression over the past 2 weeks.',
    questions: [
      { text: '1. Little interest or pleasure in doing things?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '2. Feeling down, depressed, or hopeless?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '3. Trouble falling or staying asleep, or sleeping too much?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '4. Feeling tired or having little energy?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '5. Poor appetite or overeating?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '6. Feeling bad about yourself — or that you are a failure or have let yourself or your family down?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '7. Trouble concentrating on things, such as reading the newspaper or watching television?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '8. Moving or speaking so slowly that other people could have noticed? Or being so fidgety or restless that you have been moving around a lot more than usual?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '9. Thoughts that you would be better off dead, or of hurting yourself in some way?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] }
    ],
    getSeverityLabel: (score: number) => {
      if (score <= 4) return { level: 'Minimal / Normal Depression (0-4 pts)', advice: 'Your mood is currently stable. Maintain healthy daily routines and sleep hygiene.' };
      if (score <= 9) return { level: 'Mild Depression (5-9 pts)', advice: 'You may be experiencing mild stress or fatigue. Ensure adequate sleep and talk with loved ones.' };
      if (score <= 14) return { level: 'Moderate Depression (10-14 pts) — Clinical Threshold', advice: 'Symptoms are beginning to impact daily energy and work. Consider consulting a mental health professional.' };
      if (score <= 19) return { level: 'Moderately Severe Depression (15-19 pts)', advice: 'High risk of clinical functional impairment. We recommend scheduling an appointment with a psychologist or psychiatrist.' };
      return { level: 'Severe Depression (20-27 pts)', advice: 'High self-reported symptom level. Please seek immediate evaluation from a psychiatric specialist or crisis hotline.' };
    }
  },
  'GAD-7': {
    name: 'Generalized Anxiety Disorder Scale GAD-7',
    tag: 'Anxiety',
    description: 'Standard 7-item instrument for screening, diagnosing, and assessing the severity of generalized anxiety disorder over the last 2 weeks.',
    questions: [
      { text: '1. Feeling nervous, anxious, or on edge?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '2. Not being able to stop or control worrying?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '3. Worrying too much about different things?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '4. Trouble relaxing?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '5. Being so restless that it is hard to sit still?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '6. Becoming easily annoyed or irritable?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { text: '7. Feeling afraid as if something awful might happen?', options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] }
    ],
    getSeverityLabel: (score: number) => {
      if (score <= 4) return { level: 'Minimal / Normal Anxiety (0-4 pts)', advice: 'Your anxiety is within normal daily limits.' };
      if (score <= 9) return { level: 'Mild Anxiety (5-9 pts)', advice: 'Mild worries present. Practice deep breathing exercises and relaxation techniques.' };
      if (score <= 14) return { level: 'Moderate Anxiety (10-14 pts) — Clinical Threshold', advice: 'Significant anxiety level. Consider speaking with a counselor or therapist.' };
      return { level: 'Severe Anxiety (15-21 pts)', advice: 'Anxiety is causing major physical and emotional distress. Prompt professional consultation is advised.' };
    }
  },
  'PSS-10': {
    name: 'Perceived Stress Scale PSS-10 (Burnout vs Pathology)',
    tag: 'Stress & Burnout',
    description: 'Standard 10-item clinical scale to differentiate general occupational stress (Burnout) from chronic psychiatric conditions.',
    questions: [
      { text: '1. In the last month, how often have you been upset because of something that happened unexpectedly?', options: ['Never', 'Almost never', 'Sometimes', 'Fairly often', 'Very often'] },
      { text: '2. In the last month, how often have you felt that you were unable to control the important things in your life?', options: ['Never', 'Almost never', 'Sometimes', 'Fairly often', 'Very often'] },
      { text: '3. In the last month, how often have you felt nervous and "stressed"?', options: ['Never', 'Almost never', 'Sometimes', 'Fairly often', 'Very often'] },
      { text: '4. In the last month, how often have you felt confident about your ability to handle your personal problems?', options: ['Very often', 'Fairly often', 'Sometimes', 'Almost never', 'Never'] },
      { text: '5. In the last month, how often have you felt that things were going your way?', options: ['Very often', 'Fairly often', 'Sometimes', 'Almost never', 'Never'] },
      { text: '6. In the last month, how often have you found that you could not cope with all the things that you had to do?', options: ['Never', 'Almost never', 'Sometimes', 'Fairly often', 'Very often'] },
      { text: '7. In the last month, how often have you been able to control irritations in your life?', options: ['Very often', 'Fairly often', 'Sometimes', 'Almost never', 'Never'] },
      { text: '8. In the last month, how often have you felt that you were on top of things?', options: ['Very often', 'Fairly often', 'Sometimes', 'Almost never', 'Never'] },
      { text: '9. In the last month, how often have you been angered because of things that were outside of your control?', options: ['Never', 'Almost never', 'Sometimes', 'Fairly often', 'Very often'] },
      { text: '10. In the last month, how often have you felt difficulties were piling up so high that you could not overcome them?', options: ['Never', 'Almost never', 'Sometimes', 'Fairly often', 'Very often'] }
    ],
    getSeverityLabel: (score: number) => {
      if (score <= 13) return { level: 'Low Stress / Well Managed (0-13 pts)', advice: 'You are managing life and work pressures well. No signs of dangerous burnout.' };
      if (score <= 26) return { level: 'Moderate Stress — Burnout Risk (14-26 pts)', advice: 'Common occupational Burnout state. Reduce working hours and take weekend breaks.' };
      return { level: 'High Perceived Stress / Overloaded (27-40 pts)', advice: 'Pressure levels exceed coping tolerance. Urgent rest and professional support recommended.' };
    }
  }
};
