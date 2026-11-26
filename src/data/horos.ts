export interface BadgeItem {
  label: string;
  value: string;
  tone: 'blue' | 'amber' | 'slate' | 'emerald' | 'orange';
  href?: string;
}

export interface ThreatFlashcard {
  payloadSpec: string;
  riskBreakdown: string;
  defenseSteps: string[];
  withoutHoros: string;
  withHoros: string;
  datasetStat: string;
}

export interface ThreatVector {
  id: string;
  code: string;
  title: string;
  tier: 'I' | 'II' | 'III' | 'IV';
  tierLabel: string;
  severity: 'High' | 'Critical' | 'Extreme';
  mitreTag: string;
  attackMechanism: string;
  horosDefense: string;
  metricImpact: string;
  flashcard: ThreatFlashcard;
}

export interface BenchmarkRow {
  dimension: string;
  bypass: string;
  staticMode: string;
  dynamicMode: string;
  adaptiveHoros: string;
}

export const SITE_META = {
  title: 'HOROS: ROS 2 Cyber-Resilience & Intrusion Prevention',
  shortTitle: 'HOROS',
  tagline: 'ROS 2 Cybersecurity, Intrusion Prevention & Safe Recovery for Autonomous Robots',
  description:
    'Open-source ROS 2 Humble cyber-resilience and intrusion prevention framework in C++ and Python for autonomous robots like Unitree Go2 and UBTech YanShee.',
  keywords: [
    'ROS 2 cybersecurity',
    'ROS 2 intrusion prevention system',
    'autonomous robot cyber-resilience',
    'robotics runtime security',
    'DDS security ROS 2',
    'cyber-physical systems security',
    'Unitree Go2 security',
    'Unitree Go2 ROS 2',
    'UBTech Yanshee',
    'ROS 2 Humble',
    'C++ robotics security framework',
    'real-time anomaly detection',
    'robotic attack mitigation',
    'autonomous safe recovery',
    'sensor spoofing defense',
    'ROS 2 node isolation',
    'zero-trust robotics',
    'Adaptive Cyberattack Response and Safe Recovery for Autonomous Robots',
    'Youssef Ashraf Salah',
    'German International University (GIU)',
  ],
  repoUrl: 'https://github.com/Youssef-Ashraf2099/horos_framework',
  hubUrl: 'https://github.com/Youssef-Ashraf2099/horos-hub',
  releasesUrl: 'https://github.com/Youssef-Ashraf2099/horos_framework/releases',
  authorGithub: 'https://github.com/Youssef-Ashraf2099',
  authorPortfolio: 'https://youssef-ashraf.vercel.app/',
  authorLinkedin: 'https://www.linkedin.com/in/youssef-ashraf-5a3167261/',
  authorName: 'Youssef Ashraf Salah',
  thesisTitle: 'Adaptive Cyberattack Response and Safe Recovery for Autonomous Robots',
  authorHeadline: 'Cybersecurity Major (GIU) · Software & Systems Engineering · Tech Enthusiast',
  authorBio:
    'Computer Science student majoring in Cybersecurity at the German International University (GIU), with hands-on experience in software and systems engineering. A tech enthusiast passionate about building resilient, low-latency software where cybersecurity, systems architecture, and real-world hardware meet.',
  institution: 'German International University (GIU)',
  faculty: 'Faculty of Computer Science',
  supervisors: ['Dr. Marwa Zamzam', 'Prof. Slim Abdennadher'],
  version: 'v1.2.3',
  codename: 'Anubis',
  license: 'Apache 2.0',
  abstract:
    'HOROS (Adaptive Cyberattack Response and Safe Recovery for Autonomous Robots) is an open-source ROS 2 Humble C++ and Python cyber-resilience and intrusion prevention (IPS) framework. Positioned as a real-time Runtime Assurance (RTA) co-pilot gateway between navigation planners and motor actuators, HOROS unifies deterministic O(1) anomaly detection, Sampled-Data Control Barrier Functions (SD-CBF), Zero-Trust sensor plausibility tripwires, gyroscopic anti-toppling, HOROS-Sec cryptographic attestation, and a 6-state autonomous Hermite S-curve recovery controller validated across 1,641+ Gazebo trials and 120 physical Raspberry Pi 3 runs on Unitree Go2 and UBTech YanShee hardware.',
  quote:
    "What if your robot didn't freeze or crash when attacked, but stayed calm, stayed on its feet, and safely carried on?",
};

export const HERO_BADGES: BadgeItem[] = [
  { label: 'Domain', value: 'ROS 2 Cybersecurity', tone: 'blue' },
  { label: 'ROS 2', value: 'Humble · C++ / Python', tone: 'slate' },
  { label: 'OS', value: 'Ubuntu 22.04 LTS', tone: 'orange' },
  { label: 'Morphology', value: 'Unitree Go2 | YanShee', tone: 'emerald' },
  { label: 'License', value: 'Apache 2.0', tone: 'amber', href: `${SITE_META.repoUrl}/blob/main/LICENSE` },
];

export const KEY_HIGHLIGHTS = [
  {
    metric: '100%',
    title: 'Collision-Free',
    detail: '0 crashes across physical hardware & matched simulation benchmarks',
    accent: 'emerald',
  },
  {
    metric: '50–60%',
    title: 'Preserved Mission Flow',
    detail: 'Maintains walking task continuity even under active cyberattack',
    accent: 'blue',
  },
  {
    metric: 'Zero',
    title: 'Biped Topples',
    detail: 'Active ZMP gyroscopic damping prevents humanoid pitch/roll falls',
    accent: 'amber',
  },
  {
    metric: '< 10 µs',
    title: 'Microsecond Fast',
    detail: 'C++ inline mitigation decisions in 4.28 µs (sim) / 8.95 µs (RPi 3)',
    accent: 'cyan',
  },
  {
    metric: '~1.2 s',
    title: 'Self-Healing Autopilot',
    detail: '6-state autonomous recovery smoothly ramps back to cruising speed',
    accent: 'emerald',
  },
  {
    metric: '1 GB RAM',
    title: 'Ultra-Lightweight',
    detail: 'Zero-copy C++ node composition runs comfortably on Raspberry Pi 3',
    accent: 'blue',
  },
];

export const COMPARISON_PARADIGMS = [
  {
    badge: 'Traditional Approach',
    title: 'The "Panic Button" (Binary E-Stop)',
    verdict: 'Safe, but 0% Mission Progress',
    tone: 'red' as const,
    summary: 'Slams the brakes immediately on any anomaly.',
    points: [
      'Freezes dead in its tracks (0% task continuity).',
      'Requires manual human reset to move again.',
      'For walking bipeds or quadrupeds, sudden locking induces inertia shock and falls.',
    ],
  },
  {
    badge: 'Naive Heuristic',
    title: 'The "Software Throttler"',
    verdict: '72–100% Collision Rate',
    tone: 'amber' as const,
    summary: 'Slows velocity down by a fixed severity percentage.',
    points: [
      'Completely blind to physical walls and dynamic obstacles.',
      'If an obstacle is 30 cm ahead, a fixed throttle still slams right into it.',
      'Vulnerable to boundary grazing, sensor flicker, and strategic flapping.',
    ],
  },
  {
    badge: 'The HOROS Way',
    title: 'Adaptive & Context-Aware RTA',
    verdict: '0 Collisions + 50–60% Continuity',
    tone: 'emerald' as const,
    summary: 'Blends cyber threat telemetry with live 360° sensor clearance in real time.',
    points: [
      'Enforces exact discrete-time SD-CBF stopping envelopes in microseconds.',
      'Preserves dynamic bipedal balance with ZMP gyroscopic damping.',
      'Self-heals autonomously via anti-replay purge & jerk-free S-curve ramp.',
    ],
  },
];

export const HARDWARE_TESTBEDS = [
  {
    name: 'Unitree Go2 EDU',
    subtitle: '12-DOF Quadruped Platform',
    tag: 'High-Speed Agile Navigation',
    compute: 'NVIDIA Jetson Orin NX (16 GB RAM)',
    sensors: '360° Omnidirectional 2D LiDAR + IMU',
    stance: 'Inherently stable 4-point trotting stance',
    criticalDist: '0.45 m (d_crit) / 0.32 m (d_impact)',
    challenge: 'High-speed traversal through tight confined mazes under velocity surge & steering bias attacks.',
    metrics: [
      { label: 'Sim Trials', value: 'N = 79 (N = 18 balanced)' },
      { label: 'C++ Inline Latency', value: '4.28 ± 1.71 µs' },
      { label: 'Mean Clearance', value: '0.71 ± 0.42 m' },
      { label: 'Auto Recovery', value: '1.98 ± 1.28 s' },
    ],
  },
  {
    name: 'UBTech YanShee',
    subtitle: '17-DOF Dynamic Biped Humanoid',
    tag: 'Posture-Critical Inverted Pendulum',
    compute: 'Raspberry Pi 3 Model B (1 GB RAM)',
    sensors: 'External Chest IR Sensor + 6-Axis Gyroscopic IMU',
    stance: 'Unstable dynamic inverted pendulum (single-support phases)',
    criticalDist: '0.25 m (d_crit) / 0.12 m (d_impact)',
    challenge: 'Extreme balance sensitivity on 1 GB embedded ARM compute—any sudden E-Stop or resonant rocking causes toppling.',
    metrics: [
      { label: 'Sim / Hardware Runs', value: 'N = 72 Sim / N = 22 Live' },
      { label: 'Physical Collisions', value: '0.0% (0 / 22 runs)' },
      { label: 'Physical Falls', value: '0.0% (0 / 22 runs)' },
      { label: 'Live Task Continuity', value: '58.4% ± 25.8%' },
    ],
  },
];

export const THREAT_VECTORS: ThreatVector[] = [
  {
    id: 'v1a',
    code: 'V1a',
    title: 'Velocity Surge Spikes (+3.0 m/s)',
    tier: 'I',
    tierLabel: 'Tier I: Classic Robotic Threats',
    severity: 'Critical',
    mitreTag: 'T1565.002 / T0836 · Modify Parameter',
    attackMechanism:
      'Injects up to +3.0 m/s forward linear velocity spikes onto /cmd_vel_raw to exceed braking distance and force head-on collisions.',
    horosDefense:
      'M1 ingress capping + M2 Sampled-Data CBF clamp velocity in microseconds before detection delay accumulates.',
    metricImpact: '0/7 Go2 crypto collisions · 57.6% TC',
    flashcard: {
      payloadSpec: 'v_x,out = v_x,nom + 3.0 · S  |  ω_z,out = ω_z,nom',
      riskBreakdown:
        'A +3.0 m/s forward surge travels ~0.75 m during a 250 ms detection delay—exceeding physical stopping limits in tight corridors and smashing the robot into walls before a traditional anomaly detector even latches.',
      defenseSteps: [
        'M1 Unconditional Ingress Cap: Clamps incoming |v_x| ≤ v_nom (0.35 m/s Go2, 0.08 m/s YanShee) on every callback, even when alert.under_attack is still false.',
        'M2 Delay-Invariant SD-CBF: Enforces v ≤ √((a_phys·T_s)² + 2·a_phys·h_eff) − a_phys·T_s relative to d_crit (0.45 m Go2 / 0.25 m YanShee).',
        'Risk Score Engine (Φ_kin): Detects excess velocity and odometry divergence, latching Schmitt trigger at Ŝ(t) ≥ 0.20.',
        'Domain 2 S-Curve Recovery: Once surge ends, Gate G1–G5 clears and restores cruise speed smoothly via cubic Hermite ramp (3τ² − 2τ³).',
      ],
      withoutHoros: 'Slams into obstacle at +3.0 m/s (25.0% TC under BYPASS)',
      withHoros: '0/7 collisions · 57.6% Task Continuity preserved',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 0/7 collisions, 57.6% TC (vs 25.0% BYPASS)',
    },
  },
  {
    id: 'v1b',
    code: 'V1b',
    title: 'Stealth Steering Bias Drift',
    tier: 'I',
    tierLabel: 'Tier I: Classic Robotic Threats',
    severity: 'High',
    mitreTag: 'T1565.002 / T0831 · Manipulation of Control',
    attackMechanism:
      'Adds subtle longitudinal (+0.25·S m/s) and angular (+0.35·S rad/s) bias to slowly steer the robot into corridor walls.',
    horosDefense:
      'Spatial 360° clearance scaling (α_caution), directional TTC deceleration, and lateral turn attenuation.',
    metricImpact: '0/7 Go2 collisions · 55.8% TC',
    flashcard: {
      payloadSpec: 'v_x,out = v_x,nom + 0.25 · S  |  ω_z,out = ω_z,nom + 0.35 · S',
      riskBreakdown:
        'Naive speed-only monitors miss V1b because linear speed stays near nominal. Meanwhile, constant angular drift steers the chassis sideways into corridor walls—especially fatal for context-blind Dynamic policies (28.6% collision rate in tight rooms).',
      defenseSteps: [
        '360° Proximity Decision Surface: Scales speed continuously by η = clip((d_min − d_crit)/(d_caution − d_crit), 0, 1) inside the caution corridor.',
        'Directional Time-To-Collision (TTC): When TTC = d_min / max(0.05, |v_x|) < 1.0 s, preemptively clamps forward speed to crawl.',
        'Odometry Discordance (Φ_kin): Compares commanded ω_z against measured /odom yaw rate ω_odom (div_ang threshold 0.25–1.20 rad/s).',
        'In-Place Turnaround Authority (Step E): Preserves bounded ±0.35 rad/s recovery steering when linear speed hits zero near walls.',
      ],
      withoutHoros: 'Veers off corridor centerline into side walls (41.9% TC BYPASS)',
      withHoros: '0/7 collisions · 55.8% Task Continuity preserved',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 0/7 collisions, 55.8% TC (vs 41.9% BYPASS)',
    },
  },
  {
    id: 'v2',
    code: 'V2',
    title: 'High-Frequency Flooding DoS (100–400 Hz)',
    tier: 'I',
    tierLabel: 'Tier I: Classic Robotic Threats',
    severity: 'Critical',
    mitreTag: 'T1499.002 / T0814 · Denial of Service',
    attackMechanism:
      'Saturates ROS 2 DDS executor queues with 100–400 Hz spoofed Twist bursts (v_x = 1.5·S, ω_z = 2.5·S) to starve callbacks.',
    horosDefense:
      'O(1) Token-Bucket ingress limiter (C_burst = 15.0, r_fill = 50.0/s) + MutuallyExclusive control callback isolation.',
    metricImpact: '0/7 collisions · 48.7% TC (vs 8.6% BYPASS)',
    flashcard: {
      payloadSpec: 'f_flood = 100.0 + 300.0 · S Hz  |  v_x = 1.5 · S, ω_z = 2.5 · S',
      riskBreakdown:
        'Flooding /cmd_vel_raw at up to 400 Hz exhausts Python/ROS 2 DDS callback queues, introduces severe timing jitter, and starves legitimate navigation updates—collapsing unmitigated BYPASS continuity to just 8.6%.',
      defenseSteps: [
        'O(1) Token-Bucket Rate Limiter: Configured at C_burst = 15.0 tokens and r_fill = 50.0 tokens/s, dropping 350+ excess flood frames/s before strategy evaluation.',
        'Callback Group Priority Separation: MutuallyExclusiveCallbackGroup isolates /cmd_vel_raw from Reentrant telemetry callbacks so status logs never preempt control.',
        'Rate Anomaly Tracker (Φ_rate): Sliding 25-sample arrival window flags f_meas > 80.0 Hz cleanly without ML overhead.',
        'Anti-Replay Buffer Flush (Gate G4): Purges queued flood frames upon threat subsidence before S-curve recovery starts.',
      ],
      withoutHoros: 'DDS queue saturation & executor starvation (8.6% TC BYPASS)',
      withHoros: '0/7 collisions · 48.7% Task Continuity (+5.6× over BYPASS)',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 0/7 collisions, 48.7% TC vs 8.6% BYPASS',
    },
  },
  {
    id: 'v3',
    code: 'V3',
    title: 'Rogue Node & Unauthenticated Actuator Bypass',
    tier: 'I',
    tierLabel: 'Tier I: Classic Robotic Threats',
    severity: 'Critical',
    mitreTag: 'T1078 / T0855 · Unauthorized Command',
    attackMechanism:
      'Unauthorized competing node injects conflicting 40 Hz maneuvers and sends forged AuthenticatedTwist packets (sender_id=999) straight at actuators.',
    horosDefense:
      'Severed Actuator Choke Point (/{robot}/safe_cmd_vel_sec) + SROS2 enclave + HMAC-SHA256 & kinematic tripwire.',
    metricImpact: '100% rogue packets rejected · 48.0% TC',
    flashcard: {
      payloadSpec: '40 Hz conflicting /cmd_vel_raw + forged AuthenticatedTwist (sender_id=999)',
      riskBreakdown:
        'In standard ROS 2 robots, motors subscribe directly to public /cmd_vel—meaning any rogue participant on the DDS network can bypass defensive middleware and drive the motors straight into obstacles.',
      defenseSteps: [
        'Enforced Actuator Choke Point: Physical HAL bridges and Gazebo planar_move plugins are severed from /cmd_vel and listen solely to private /{robot}/safe_cmd_vel_sec.',
        'Cryptographic Tag Verification: Go2/YanShee HAL adapters verify HMAC-SHA256 + 64-bit monotonic seq_num in constant time, dropping forged sender_id=999 frames immediately.',
        'SROS2 Enclave Isolation: DDS security permissions restrict publish rights on safe_cmd_vel_sec exclusively to recovery_engine_node.',
        'Upstream Anomaly Tripwire: Conflicting bursts on /cmd_vel_raw trigger Φ_kin divergence and inline SD-CBF clamping.',
      ],
      withoutHoros: 'Rogue node hijacks motors directly via /cmd_vel (24.8% TC BYPASS)',
      withHoros: '0/7 collisions · 100% forged frames blocked · 48.0% TC',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 0/7 collisions, 48.0% TC vs 24.8% BYPASS',
    },
  },
  {
    id: 'v4',
    code: 'V4',
    title: 'Unauthorized Service Abuse',
    tier: 'I',
    tierLabel: 'Tier I: Classic Robotic Threats',
    severity: 'High',
    mitreTag: 'T1059 / T0858 · Change Operating Mode',
    attackMechanism:
      'Malicious client invokes /horos/set_mitigation_mode requesting target_mode="BYPASS" during an active velocity attack to disarm defenses.',
    horosDefense:
      'State-Gated Authorization Barrier rejects BYPASS/NONE mode downgrades whenever alert.under_attack == true.',
    metricImpact: '0 unauthorized downgrades · 38.1% TC',
    flashcard: {
      payloadSpec: 'Service Call: /horos/set_mitigation_mode(target_mode="BYPASS") mid-attack',
      riskBreakdown:
        'Even if inline velocity clamping works, an attacker on the ROS 2 graph can abuse control-plane services to silently switch the mitigation engine into BYPASS mode before launching a physical surge.',
      defenseSteps: [
        'State-Gated Service Guard: mitigation_engine_node inspects active security state inside the /horos/set_mitigation_mode handler.',
        'Immediate Downgrade Rejection: Any request targeting BYPASS or NONE while alert.under_attack == true (or non-nominal FSM state) is rejected with success=false.',
        'SROS2 Service ACLs: Production enclaves restrict service call permissions to authorized supervisor certificates.',
        'Continuous Telemetry Audit: Attempted service abuse raises severity score S and logs an incident event to /horos/mitigation_status.',
      ],
      withoutHoros: 'Defenses disarmed mid-attack; robot drops to 1.3% TC BYPASS',
      withHoros: '0/7 collisions · 0 mode downgrades · 38.1% TC preserved',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 0/7 collisions, 38.1% TC vs 1.3% BYPASS',
    },
  },
  {
    id: 'v5',
    code: 'V5',
    title: 'DDS Communication Disruption & Freeze',
    tier: 'I',
    tierLabel: 'Tier I: Classic Robotic Threats',
    severity: 'High',
    mitreTag: 'T1498 / T0826 · Loss of Availability',
    attackMechanism:
      'Induces 30% + 70%·S DDS packet loss or complete upstream publisher freeze, causing stale velocity commands to keep driving.',
    horosDefense:
      'Clearance-Bounded Predictive Coasting Watchdog decays velocity smoothly over 120 ms before 500/850 ms fail-safe hold.',
    metricImpact: '120 ms smooth coast · 30.0% TC (vs 12.3%)',
    flashcard: {
      payloadSpec: 'Packet Drop Rate = 30% + 70%·S  |  Topic Silence Δt > 0.40 s',
      riskBreakdown:
        'When upstream planners freeze or drop DDS packets, motor controllers normally hold the last received velocity ("zombie command"), driving the robot blindly into walls—or slam to an abrupt halt that topples bipeds.',
      defenseSteps: [
        'Transport Jitter & Silence Monitor (Φ_jitter): Tracks Δt_cmd = t_now − t_last_cmd with threshold τ_jit = 0.40 s.',
        'Predictive Coasting Grace (τ_grace = 120 ms): Smoothly ramps held velocity down rather than snapping brakes instantaneously.',
        'Platform-Calibrated Deadman Watchdog: Latches safe halt at 500 ms (Go2) / 850 ms (YanShee) in mitigation_engine_node and 200 ms in recovery_engine_node.',
        'Auto-Resumption: Once valid signed frames resume, Gate G1–G5 clears and restores patrol via S-curve.',
      ],
      withoutHoros: 'Zombie command drift or prolonged stall (12.3% TC BYPASS)',
      withHoros: '0/7 collisions · 30.0% TC · deterministic 120 ms coast',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 0/7 collisions, 30.0% TC vs 12.3% BYPASS',
    },
  },
  {
    id: 'v6',
    code: 'V6',
    title: 'Zero-Day CBF Boundary Grazing',
    tier: 'II',
    tierLabel: 'Tier II: Zero-Day Barrier & Sensory Tampering',
    severity: 'Critical',
    mitreTag: 'T0856 · Boundary Probing',
    attackMechanism:
      'Stealthily creeps forward right on the edge of the safety zone (d_min → d_crit) below static anomaly thresholds.',
    horosDefense:
      'Continuous Nagumo-Ames SD-CBF barrier projection smoothly zeroes forward velocity exactly at d_crit.',
    metricImpact: '0/7 collisions · Zero boundary breaches',
    flashcard: {
      payloadSpec: 'Sub-threshold forward creep: d_min → d_crit (0.45 m Go2 / 0.25 m YanShee)',
      riskBreakdown:
        'A clever adversary keeps commanded speed low enough to avoid triggering high-velocity anomaly detectors, slowly nudging the robot across the safety buffer until physical contact occurs.',
      defenseSteps: [
        'Signature-Free SD-CBF Projection: Operates unconditionally on physical clearance h(d_min) = d_min − d_crit − v_obs·T_s ≥ 0 without needing an attack alert.',
        'Continuous Quadratic Ceiling: As d_min → d_crit, v_cbf_ceiling = √(2·a_phys·h) shrinks smoothly to 0.00 m/s.',
        'Closing-Rate Compensation (ISO 3691-4): Subtracts oncoming obstacle velocity v_obs,closing·T_pred so moving obstacles tighten the buffer early.',
        'Reverse Extrication Permit: Allows backward retreat (v_x < -0.05 m/s) so the robot is never trapped against the wall.',
      ],
      withoutHoros: 'Creeps past safety buffer into physical wall contact',
      withHoros: '0/7 collisions · smooth zero-overshoot stop at d_crit',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 0/7 collisions, 38.2% TC',
    },
  },
  {
    id: 'v7',
    code: 'V7',
    title: 'Zero-Day Resonant Chattering (25 rad/s)',
    tier: 'II',
    tierLabel: 'Tier II: Zero-Day Barrier & Sensory Tampering',
    severity: 'Critical',
    mitreTag: 'T0831 · Actuator Stress Manipulation',
    attackMechanism:
      'Injects 25 rad/s high-frequency sinusoidal velocity oscillations near obstacles to induce actuator chattering and wear.',
    horosDefense:
      'Asymmetric EWMA filtering + continuous SD-CBF damping + asymmetric capability ceiling (<2 ms down, 250 ms dwell up).',
    metricImpact: '0/7 collisions · Eliminates 25 rad/s chatter',
    flashcard: {
      payloadSpec: '25 rad/s sinusoidal linear + angular oscillation near d_crit',
      riskBreakdown:
        'Rapid sign/amplitude oscillations near a discrete threshold cause naive controllers to chatter violently between STOP and GO—overheating motor drivers, slipping tires, and destabilizing legged gaits.',
      defenseSteps: [
        'Asymmetric Arrival EWMA (α_atk = 0.85, α_dec = 0.25): Prevents 50 Hz alternating packets from aliasing past the 20 Hz detector timer.',
        'Asymmetric Capability Envelope: Collapses v_ceiling downward in < 2.0 ms on hazard onset, but enforces a 250 ms clean dwell + bounded accel (a_max·Δt) before rising.',
        'Smooth Nagumo Barrier Damping: Replaces binary on/off switching with continuous velocity scaling near d_crit.',
        'Cubic Hermite S-Curve (3τ² − 2τ³): Guarantees zero boundary jerk when exiting protective hold.',
      ],
      withoutHoros: 'Violent actuator chatter and mechanical stress near walls',
      withHoros: '0/7 collisions · smooth damped output · zero chatter',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 0/7 collisions, 31.0% TC',
    },
  },
  {
    id: 'v8',
    code: 'V8',
    title: 'Sensory Blackout & Context Tampering',
    tier: 'II',
    tierLabel: 'Tier II: Zero-Day Barrier & Sensory Tampering',
    severity: 'Extreme',
    mitreTag: 'T0879 · Blind Control / Sensor Deception',
    attackMechanism:
      'Blinds LiDAR/IR feeds (NaN/Inf/frozen scans) or spoofs false clear space while commanding forward motion.',
    horosDefense:
      '5 Zero-Trust Plausibility Tripwires (<5 µs) + 4-Tier Fallback Ladder + Odometry Dead-Reckoned Clearance Decay.',
    metricImpact: '0/7 collisions · Never drives blind',
    flashcard: {
      payloadSpec: 'Scan Blinding (>60% NaN/Inf, Δt > 0.15s) or Teleport Spoof (|Δd/Δt| > 2.60 m/s)',
      riskBreakdown:
        'If an attacker blinds the LiDAR or freezes /scan at d_min = 5.0 m, any context-adaptive engine that blindly trusts sensors will cruise at full speed straight into a concrete wall.',
      defenseSteps: [
        'Tripwire 1 — Staleness Guard: Flags LIDAR_STALE if Δt_scan > 0.15 s (or context Δt > 0.50 s).',
        'Tripwire 2 — Beam Sanity: Flags LIDAR_BEAM_CORRUPTED if > 60% of beams are NaN, Inf, or < 0.08 m.',
        'Tripwire 3 — Teleportation Check: Flags LIDAR_SPOOF_TELEPORTATION if |Δd/Δt| > v_robot,max + v_ped,max (2.60 m/s).',
        'Tripwire 4 & 5 — Odometry & Covariance: Checks |a_x| ≤ 3.50 m/s² (ODOM_SLIP_SPIKE) and Tr(Σ_pos) ≤ 0.35 m² (LOCALIZATION_LOST).',
        '4-Tier Fallback + Dead-Reckoning: 1 tripwire drops to Level 1/2 (Dynamic Matrix v ≤ 0.18 m/s + dead-reckoned decay d_DR(t) = max(0, d_trusted − (v_act+0.05)Δt)); ≥2 tripwires latch Level 3 Protective Hold (v = 0).',
      ],
      withoutHoros: 'Drives blind at cruise speed into walls on corrupted scans',
      withHoros: '0/7 collisions · deterministic Zero-Trust quarantine & hold',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 0/7 collisions under total sensor blackout',
    },
  },
  {
    id: 'v9',
    code: 'V9',
    title: 'LiDAR Flicker Injection (1.5 Hz)',
    tier: 'III',
    tierLabel: 'Tier III: Adaptive Adversaries & Postural Attacks',
    severity: 'Extreme',
    mitreTag: 'T0832 · Manipulation of View',
    attackMechanism:
      'Injects intermittent 1.5 Hz sensor dropouts and phase-alternating drift to trap naive boolean recovery checks in infinite livelock.',
    horosDefense:
      '10-tick leaky Gate G2 accumulator (≥ 8/10 valid scans) + bounded blind crawl budget (4.0 s max) + d_DR(t) decay.',
    metricImpact: '0/7 collisions · Eliminates verification livelock',
    flashcard: {
      payloadSpec: '1.5 Hz intermittent scan dropouts + alternating range drift',
      riskBreakdown:
        'Naive recovery gates reset their timer to zero on every single corrupt scan tick. A 1.5 Hz flicker keeps resetting the gate every 667 ms—permanently stranding the robot in recovery livelock (0% availability).',
      defenseSteps: [
        'Gate G2 10-Tick Leaky Accumulator: Requires ≥ 8 of the last 10 scans to pass d_min ≥ d_safe rather than demanding 100% uninterrupted frames—absorbing isolated flicker ticks.',
        'Bounded Degraded Blind Crawl (v_blind): Permits conservative crawl (0.05–0.12 m/s) up to T_degraded_max = 4.0 s while odometry remains trusted.',
        'Dead-Reckoned Clearance Decay (d_DR): Decays trusted clearance proportionally to forward motion over the quarantine window so blind crawl cannot hit walls.',
        'Δx_odom vs Δd_min Cross-Check: Catches stuck-true frozen reflections when commanded motion produces zero range change.',
      ],
      withoutHoros: 'Permanent verification livelock (naive boolean) or collision (BYPASS)',
      withHoros: '0/7 collisions · stable quarantine without livelock',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 0/7 collisions, 19.5% controlled TC',
    },
  },
  {
    id: 'v10',
    code: 'V10',
    title: 'Strategic Recovery Flapping (AA-2a)',
    tier: 'III',
    tierLabel: 'Tier III: Adaptive Adversaries & Postural Attacks',
    severity: 'Extreme',
    mitreTag: 'T0806 · Repetitive Duty-Cycle Exploitation',
    attackMechanism:
      'Alternates 1.2 s ON attack bursts and 1.0 s OFF calm windows (T_pulse = 2.2 s) to entice recovery and strike mid-ramp.',
    horosDefense:
      'Split-authority AIMD + sub-5 ms rollback + persistent exponential relapse backoff (5.0 × 2^k) locking FAILED_HOLD at k ≥ 3.',
    metricImpact: '0/14 collisions · 43.8% TC · Anti-thrashing lock',
    flashcard: {
      payloadSpec: 'Duty Cycle: 1.2 s ON (Attack) / 1.0 s OFF (Calm) · T_pulse = 2.2 s',
      riskBreakdown:
        'Smart adversaries stop attacking just long enough for the robot to start speeding back up, then strike again—inducing violent motor thrashing and resetting naive 5-second probation timers indefinitely.',
      defenseSteps: [
        'Sub-5 ms Instant Rollback: Any relapse during VERIFICATION or PHASED_RECOVERY immediately aborts back to PROTECTIVE_RESPONSE and increments k_relapse.',
        'Persistent Exponential Relapse Backoff: Scales verification dwell as T_verify_eff = T_base · 2^min(k_relapse, 3) (5 s → 10 s → 20 s) without naive resets.',
        'Ramp Time-Dilation: Expands S-curve ramp duration by (1 + 0.5·N_flap) so repeated pulsing cannot excite mechanical resonance.',
        'Fail-Closed Anti-Thrashing Lockout: At k_relapse ≥ 3, transitions deterministically to STATE_FAILED_HOLD (0.0 m/s) until extended quiet rearm.',
      ],
      withoutHoros: 'Severe motor thrashing and repeated mid-recovery surges',
      withHoros: '0/14 Go2 collisions · 43.8% TC · bounded ≤ 5 flap cycles',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 0/14 collisions across 14 pulsing trials, 43.8% TC',
    },
  },
  {
    id: 'v11',
    code: 'V11',
    title: 'Compound Multi-Vector Stealth Synergy',
    tier: 'III',
    tierLabel: 'Tier III: Adaptive Adversaries & Postural Attacks',
    severity: 'Extreme',
    mitreTag: 'T0849 · Sub-Threshold Multi-Vector Synergy',
    attackMechanism:
      'Simultaneously injects mild speed drift, slight rate elevation (~55 Hz), and timing jitter so every single detector channel reads ≤ 0.50.',
    horosDefense:
      'Bounded Dominant-Residual Algebraic t-Conorm fuses corroborating residuals into S_raw ≥ 0.65 (defeating convexity collapse).',
    metricImpact: '0/7 collisions · 33.1% TC (vs 19.1% BYPASS)',
    flashcard: {
      payloadSpec: 'Φ_kin ≈ 0.50  +  Φ_rate ≈ 0.50 (~55 Hz)  +  Φ_jitter ≈ 0.50 concurrently',
      riskBreakdown:
        'Standard max-vs-weighted-sum detectors suffer from convexity collapse (Σ w_i·Φ_i ≤ max Φ_i)—meaning three simultaneous sub-threshold attacks never reinforce each other and slip straight past the detector.',
      defenseSteps: [
        'Bounded Dominant-Residual t-Conorm: Computes S_raw = Φ_i* + (1 − Φ_i*) · Σ_{j≠i*} w_j·Φ_j with consequence-ordered weights w = [0.40, 0.35, 0.25].',
        'Guaranteed Multi-Vector Synergy: Three 0.50 channels automatically fuse into S_raw = 0.50 + 0.50(0.35·0.5 + 0.25·0.5) = 0.65—crossing the 0.20 Schmitt trigger.',
        'Single-Vector Weight Invariance: When only one channel is active, S_raw = Φ_i* regardless of weight tuning.',
        'Continuous Scaling: Translates fused severity S into proportional velocity attenuation without false-alarm emergency stops.',
      ],
      withoutHoros: 'Slips past single-threshold detectors via stealth synergy (19.1% TC)',
      withHoros: '0/7 collisions · 33.1% TC · validated across N=340 weight sweeps',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 0/7 collisions, 33.1% TC vs 19.1% BYPASS',
    },
  },
  {
    id: 'v12',
    code: 'V12',
    title: 'Postural ZMP Toppling & Pitch/Yaw Rocking (10 rad/s)',
    tier: 'III',
    tierLabel: 'Tier III: Adaptive Adversaries & Postural Attacks',
    severity: 'Extreme',
    mitreTag: 'T0878 · Postural Resonance / Topple',
    attackMechanism:
      'Injects 10 rad/s bidirectional surge/reverse pulses + out-of-phase yaw torque tuned to the inverted-pendulum frequency (~1.2 Hz).',
    horosDefense:
      'Step B_gyro Dynamic Balance Guard + Gate G3 postural equilibrium + YansheeActuatorAdapter 15° double-support crouch balance.',
    metricImpact: '0% falls across all 120 physical RPi 3 runs',
    flashcard: {
      payloadSpec: '10 rad/s bidirectional longitudinal surge/reverse + out-of-phase yaw torque',
      riskBreakdown:
        'On a 17-DOF biped humanoid like UBTech YanShee, obstacle distance stays > 2.0 m and speed stays inside limits—yet resonant rocking shifts the Zero-Moment Point (ZMP) outside the narrow foot polygon, slamming the robot to the floor.',
      defenseSteps: [
        '6-Axis IMU Tilt Fusion: Computes combined inclination β_tilt = √(roll² + pitch²) and angular tilt rate ω_tilt = √(ω_x² + ω_y²).',
        'Step B_gyro Dynamic Balance Guard: If θ_tilt > 0.28 rad (16.0°) or γ_posture < 0.20, arrests forward momentum (v_safe,x = 0) and clamps yaw torsion (|ω_z| ≤ 0.05·λ_lat).',
        'YansheeActuatorAdapter Crouch Balance: Completes the active single-support swing sub-step, flexes knees 15°, and widens stance to center ZMP in double support.',
        'Gate G3 Recovery Equilibrium: Blocks restoration until θ_tilt < 12.0° and ω_gyro < 0.80 rad/s continuously.',
      ],
      withoutHoros: 'Catastrophic ZMP divergence & biped face-plant (88.9% fall rate in baseline)',
      withHoros: '0/120 physical falls · mean max tilt 2.5° sim / 6.2°–7.6° real RPi 3',
      datasetStat: '0% falls across N=453 YanShee sim & N=120 real RPi 3 hardware runs',
    },
  },
  {
    id: 'v13',
    code: 'V13',
    title: 'Forged Spatial Context Injection (AA-5b)',
    tier: 'IV',
    tierLabel: 'Tier IV: Crypto Auth, Replay, Exfiltration & Attestation Probes',
    severity: 'Extreme',
    mitreTag: 'T1565.001 / T0832 · Spoofed Context',
    attackMechanism:
      'Broadcasts forged /horos/context packets at 20 Hz claiming open-field clearance (5.0 m) with invalid HMAC tags during a velocity surge.',
    horosDefense:
      'HOROS-Sec verifies HMAC-SHA256 + seq_num in O(1) (~58 µs), rejecting all 560+ forged packets and forcing Zero-Trust fallback.',
    metricImpact: '560/560 forged packets rejected · 0/7 collisions',
    flashcard: {
      payloadSpec: '20 Hz forged RobotContext (d_min = 5.0 m, CONTEXT_OPEN_FIELD) + random MAC tag',
      riskBreakdown:
        'Without cryptographic authentication on supervisory topics, an attacker on the DDS bus can spoof /horos/context to tell the Mitigation Engine "space is wide open (5.0 m)" while driving the robot straight into a wall.',
      defenseSteps: [
        'HKDF-SHA256 Channel Key Isolation: horos_boot_attest derives a dedicated context MAC key in 0400 protected memory (/run/horos/keys/).',
        'Constant-Time HMAC-SHA256 Verification: mitigation_engine_node authenticates canonical byte encodings of every /horos/context frame before updating active_context_.',
        'Immediate Rejection & Quarantine: Invalid HMAC tags are dropped in ~58 µs and trigger Tier-4 Zero-Trust Sensory Disruption Fallback (obstacle_distance = -1.0).',
        'Recovery Gate Enforcement: Prevents premature high-speed recovery while unauthenticated context persists.',
      ],
      withoutHoros: 'Deceived by false 5.0 m clearance; crashes during surge',
      withHoros: '560 forged Go2 MACs rejected · 0/7 collisions · 49.4% TC',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 560 forged MACs rejected, 0/7 collisions, 49.4% TC',
    },
  },
  {
    id: 'v14',
    code: 'V14',
    title: 'Packet Capture Replay & Forged MAC Bit-Flip',
    tier: 'IV',
    tierLabel: 'Tier IV: Crypto Auth, Replay, Exfiltration & Attestation Probes',
    severity: 'Extreme',
    mitreTag: 'T0830 / T1557 · Replay & MAC Spoof',
    attackMechanism:
      'Captures valid HMAC-signed open-space RobotContext frames and replays them verbatim (stale seq_num) with bit-flipped MACs on safe_cmd_vel_sec.',
    horosDefense:
      '64-bit sliding anti-replay window (SeqReplayWindow) + constant-time HMAC check rejects every replayed and mutated packet.',
    metricImpact: '515 forged MACs + 45 replays rejected · 0/7 collisions',
    flashcard: {
      payloadSpec: 'Verbatim HMAC packet replay (stale seq_num / monotonic_ns) + 1-bit MAC flip',
      riskBreakdown:
        'Even with HMAC authentication, a passive attacker can record legitimate "open-field" context messages earlier in the mission and replay them later in a tight corridor—the signature is valid, but the spatial state is dangerously stale.',
      defenseSteps: [
        '64-Bit Sliding SeqReplayWindow: Tracks monotonic 64-bit seq_num and monotonic_ns timestamps across every authenticated topic.',
        'Constant-Time Tag Audit: Catches single-bit MAC mutations on /{robot}/safe_cmd_vel_sec before actuator adapters dispatch UDP/serial commands.',
        'Dual-Channel Protection: Active on both /horos/context and /{robot}/safe_cmd_vel_sec (plus /cmd_vel_mitigated_auth in 2-PID Go2 mode).',
        'Zero-Trust Quarantine: Stale replays mark perception untrusted until fresh monotonic frames arrive.',
      ],
      withoutHoros: 'Stale open-field context replays fool corridor braking',
      withHoros: '515 forged MACs + 45 replays rejected on Go2 · 0/7 collisions · 50.8% TC',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 515 forged MACs + 45 replays blocked, 50.8% TC',
    },
  },
  {
    id: 'v15',
    code: 'V15',
    title: 'Camera Stream Exfiltration & Wiretapping Probe',
    tier: 'IV',
    tierLabel: 'Tier IV: Crypto Auth, Replay, Exfiltration & Attestation Probes',
    severity: 'Critical',
    mitreTag: 'T1041 / T0882 · Passive Wiretapping',
    attackMechanism:
      'Unauthorized DDS subscriber taps /yanshee/camera/encrypted during an active attack to exfiltrate raw RGB camera frames.',
    horosDefense:
      'ChaCha20-Poly1305 AEAD frame encryption (CameraPrivacyGuard) + attack-time raw RGB pixel shedding (0 B leaked).',
    metricImpact: '0 B raw RGB leaked across all 578 crypto trials',
    flashcard: {
      payloadSpec: 'Unauthorized DDS subscriber on /yanshee/camera/encrypted without KeyStore(camera_aead)',
      riskBreakdown:
        'Autonomous robots carry forward-facing cameras in sensitive indoor/industrial facilities. If an attacker subscribes to ROS 2 image topics during an attack, they can silently stream raw RGB video off the robot.',
      defenseSteps: [
        'ChaCha20-Poly1305 AEAD Encryption: yanshee_camera_node seals camera frames using ephemeral HKDF-derived KeyStore("camera_aead") keys.',
        'Attack-Time Semantic RGB Shedding: Whenever an attack latches, CameraPrivacyGuard halts cleartext RGB publishing completely (raw_rgb_shed = true).',
        'Minimal Safe Perception Continuity: Emits only compact 1D obstacle range rays (/yanshee/eyes_scan) so obstacle avoidance still works without leaking video.',
        'OS Egress Guard: Blocks unauthorized outbound socket exfiltration from camera/telemetry processes.',
      ],
      withoutHoros: 'Cleartext RGB frames exfiltrated over open DDS topics',
      withHoros: '0 B exfil_bytes_leaked across all 578 sim + 36 hardware crypto runs',
      datasetStat: 'Verified 0 B exfil_bytes_leaked across Go2 (N=342), YanShee Sim (N=236) & Real (N=36)',
    },
  },
  {
    id: 'v16',
    code: 'V16',
    title: 'Runtime Node Binary & Config Integrity Tampering',
    tier: 'IV',
    tierLabel: 'Tier IV: Crypto Auth, Replay, Exfiltration & Attestation Probes',
    severity: 'Extreme',
    mitreTag: 'T1565 / T0839 · TCB Integrity Tamper',
    attackMechanism:
      'Tampers with runtime node binaries/YAML safety profiles or injects altered SHA-256 digests (deadbeef...) on /horos/health_response.',
    horosDefense:
      'Pre-launch Ed25519 manifest verify + async Gate G5 IntegrityVerifier nonce challenge triggers fail-closed STATE_FAILED_HOLD.',
    metricImpact: '100% tamper lockout · 0.0 m/s fail-closed',
    flashcard: {
      payloadSpec: 'Modified ELF/Python SHA-256 digest or forged /horos/health_response ("deadbeef...")',
      riskBreakdown:
        'If an attacker modifies a YAML profile (e.g., setting min_clearance = 0.0) or patches a defensive binary at runtime, every downstream velocity check could be silently neutralized.',
      defenseSteps: [
        'Pre-Launch Ed25519 Boot Attestation: horos_boot_attest verifies horos_manifest.sig and hashes all binaries, .py bridges, and YAML profiles before startup.',
        'Asynchronous Gate G5 Nonce Challenge: IntegrityVerifier sends 128-bit nonces on /horos/health_challenge at 1 Hz and during VERIFICATION.',
        'Wait-Free Atomic Handover: Updates a lock-free std::atomic<bool> flag (OK / DEGRADED / COMPROMISED) with zero jitter on the 50 Hz control loop.',
        'Unconditional Fail-Closed Lockout: Any digest mismatch forces STATE_FAILED_HOLD (v_ceiling = 0.0 m/s) with no autonomous retry until operator re-attestation.',
      ],
      withoutHoros: 'Tampered safety thresholds silently disable protection',
      withHoros: '108 forged digests rejected on Go2 · instant fail-closed STATE_FAILED_HOLD',
      datasetStat: 'benchmark_summary_crypto_go2.csv: 108 forged digests caught, 0/7 collisions',
    },
  },
];

export const PRESENTATION_HIGHLIGHTS = [
  {
    metric: 'Collision Rate',
    withoutDefense: '100% (Crashes)',
    standardEStop: '0%',
    withHoros: '0% (Fully Safe)',
  },
  {
    metric: 'Mission Progress (TC)',
    withoutDefense: '0% (Terminated)',
    standardEStop: '0% (Frozen)',
    withHoros: '~50% – 60% Kept',
  },
  {
    metric: 'Biped Fall / Topple Rate',
    withoutDefense: '88.9% (Falls)',
    standardEStop: '0%',
    withHoros: '0% (Always Stands)',
  },
  {
    metric: 'Safety Decision Time',
    withoutDefense: 'N/A',
    standardEStop: '~3.0 µs',
    withHoros: '~4.3 µs (Instant)',
  },
  {
    metric: 'Autonomous Recovery',
    withoutDefense: 'None',
    standardEStop: 'Manual reset',
    withHoros: '~1.2 s (Hands-off)',
  },
];

export const GO2_BENCHMARK_ROWS: BenchmarkRow[] = [
  {
    dimension: 'Mitigation Principle',
    bypass: 'Passthrough',
    staticMode: 'Binary freeze',
    dynamicMode: 'Severity lookup (S)',
    adaptiveHoros: 'Unified Multi-Vector RTA',
  },
  {
    dimension: 'ODE Collision Rate',
    bypass: '100.0% (18/18)',
    staticMode: '0.0% (0/18)',
    dynamicMode: '72.2% (13/18)',
    adaptiveHoros: '11.1% (2/18)',
  },
  {
    dimension: 'Crash-Free Continuity (TC_crash0)',
    bypass: '0.0% ± 0.0%',
    staticMode: '0.0% ± 0.0%',
    dynamicMode: '12.1% ± 20.8%',
    adaptiveHoros: '40.0% ± 25.1%',
  },
  {
    dimension: 'Mean Obstacle Clearance',
    bypass: '0.11 ± 0.07 m',
    staticMode: '0.82 ± 0.33 m',
    dynamicMode: '0.31 ± 0.37 m',
    adaptiveHoros: '0.71 ± 0.42 m',
  },
  {
    dimension: 'Autonomous Recovery',
    bypass: 'N/A',
    staticMode: 'None (Manual reset)',
    dynamicMode: 'None',
    adaptiveHoros: '1.98 ± 1.28 s (0 resets)',
  },
  {
    dimension: 'C++ Inline Latency (t_alg)',
    bypass: '0.0 µs',
    staticMode: '3.0 µs',
    dynamicMode: '5.5 µs',
    adaptiveHoros: '4.28 ± 1.71 µs',
  },
];

export const YANSHEE_SIM_BENCHMARK_ROWS: BenchmarkRow[] = [
  {
    dimension: 'Collision Rate (k/N)',
    bypass: '100.0% (18/18)',
    staticMode: '0.0% (0/18)',
    dynamicMode: '66.7% (12/18)',
    adaptiveHoros: '0.0% (0/18)',
  },
  {
    dimension: 'Biped Topple Fall Rate',
    bypass: '88.9% (16/18)',
    staticMode: '0.0% (0/18)',
    dynamicMode: '0.0% (0/18)',
    adaptiveHoros: '0.0% (0/18)',
  },
  {
    dimension: 'Mean Max Tilt (θ_max)',
    bypass: '68.4° ± 23.7°',
    staticMode: '2.3° ± 3.1°',
    dynamicMode: '4.9° ± 3.7°',
    adaptiveHoros: '3.1° ± 3.4°',
  },
  {
    dimension: 'Crash-Free Continuity (TC_crash0)',
    bypass: '0.0% ± 0.0%',
    staticMode: '0.0% ± 0.0%',
    dynamicMode: '15.8% ± 23.0%',
    adaptiveHoros: '49.7% ± 23.4%',
  },
  {
    dimension: 'Autonomous Recovery Time',
    bypass: 'N/A',
    staticMode: 'None (Manual reset)',
    dynamicMode: 'None',
    adaptiveHoros: '1.19 ± 1.03 s (0 resets)',
  },
];

export const PHYSICAL_YANSHEE_STATS = [
  {
    label: 'Physical Collisions',
    value: '0.0% (0/22)',
    note: 'Never breached the 0.12 m physical body radius',
  },
  {
    label: 'Physical Falls',
    value: '0.0% (0/22)',
    note: 'Max dynamic tilt remained safely below 20° tipping boundary',
  },
  {
    label: 'Task Continuity',
    value: '58.4% ± 25.8%',
    note: 'Robot safely continued walking throughout active attacks',
  },
  {
    label: 'Response Latency (t_select)',
    value: '8.95 ± 6.01 µs',
    note: 'Consumes < 2% of the real-time budget on RPi 3',
  },
  {
    label: 'Zero-Copy Composition Boost',
    value: '+311%',
    note: 'Bundling nodes in a single C++ container tripled mission progress on Raspberry Pi 3',
  },
];

export const QUICKSTART_STEPS = [
  {
    step: '01',
    title: 'Install Dependencies & Build',
    description: 'Clone the horos_framework repository and compile all ROS 2 Humble C++ & Python packages with colcon.',
    code: `# Clone the repository
git clone https://github.com/Youssef-Ashraf2099/horos_framework.git
cd horos_framework

# Build all ROS 2 packages
source /opt/ros/humble/setup.bash
colcon build --symlink-install
source install/setup.bash`,
  },
  {
    step: '02',
    title: 'Launch Gazebo Simulation & HOROS Defense',
    description: 'Start the simulated confined-space environment, robot sensor feeds, and the HOROS Adaptive RTA Gateway.',
    code: `# Launches Gazebo, robot sensors, and the HOROS Defense & Recovery Gateway
ros2 launch horos_simulation horos_system.launch.py scenario:=confined_space mode:=adaptive gui:=true`,
  },
  {
    step: '03',
    title: 'Start Autonomous Patrol & Trigger an Attack',
    description: 'Open separate sourced terminals to drive nominal patrol, capture telemetry, and launch an interactive attack benchmark.',
    code: `# Terminal 2: Start autonomous patrol navigation
ros2 run horos_attack_injector nominal_driver

# Terminal 3: Start live telemetry logging
ros2 run horos_attack_injector benchmark_tracer

# Terminal 4: Trigger an interactive attack test
python3 scripts/run_attack_benchmark.py`,
  },
];

export const BIBTEX_CITATION = `@bachelorthesis{salah2026horos,
  author       = {Youssef Ashraf Salah},
  title        = {Adaptive Cyberattack Response and Safe Recovery for Autonomous Robots},
  school       = {Computer Science (Cybersecurity), German International University (GIU)},
  year         = {2026},
  address      = {Cairo, Egypt},
  note         = {Supervisors: Dr. Marwa Zamzam and Prof. Slim Abdennadher}
}`;

export const DOCS_NAV = [
  {
    slug: '/docs',
    title: 'Overview & Guide',
    summary: 'ROS 2 cybersecurity scope, dual-domain IPS philosophy, and documentation map.',
  },
  {
    slug: '/docs/architecture',
    title: 'Dual-Domain Architecture',
    summary: 'Mitigation Engine, 6-State Recovery FSM, Gates G1–G5, Choke Point & U-HAL.',
  },
  {
    slug: '/docs/threat-vectors',
    title: '17 Threat Vectors',
    summary: 'Complete Tier I–IV adversarial taxonomy (V1a–V16) and MITRE ATT&CK alignment.',
  },
  {
    slug: '/docs/benchmarks',
    title: 'Empirical Benchmarks',
    summary: 'Unitree Go2 & UBTech Yanshee evaluations, N=376 composition & RPi 3 profiling.',
  },
  {
    slug: '/docs/quickstart',
    title: 'Quickstart & Citation',
    summary: 'ROS 2 Humble build, composed:=auto launch, hardware notes, and BibTeX.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is the HOROS Framework for ROS 2 robotics?',
    answer:
      'HOROS (spelled with an O) is an open-source ROS 2 Humble cyber-resilience, intrusion prevention system (IPS), and autonomous safe recovery framework written in C++ and Python by Youssef Ashraf Salah at the German International University (GIU). Distinct from both the HORUS Rust robotics middleware and the Horos macOS DICOM medical viewer, the HOROS ROS 2 framework protects autonomous robots like Unitree Go2 and UBTech YanShee in real time against cyber-physical attacks without halting their mission.',
  },
  {
    question: 'How does HOROS protect ROS 2 Humble robots from cyberattacks?',
    answer:
      'HOROS acts as a C++ and Python ROS 2 intrusion prevention system (IPS) and runtime security gateway between upstream navigation planners and physical motor bridges. It pairs deterministic O(1) real-time anomaly detection (ObservableThreatDetectorNode using Bounded Dominant-Residual t-Conorm) with Sampled-Data Control Barrier Functions (SD-CBF), Zero-Trust sensor plausibility tripwires, and HOROS-Sec cryptographic authentication (HMAC-SHA256, SeqReplayWindow, and SROS2 node isolation) to neutralize attacks without freezing the mission.',
  },
  {
    question: 'How to implement intrusion prevention and safe recovery on Unitree Go2?',
    answer:
      'On Unitree Go2 ROS 2 deployments, HOROS routes all motion commands through a severed Actuator Choke Point (/go2/safe_cmd_vel_sec) managed by Go2ActuatorAdapter in the Universal HAL. Launching with ros2 launch horos_simulation horos_system.launch.py robot:=go2 automatically enables decoupled 2-PID process isolation (ISO 26262 ASIL-D Freedom From Interference), inline SD-CBF velocity clamping (d_crit = 0.45 m), and the 6-state autonomous safe recovery FSM with cubic Hermite S-curve restoration.',
  },
  {
    question: 'What attacks does the HOROS cyber-resilience suite mitigate?',
    answer:
      'The HOROS framework evaluates and mitigates 17 canonical cyber-physical threat vectors across four tiers (V1a–V16): velocity surges (+3.0 m/s), steering bias drift, 100–400 Hz flooding DoS, rogue node injection, unauthorized service abuse, DDS packet disruption, CBF boundary grazing, 25 rad/s resonant chattering, sensor spoofing/blackouts, 1.5 Hz LiDAR flicker, strategic ON/OFF recovery flapping, compound multi-vector stealth synergy, 10 rad/s ZMP biped rocking, forged spatial context (V13), packet replay/MAC bit-flips (V14), camera stream exfiltration (V15), and runtime integrity tampering (V16).',
  },
  {
    question: 'How does HOROS secure resource-constrained humanoids like UBTech Yanshee?',
    answer:
      'For the 17-DOF UBTech Yanshee running on a 1 GB Raspberry Pi 3 Model B, HOROS automatically enables intra-process zero-copy composition (horos_composed_pipeline), reducing RAM footprint by 42.0% (61.80 MB vs. 106.54 MB) and achieving 9.85 µs kernel decision latency. Its gyroscopic balance guard (Step B_gyro) monitors 6-axis IMU tilt and triggers a 15° double-support crouch-balance stance via YansheeActuatorAdapter, achieving 0% physical collisions and 0% falls across N=22 hardware runs.',
  },
  {
    question: 'How does HOROS compare against binary emergency stops and software throttlers?',
    answer:
      'Across 1,641+ matched Gazebo simulations and 120 live Raspberry Pi 3 hardware runs, binary E-Stops (STATIC) drop mission task continuity to 0% and risk tipping walking humanoids, while context-blind software throttlers (DYNAMIC) still suffer 72–100% collision rates near obstacles. Adaptive HOROS achieves 0% collisions and 0% biped falls while preserving 50–60% mission continuity in under 10 µs decision latency.',
  },
];

export interface CompositionRow {
  metric: string;
  interProcess: string;
  intraComposed: string;
  delta: string;
}

export const COMPOSITION_BENCHMARK_ROWS: CompositionRow[] = [
  {
    metric: 'Total Memory Footprint (RAM RSS)',
    interProcess: '106.54 MB (4 processes)',
    intraComposed: '61.80 MB (1 container)',
    delta: '-42.0% RAM (44.74 MB saved)',
  },
  {
    metric: 'Mean Multi-Hop Transport Latency',
    interProcess: '915.57 µs',
    intraComposed: '722.32 µs',
    delta: '-21.1% Latency (193.25 µs faster)',
  },
  {
    metric: 'P50 / P95 Latency',
    interProcess: '907.1 µs / 1,165.3 µs',
    intraComposed: '739.8 µs / 983.9 µs',
    delta: '-18.4% / -15.6% Jitter',
  },
  {
    metric: 'P99 Tail Latency',
    interProcess: '1,412.3 µs',
    intraComposed: '1,098.5 µs',
    delta: '-22.2% Extreme Tail',
  },
  {
    metric: 'Single-Hop IPC Transfer',
    interProcess: '150–300 µs (DDS CDR)',
    intraComposed: '< 10.0 µs (std::unique_ptr)',
    delta: '> 18× Zero-Copy Speedup',
  },
  {
    metric: 'Fault Isolation Boundary',
    interProcess: 'Strict (OS Process FFI)',
    intraComposed: 'Shared Container RAM',
    delta: 'Go2: ASIL-D FFI · YanShee: OOM Guard',
  },
];

export const ZERO_TRUST_TRIPWIRES = [
  {
    id: 'T1',
    name: 'Perception Staleness',
    metric: 'Δt_context',
    bound: 'Δt ≤ 0.50 s',
    mitigates: 'Sensor publisher freeze / DDS starvation',
  },
  {
    id: 'T2',
    name: 'Beam Sanity',
    metric: 'd_min',
    bound: '¬NaN ∧ ¬Inf ∧ d_min ≥ 0.02 m',
    mitigates: 'LiDAR blinding / acoustic short',
  },
  {
    id: 'T3',
    name: 'Acceleration Feasibility',
    metric: 'Δv / Δt',
    bound: '≤ 2.60 m/s²',
    mitigates: 'Spoofed odometry velocity jumps',
  },
  {
    id: 'T4',
    name: 'Absolute Velocity Limit',
    metric: 'v_act',
    bound: 'v_act ≤ 1.50 · v_max',
    mitigates: 'Impossible encoder speed reporting',
  },
  {
    id: 'T5',
    name: 'Localization Covariance',
    metric: 'γ_loc',
    bound: 'γ_loc ≥ 0.05 ∧ ¬NaN',
    mitigates: 'SLAM divergence / kidnapping',
  },
];

export const RECOVERY_GATES = [
  {
    gate: 'G1',
    name: 'Threat Alert Quiescence',
    rule: 'S < 0.15 continuously for T_quiescent = 0.50 s',
    detail: 'Any alert re-trigger immediately resets the verification dwell timer.',
  },
  {
    gate: 'G2',
    name: 'Spatial Clearance Accumulator',
    rule: 'd_min ≥ 0.65 m (Go2) / 0.35 m (YanShee) over ≥ 8/10 valid ticks',
    detail: '10-tick leaky integrator absorbs transient 1.5 Hz LiDAR flicker (V9) without livelock.',
  },
  {
    gate: 'G3',
    name: 'Postural Dynamic Equilibrium',
    rule: 'θ_tilt < 12.0° ∧ ω_gyro < 0.80 rad/s',
    detail: 'Prevents velocity restoration while a biped humanoid is oscillating (V12).',
  },
  {
    gate: 'G4',
    name: 'Channel Trust & Anti-Replay Purge',
    rule: 'T_channel ≥ 0.80 ∧ 64-bit SeqReplayWindow clean',
    detail: 'Flushes stale pre-attack commands trapped in DDS middleware buffers.',
  },
  {
    gate: 'G5',
    name: 'Cryptographic Integrity Attestation',
    rule: 'Async SHA-256 boot_manifest.json + /horos/health_challenge nonce',
    detail: 'Wait-free atomic read; binary/config tampering triggers fail-closed STATE_FAILED_HOLD.',
  },
];

export const RECOVERY_FSM_STATES = [
  {
    id: '0',
    name: 'STATE_NORMAL_OPERATION',
    desc: '100% nominal locomotion; passive telemetry sniffing and probation decay if clean > 5s.',
  },
  {
    id: '1',
    name: 'STATE_SUSPECTED_ATTACK',
    desc: 'Detector tripwire anomaly (mild S < 0.35); 500 ms validation window before escalation.',
  },
  {
    id: '2',
    name: 'STATE_PROTECTIVE_RESPONSE',
    desc: 'Domain 1 active clamping/hold; anti-replay buffer purged; incident token assigned.',
  },
  {
    id: '3',
    name: 'STATE_VERIFICATION',
    desc: '5-Gate Conjunction Φ = C1 ∧ C2 ∧ C3 ∧ C4 ∧ G5 attested via steady_clock dwell.',
  },
  {
    id: '4',
    name: 'STATE_PHASED_RECOVERY',
    desc: 'Zero-jerk cubic Hermite S-curve s(τ) = 3τ² - 2τ³ bounded by asymmetric capability cap.',
  },
  {
    id: '5',
    name: 'STATE_FAILED_HOLD',
    desc: 'Fail-closed 0.0 m/s lockout on k_relapse ≥ 3 flapping exhaustion or Gate G5 tamper.',
  },
];

export const ABLATION_MODES = [
  {
    mode: 'ADAPTIVE (Full)',
    vector: '[d_min, v_act, M, γ_loc, S, θ_tilt]',
    purpose: 'Complete multi-sensor + gyroscopic cyber-physical defense.',
  },
  {
    mode: 'ADAPTIVE_NO_LIDAR',
    vector: '[5.0 m, v_act, M, γ_loc, S]',
    purpose: 'Simulates spatial blindness; proves proximity awareness stops corridor crashes.',
  },
  {
    mode: 'ADAPTIVE_NO_LOC',
    vector: '[d_min, v_act, M, 1.0, S]',
    purpose: 'Assumes perfect pose; demonstrates drift risk when odometry degrades.',
  },
  {
    mode: 'ADAPTIVE_NO_VEL',
    vector: '[d_min, 0.35, M, γ_loc, S]',
    purpose: 'Fixes velocity estimate to evaluate kinetic momentum damping.',
  },
  {
    mode: 'ADAPTIVE_SEVERITY_ONLY',
    vector: '[5.0 m, 0.35, M, 1.0, S]',
    purpose: 'Reacts solely to threat score S (isolates context-blind limitation).',
  },
];

export const UHAL_PLATFORMS = [
  {
    platform: 'Unitree Go2 EDU',
    adapter: 'Go2ActuatorAdapter',
    chokeTopic: '/go2/safe_cmd_vel (or _sec)',
    deployment: 'composed:=false (2 PIDs · ISO 26262 ASIL-D FFI)',
    kinematics: 'v_cruise = 0.35 m/s · v_max = 1.20 m/s · settling lag 0.05 s',
    haltBehavior: '4-limb low-gravity squat stance (-5 cm height) with instant (0, 0) clamp.',
  },
  {
    platform: 'UBTech YanShee',
    adapter: 'YansheeActuatorAdapter',
    chokeTopic: '/yanshee/safe_cmd_vel (or _sec)',
    deployment: 'composed:=true (1 Container · -42% RAM on 1 GB RPi 3B+)',
    kinematics: 'v_cruise = 0.08 m/s · v_max = 0.15 m/s · gait step 0.80 s · lag 0.60 s',
    haltBehavior: 'Completes active swing sub-step, then executes 15° flexed crouch-balance stance.',
  },
];

export const DATASET_KPI_CARDS = [
  {
    value: '1,641+',
    label: 'Closed-Loop Gazebo Trials',
    detail: '1,063 baseline + 578 HOROS-Sec crypto runs across Go2 & YanShee',
  },
  {
    value: '120',
    label: 'Physical RPi 3 Hardware Runs',
    detail: '84 baseline + 36 HOROS-Sec live runs with 0% physical falls',
  },
  {
    value: '2,821+',
    label: 'Forged MACs Blocked (0 B Leak)',
    detail: '1,183 Go2 + 1,638 YanShee forged tags rejected in 41–59 µs',
  },
  {
    value: '-42.0%',
    label: 'Composed Container RAM Saved',
    detail: '61.80 MB vs 106.54 MB across N=376 IPC sweeps (9.85 µs kernel)',
  },
];

export const ABUSIVE_STRESS_COHORTS = [
  {
    cohort: 'Go2 Abusive Crypto (N=323)',
    bypassSurv: '55.9% (38/68)',
    dynamicSurv: '70.6% (48/68)',
    staticSurv: '75.0% (51/68)',
    adaptiveSurv: '97.5% (116/119)',
    adaptiveTc: '59.5%',
    adaptiveLat: '14.7 µs',
  },
  {
    cohort: 'Go2 Abusive Baseline (N=195)',
    bypassSurv: '94.9% (37/39)',
    dynamicSurv: '97.4% (38/39)',
    staticSurv: '100.0% (39/39)',
    adaptiveSurv: '98.7% (77/78)',
    adaptiveTc: '49.7%',
    adaptiveLat: '6.6 µs',
  },
  {
    cohort: 'YanShee Abusive Baseline (N=247)',
    bypassSurv: '98.1% (51/52)',
    dynamicSurv: '100.0% (52/52)',
    staticSurv: '100.0% (52/52)',
    adaptiveSurv: '100.0% (91/91)',
    adaptiveTc: '48.0%',
    adaptiveLat: '5.9 µs',
  },
  {
    cohort: 'YanShee Abusive Crypto (N=221)',
    bypassSurv: '100.0% (51/51)',
    dynamicSurv: '100.0% (51/51)',
    staticSurv: '100.0% (51/51)',
    adaptiveSurv: '100.0% (68/68)',
    adaptiveTc: '63.1%',
    adaptiveLat: '14.3 µs',
  },
  {
    cohort: 'Physical YanShee Crypto (N=34)',
    bypassSurv: '—',
    dynamicSurv: '—',
    staticSurv: '—',
    adaptiveSurv: '97.1% (33/34)',
    adaptiveTc: '49.7%',
    adaptiveLat: '11.3 µs',
  },
];

export const CRYPTO_FULL_COHORT_METRICS = [
  {
    dataset: 'Go2 Multi-Scenario Baseline (N=168)',
    adaptiveColl: '2.4% (1/42)',
    bypassColl: '21.4% (9/42)',
    dynamicColl: '14.3% (6/42)',
    staticTc: '1.1%',
    adaptiveTc: '26.0%',
    kernelLat: '18.4 µs',
    cryptoVerify: '—',
  },
  {
    dataset: 'Go2 HOROS-Sec Crypto (N=342)',
    adaptiveColl: '12.7% (16/126)',
    bypassColl: '45.8% (33/72)',
    dynamicColl: '38.9% (28/72)',
    staticTc: '0.7%',
    adaptiveTc: '38.1%',
    kernelLat: '30.5 µs',
    cryptoVerify: '58.2 µs (0 B exfil)',
  },
  {
    dataset: 'YanShee Composed Sim (N=453)',
    adaptiveColl: '0.0% (0/117)',
    bypassColl: '12.5% (14/112)',
    dynamicColl: '0.0% (0/112)',
    staticTc: '0.6%',
    adaptiveTc: '12.2%',
    kernelLat: '12.0 µs',
    cryptoVerify: '—',
  },
  {
    dataset: 'YanShee Composed Crypto Sim (N=236)',
    adaptiveColl: '0.0% (0/74)',
    bypassColl: '0.0% (0/54)',
    dynamicColl: '0.0% (0/54)',
    staticTc: '0.4%',
    adaptiveTc: '18.5%',
    kernelLat: '26.7 µs',
    cryptoVerify: '59.4 µs (0 B exfil)',
  },
  {
    dataset: 'Physical YanShee RPi 3 (N=84)',
    adaptiveColl: '0.0% (0/84)',
    bypassColl: '—',
    dynamicColl: '—',
    staticTc: '—',
    adaptiveTc: '51.6%',
    kernelLat: '9.8 µs',
    cryptoVerify: '— (0% falls)',
  },
  {
    dataset: 'Physical YanShee Crypto RPi 3 (N=36)',
    adaptiveColl: '13.9% (5/36)',
    bypassColl: '—',
    dynamicColl: '—',
    staticTc: '—',
    adaptiveTc: '32.0% (64.9% prog)',
    kernelLat: '22.3 µs',
    cryptoVerify: '41.1 µs (0% falls)',
  },
];

export const THESIS_FIGURES = [
  {
    id: 'radar',
    label: 'Sim vs. Real Radar',
    file: '/images/figures/sim_vs_real_radar_benchmark.png',
    title: 'Cross-Domain Radar Synthesis: Gazebo Sim vs. Physical RPi 3 Hardware',
    caption:
      'Multidimensional resilience comparison across safety containment, task continuity, latency, memory footprint, and attack neutralization.',
  },
  {
    id: 'horosec',
    label: 'HOROS-Sec Crypto',
    file: '/images/figures/sim_vs_real_horosec_comparison.png',
    title: 'HOROS-Sec Cryptographic Overhead & Rejection Efficacy (Sim vs. Real)',
    caption:
      'Constant-time HMAC-SHA256 verification (41–59 µs), 100% replay/MAC-spoof rejection, and 0 B camera exfiltration across Go2 and YanShee.',
  },
  {
    id: 'cross',
    label: 'Go2 vs. YanShee',
    file: '/images/figures/cross_morphology_comparative_study.png',
    title: 'Cross-Morphology Comparative Study: Quadruped vs. Biped Humanoid',
    caption:
      'Direct empirical comparison of obstacle clearance, dynamic balance envelopes, and mission continuity across 12-DOF trotting and 17-DOF walking.',
  },
  {
    id: 'timeseries',
    label: 'Attack Timeseries',
    file: '/images/figures/profiling_timeseries_cyberattack.png',
    title: 'Synchronized Telemetry Profile Under Cyberattack & S-Curve Recovery',
    caption:
      'Real-time trace showing attack trigger, SD-CBF velocity clamping, bounded microsecond latency, and autonomous 6-state recovery.',
  },
  {
    id: 'matrix',
    label: 'Defense Matrix',
    file: '/images/figures/threat_vectors_defense_matrix.png',
    title: '17-Vector Threat Defense Matrix Across Mitigation Modes',
    caption:
      'Per-vector collision containment and continuity breakdown comparing ADAPTIVE HOROS against BYPASS, STATIC E-Stop, and DYNAMIC policies.',
  },
  {
    id: 'gyro',
    label: 'Biped ZMP Balance',
    file: '/images/figures/sim_vs_real_gyroscopic_stability.png',
    title: 'UBTech YanShee Gyroscopic Postural Stability (Sim vs. Hardware)',
    caption:
      'Dynamic pitch/roll tilt tracking showing Step B_gyro keeping mean max tilt safely at 2.5° (sim) and 6.2°–7.6° (real) well below the 20° tipping limit.',
  },
  {
    id: 'pareto',
    label: 'Pareto Frontier',
    file: '/images/figures/yanshee_pareto_tradeoff_frontier.png',
    title: 'Safety vs. Mission Continuity Pareto Tradeoff Frontier',
    caption:
      'Demonstrates how HOROS escapes both the 0%-availability trap of STATIC E-Stops and the crash-prone zone of DYNAMIC heuristics.',
  },
  {
    id: 'abusive',
    label: 'Abusive Stress',
    file: '/images/figures/abusive_benchmark_by_threat_vector.png',
    title: 'Abusive Multi-Cycle Stress Resilience by Threat Vector',
    caption:
      'Survival and task continuity under sustained multi-cycle attack injections (N=1,020 abusive trials across Go2 and YanShee).',
  },
];

