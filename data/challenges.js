/* Generated from data/challenges.json. Do not edit directly. */
window.CHALLENGES = [
  {
    "schemaVersion": 2,
    "id": "brats26",
    "name": "BraTS 2026 Cluster of Challenges",
    "shortName": "BraTS",
    "venue": "MICCAI 2026",
    "platform": "Synapse",
    "url": "https://www.synapse.org/Synapse:syn74274097/wiki/",
    "statusNote": "15th BraTS cluster (5 sub-challenges). Standard-track final Docker submissions closed 30 Jul 2026; acceptance announcements were scheduled for 24 Aug 2026.",
    "dataAvailable": "on-registration",
    "taskType": [
      "segmentation",
      "classification",
      "reconstruction"
    ],
    "modality": [
      "MRI",
      "Histopathology-WSI"
    ],
    "anatomy": "brain",
    "dimensionality": "mixed",
    "numCases": "5 sub-challenges; large multi-institutional cohorts",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Top teams invited to present at MICCAI (no cash stated)",
    "overview": "Flagship brain-tumor benchmark spanning metastases segmentation, pediatric tumors, cross-tumor generalizability (GoAT), MR inpainting and glioma histopathology.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-07-23",
    "sources": [
      {
        "id": "official",
        "label": "BraTS official page",
        "url": "https://www.synapse.org/Synapse:syn74274097/wiki/",
        "type": "platform",
        "lastCheckedISO": "2026-07-23"
      }
    ],
    "phases": [
      {
        "id": "data-release",
        "type": "data-release",
        "label": "Data release",
        "startISO": "2026-05-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Validation leaderboard",
        "startISO": "2026-05-21",
        "endISO": "2026-07-23",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final submission",
        "startISO": null,
        "endISO": "2026-07-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Acceptance announcements",
        "startISO": "2026-08-24",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI satellite event",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "flare26",
    "name": "FLARE 2026 Task 2 — AutoMSC",
    "shortName": "FLARE AutoMSC",
    "venue": "MICCAI 2026",
    "platform": "Codabench",
    "url": "https://www.codabench.org/competitions/15553/",
    "statusNote": "Validation submissions closed 20 Aug and Docker testing closed 31 Aug 2026. The Codabench source is currently protected by a bot check; the earlier verification date is retained.",
    "dataAvailable": "on-registration",
    "taskType": [
      "segmentation",
      "classification"
    ],
    "modality": [
      "CT",
      "MRI",
      "PET"
    ],
    "anatomy": "multi-organ",
    "dimensionality": "3D",
    "numCases": "Multiple datasets incl. PI-CAI prostate MRI (~1,500), LUNA25, BrainMets",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Top-5 cash (Amazon gift cards 300/200/150/100/100 CAD) + oral talks; certificates to top 10",
    "overview": "Build a self-configuring 3D model that adapts across diverse datasets and performs segmentation AND classification jointly, scored on accuracy and runtime efficiency.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-07-23",
    "sources": [
      {
        "id": "official",
        "label": "FLARE AutoMSC official page",
        "url": "https://www.codabench.org/competitions/15553/",
        "type": "platform",
        "lastCheckedISO": "2026-07-23"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Registration",
        "startISO": "2026-04-01",
        "endISO": "2026-08-20",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Validation submissions",
        "startISO": null,
        "endISO": "2026-08-20",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Docker testing",
        "startISO": "2026-08-20",
        "endISO": "2026-08-31",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Paper deadline",
        "startISO": null,
        "endISO": "2026-08-31",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "fomo26",
    "name": "FOMO26 — Foundation Model Challenge for Brain MRI",
    "shortName": "FOMO26",
    "venue": "MICCAI 2026",
    "platform": "Synapse",
    "url": "https://fomo26.github.io/",
    "statusNote": "Validation closed 21 Aug and final-test submissions closed 30 Aug 2026 at 11:59 PM PST. Final rankings were published 4 Sep and the MICCAI event took place 1 Oct.",
    "dataAvailable": "public",
    "taskType": [
      "classification",
      "segmentation",
      "regression"
    ],
    "modality": [
      "MRI"
    ],
    "anatomy": "brain",
    "dimensionality": "3D",
    "numCases": "~306,207 brain MRI (FOMO300K pretraining) + few-shot downstream tasks",
    "datasetSizeGB": null,
    "scale": "foundation",
    "prizes": "$1,000 per track ($500 / $300 / $200 top three)",
    "overview": "Pretrain a brain-MRI foundation model on a large public corpus, then evaluate few-shot across 7 clinical downstream tasks (classification, segmentation, brain-age, fairness).",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "FOMO26 official page",
        "url": "https://fomo26.github.io/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Registration and model development",
        "startISO": "2026-04-20",
        "endISO": "2026-08-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Validation submissions",
        "startISO": "2026-06-15",
        "endISO": "2026-08-21",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final test submission",
        "startISO": "2026-06-15",
        "endISO": "2026-08-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Results announcement",
        "startISO": "2026-10-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "cmrx26",
    "name": "CMRxRecon 2026 — Ultra-Fast 4D Flow MRI",
    "shortName": "CMRxRecon",
    "venue": "MICCAI 2026",
    "platform": "Self-hosted",
    "url": "https://cmrx.chihucloud.com/2026/",
    "statusNote": "The 2026 testing Docker deadline was 20 Aug; final results were scheduled for 1 Oct. No post-challenge submission phase is confirmed.",
    "dataAvailable": "on-registration",
    "taskType": [
      "reconstruction"
    ],
    "modality": [
      "MRI"
    ],
    "anatomy": "heart (multi-organ)",
    "dimensionality": "3D",
    "numCases": "~400 subjects, 10+ centers and scanners",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Monetary awards for top-5 per task (amounts TBA)",
    "overview": "AI reconstruction of highly undersampled (10×–50×) 4D Flow MRI to cut acquisition from ~30–60 min toward sub-5-min clinical workflows.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "CMRxRecon official page",
        "url": "https://cmrx.chihucloud.com/2026/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Development phase",
        "startISO": "2026-02-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Testing submissions",
        "startISO": "2026-07-01",
        "endISO": "2026-08-20",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Workshop paper deadline",
        "startISO": null,
        "endISO": "2026-07-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI presentation",
        "startISO": "2026-10-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "hecktor26",
    "name": "HECKTOR 2026 — Head & Neck Tumor Analysis",
    "shortName": "HECKTOR",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://hecktor26.grand-challenge.org/",
    "statusNote": "Testing submissions closed 25 Jul and final reports were due 8 Aug 2026. The revised timeline lists the top-five announcement for 13 Aug and the workshop for 1 Oct; no new submission round is confirmed.",
    "dataAvailable": "on-registration",
    "taskType": [
      "segmentation",
      "classification"
    ],
    "modality": [
      "PET",
      "CT"
    ],
    "anatomy": "head and neck",
    "dimensionality": "3D",
    "numCases": "~1,423 patients from 11+ centers",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "USD 1,000 / 500 / 300 for the top three; methodology paper required; external-data methods ineligible",
    "overview": "Multimodal FDG-PET/CT pipeline that segments primary tumors and lymph nodes, infers TN staging, and predicts recurrence-free survival.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "HECKTOR official page",
        "url": "https://hecktor26.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "awards",
        "label": "HECKTOR 2026 prize amounts and eligibility",
        "url": "https://hecktor26.grand-challenge.org/prizes/",
        "type": "organizer",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "timeline",
        "label": "HECKTOR 2026 revised timeline",
        "url": "https://hecktor26.grand-challenge.org/timeline/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "data-release",
        "type": "data-release",
        "label": "Training data release",
        "startISO": "2026-04-15",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Testing submissions",
        "startISO": "2026-07-15",
        "endISO": "2026-07-25",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official",
          "timeline"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Final report",
        "startISO": null,
        "endISO": "2026-08-08",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Top-five announcement",
        "startISO": "2026-08-13",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "timeline"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "pengwin26",
    "name": "PENGWIN 2026 — Peripelvic Fracture Segmentation & Planning",
    "shortName": "PENGWIN",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://pengwin2026.grand-challenge.org/",
    "statusNote": "Competition submissions closed 19 Aug 2026 (23:59 AoE); final results and the full Task 2 leaderboard were published 2 Sep.",
    "dataAvailable": "on-registration",
    "taskType": [
      "segmentation",
      "detection"
    ],
    "modality": [
      "CT"
    ],
    "anatomy": "pelvis",
    "dimensionality": "3D",
    "numCases": "~16,500 (500 clinical from 7 institutions + 16,000 simulated fractures)",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "None stated",
    "overview": "Segment fractured pelvic bone fragments in 3D CT and plan their surgical reduction (repositioning) for image-guided orthopedic trauma care.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "PENGWIN official page",
        "url": "https://pengwin2026.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "timeline",
        "label": "PENGWIN 2026 timeline",
        "url": "https://pengwin2026.grand-challenge.org/timeline/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "data-release",
        "type": "data-release",
        "label": "Training data release",
        "startISO": "2026-04-24",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "development",
        "type": "development",
        "label": "Preliminary submissions",
        "startISO": "2026-05-22",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Final test submissions",
        "startISO": "2026-07-17",
        "endISO": "2026-08-19",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Results announcement",
        "startISO": "2026-09-02",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI satellite event",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "learn2reg26",
    "name": "Learn2Reg 2026 — Deformable Registration",
    "shortName": "Learn2Reg",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://learn2reg.grand-challenge.org/",
    "statusNote": "2026 tasks are hosted on Codabench. Current submission availability and deadlines could not be reverified on 11 Nov; the previous verification stamp is retained. Check each task platform before joining.",
    "dataAvailable": "on-registration",
    "taskType": [
      "registration"
    ],
    "modality": [
      "PET",
      "CT"
    ],
    "anatomy": "whole-body & lung",
    "dimensionality": "3D",
    "numCases": "PSMAReg 597 (+262 test); Learn2Breath 200 pairs (+100 test)",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "None stated",
    "overview": "Deformable registration across two tasks: longitudinal whole-body PSMA PET/CT (before vs after therapy) and inspiratory–expiratory chest CT for lung biomechanics.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-07-31",
    "sources": [
      {
        "id": "official",
        "label": "Learn2Reg official page",
        "url": "https://learn2reg.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "task-1",
        "label": "PSMAReg 2026 task platform (bot check; not reverified)",
        "url": "https://www.codabench.org/competitions/15724/",
        "type": "platform",
        "lastCheckedISO": null
      },
      {
        "id": "task-2",
        "label": "Learn2Breath 2026 task platform (bot check; not reverified)",
        "url": "https://www.codabench.org/competitions/15955/",
        "type": "platform",
        "lastCheckedISO": null
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "2026 participation awaiting organizer confirmation",
        "startISO": "2026-05-26",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI challenge event",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "odin26",
    "name": "ODIN 2026 — Oral & Dental Report Generation",
    "shortName": "ODIN",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://odin2026.grand-challenge.org/",
    "statusNote": "ToothFairy4 and Bite2Text debugging and final-test submissions closed 17 Aug 2026; the organizer dates page lists results for 15 Sep. No new round is confirmed.",
    "dataAvailable": "public",
    "taskType": [
      "report-generation"
    ],
    "modality": [
      "CBCT",
      "Intraoral-scan",
      "Photograph"
    ],
    "anatomy": "oral & dental",
    "dimensionality": "mixed",
    "numCases": "Bite2Text 1,000 cases; ToothFairy4 (n/s)",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "€1,500 / €1,000 / €500 per report-generation track",
    "overview": "Generate structured clinical reports from dental imaging: maxillofacial reports from 3D CBCT, and orthodontic reports from 3D intraoral scans plus 2D photos.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "ODIN official page",
        "url": "https://odin2026.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "organizer",
        "label": "ODIN 2026 dates",
        "url": "https://odin-workshops.org/2026/dates/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "data-release",
        "type": "data-release",
        "label": "Training data release",
        "startISO": "2026-05-10",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "development",
        "type": "development",
        "label": "Debugging submissions",
        "startISO": "2026-07-01",
        "endISO": "2026-08-17",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "organizer"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Final test submissions",
        "startISO": "2026-08-03",
        "endISO": "2026-08-17",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "organizer"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI challenge event",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "organizer"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "autopet5",
    "name": "autoPET V — Whole-Body PET/CT Lesion Segmentation",
    "shortName": "autoPET V",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://autopet-v.grand-challenge.org/",
    "statusNote": "The competition closed 1 Sep 2026 at 23:59 CEST; the November invitation is for top teams to contribute to the summary paper, not a new competition round.",
    "dataAvailable": "public",
    "taskType": [
      "segmentation"
    ],
    "modality": [
      "PET",
      "CT"
    ],
    "anatomy": "whole-body",
    "dimensionality": "3D",
    "numCases": "Multi-tracer FDG + PSMA PET/CT (TCIA-hosted)",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "None stated",
    "overview": "Interactive, clinician-in-the-loop lesion segmentation on whole-body FDG and PSMA PET/CT, refining predictions from corrective scribbles.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "autoPET V official page",
        "url": "https://autopet-v.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "timeline",
        "label": "autoPET V timeline",
        "url": "https://autopet-v.grand-challenge.org/timeline/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Development phase",
        "startISO": "2026-04-01",
        "endISO": "2026-09-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "timeline"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Final test phase",
        "startISO": "2026-07-15",
        "endISO": "2026-09-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI challenge event",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "isles26",
    "name": "ISLES'26 — Ischemic Stroke Lesion Segmentation",
    "shortName": "ISLES'26",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://isles-26.grand-challenge.org/",
    "statusNote": "The revised official schedule opened submissions 30 Jul and closed Docker submissions 19 Aug 2026 at 23:59 CET. The full training release contains 1,453 native-space MRI scans.",
    "dataAvailable": "on-registration",
    "taskType": [
      "segmentation"
    ],
    "modality": [
      "MRI"
    ],
    "anatomy": "brain",
    "dimensionality": "3D",
    "numCases": "1,453 training MRI scans: 955 ATLAS v2.0 + 169 SOOP + 329 new cases; native-space T1 MRI",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Not stated",
    "overview": "Segment generalized stroke infarcts on native-space T1-weighted MRI. The full training release includes the former ATLAS validation masks; evaluation must use raw native-space images.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "ISLES'26 official page",
        "url": "https://isles-26.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "ISLES26 full training release and native-space requirement",
        "url": "https://isles-26.grand-challenge.org/dataset/",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "test",
        "type": "test",
        "label": "Docker submissions",
        "startISO": "2026-07-30",
        "endISO": "2026-08-19",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "aimstbi26",
    "name": "AIMS-TBI 2026 — Traumatic Brain Injury Lesions",
    "shortName": "AIMS-TBI26",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://aims-tbi26.grand-challenge.org/",
    "statusNote": "Closed to new registrations; final model submissions and paper closed 23 Jul 2026; results presented at the MICCAI workshop.",
    "dataAvailable": "on-registration",
    "taskType": [
      "detection",
      "segmentation"
    ],
    "modality": [
      "MRI"
    ],
    "anatomy": "brain",
    "dimensionality": "3D",
    "numCases": "~892 T1w MRI (553/100/239 split), ENIGMA Consortium",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "$500 / $250 / $100 + brain trophies",
    "overview": "Detect and segment 3D traumatic brain injury lesions (contusions, hemorrhage, hematoma) on T1-weighted MRI in moderate-to-severe TBI patients.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "AIMS-TBI26 official page",
        "url": "https://aims-tbi26.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final model submission",
        "startISO": "2026-07-01",
        "endISO": "2026-07-23",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Paper deadline",
        "startISO": null,
        "endISO": "2026-07-23",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI workshop",
        "startISO": "2026-10-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "atm26",
    "name": "ATM26 — Airway Tree Modeling",
    "shortName": "ATM26",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://atm26.grand-challenge.org/",
    "statusNote": "The competition test deadline was extended to 22 Sep 2026. Organizers reopened long-term submissions for Tracks 1 and 2 on 1 Oct via the new ATM26 site; registration/data-use approval is required.",
    "dataAvailable": "on-registration",
    "taskType": [
      "segmentation",
      "classification"
    ],
    "modality": [
      "CT"
    ],
    "anatomy": "lung / airway",
    "dimensionality": "3D",
    "numCases": "Not publicly stated",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Not stated",
    "overview": "Two-track chest-CT airway analysis: topology-preserving binary airway-tree segmentation and branch-wise anatomical labeling for bronchoscopic navigation.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "ATM26 official page",
        "url": "https://atm26.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "timeline",
        "label": "ATM26 timeline and reopening",
        "url": "https://atm26.grand-challenge.org/timeline/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "post-challenge",
        "label": "ATM26 new submission site",
        "url": "https://journey1234-liu.github.io/atm26/",
        "type": "organizer",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Registration and data access",
        "startISO": "2026-06-15",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Validation submissions",
        "startISO": "2026-07-15",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Final test submissions",
        "startISO": "2026-08-20",
        "endISO": "2026-09-22",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "timeline"
        ]
      },
      {
        "id": "post-challenge",
        "type": "leaderboard",
        "label": "Post-challenge long-term submissions",
        "startISO": "2026-10-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": true,
        "state": "active",
        "sourceIds": [
          "official",
          "timeline",
          "post-challenge"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "headline26",
    "name": "HEADLINE — VLM Head CT Reporting",
    "shortName": "HEADLINE26",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://headline26.grand-challenge.org/",
    "statusNote": "Registration and challenge submissions are closed; the organizer site publishes the final winners. The Grand Challenge homepage still contains outdated opening text.",
    "dataAvailable": "on-registration",
    "taskType": [
      "report-generation"
    ],
    "modality": [
      "CT"
    ],
    "anatomy": "brain",
    "dimensionality": "3D",
    "numCases": "Over 16,000 training studies + 500 validation + 500 test studies",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Not stated",
    "overview": "Benchmark vision-language models on generating diagnostic radiology reports from head CT scans.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "HEADLINE26 official page",
        "url": "https://headline26.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "submission",
        "label": "HEADLINE organizer submission status",
        "url": "https://headline.ccibonn.ai/submission/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "validation",
        "type": "validation",
        "label": "Validation and sanity checks",
        "startISO": "2026-06-01",
        "endISO": null,
        "startEstimated": true,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "submission"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "beetle",
    "name": "BEETLE — Breast Cancer Histopathology Segmentation",
    "shortName": "BEETLE",
    "venue": "Grand Challenge",
    "platform": "grand-challenge.org",
    "url": "https://beetle.grand-challenge.org/",
    "statusNote": "Continuous long-term benchmark — no deadlines, live leaderboard.",
    "dataAvailable": "public",
    "taskType": [
      "segmentation"
    ],
    "modality": [
      "Histopathology-WSI"
    ],
    "anatomy": "breast",
    "dimensionality": "2D",
    "numCases": "587 development biopsies/resections; 54 external specimens with 170 evaluation ROIs",
    "datasetSizeGB": 149.029,
    "scale": "medium",
    "prizes": "None",
    "overview": "Multiclass semantic segmentation of H&E-stained breast-cancer whole-slide images into four tissue categories, scored by Dice.",
    "prizeType": "none",
    "venueFamily": "Standalone",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "BEETLE official page",
        "url": "https://beetle.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "BEETLE data and annotations (compressed downloads; model excluded)",
        "url": "https://zenodo.org/records/16812932",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "leaderboard",
        "type": "leaderboard",
        "label": "Continuous leaderboard",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": true,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "reg2",
    "name": "REG² — Reasoning-Guided Pathology Report Generation",
    "shortName": "REG²",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://reg2026.grand-challenge.org/",
    "statusNote": "Test Phase 2 closed 20 Jul 2026; winners announced at MICCAI 2026.",
    "dataAvailable": "on-registration",
    "taskType": [
      "report-generation"
    ],
    "modality": [
      "Histopathology-WSI"
    ],
    "anatomy": "n/a",
    "dimensionality": "2D",
    "numCases": "Test Phase 1: 350 cases (+ training set)",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "€800 / €400 / €200 / €100 + certificate",
    "overview": "Generate pathology reports from gigapixel whole-slide images while making the diagnostic reasoning explicit — scored on clinical correctness, not text overlap.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "REG² official page",
        "url": "https://reg2026.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "test",
        "type": "test",
        "label": "Test phases",
        "startISO": "2026-04-15",
        "endISO": "2026-07-20",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI awards",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "fmcuia",
    "name": "Foundation Model Challenge for Ultrasound",
    "shortName": "FMC-UIA",
    "venue": "ISBI 2026",
    "platform": "Codabench",
    "url": "https://www.codabench.org/competitions/11539/",
    "statusNote": "Final Docker submissions closed 15 Jan 2026; results and materials verification followed for ISBI 2026.",
    "dataAvailable": "on-registration",
    "taskType": [
      "segmentation",
      "classification",
      "detection"
    ],
    "modality": [
      "Ultrasound"
    ],
    "anatomy": "multi-organ",
    "dimensionality": "2D",
    "numCases": "50,000+ multi-center ultrasound images",
    "datasetSizeGB": null,
    "scale": "foundation",
    "prizes": "Top-10 cash + Best Paper / Presentation / Task awards",
    "overview": "Build a single foundation model performing classification, segmentation, detection and regression across diverse ultrasound organs and pathologies.",
    "prizeType": "cash",
    "venueFamily": "ISBI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-07-23",
    "sources": [
      {
        "id": "official",
        "label": "FMC-UIA official page",
        "url": "https://www.codabench.org/competitions/11539/",
        "type": "platform",
        "lastCheckedISO": "2026-07-23"
      }
    ],
    "phases": [
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final Docker submission",
        "startISO": "2025-12-08",
        "endISO": "2026-01-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "cxrlt26",
    "name": "CXR-LT 2026 — Long-Tailed Chest X-ray Classification",
    "shortName": "CXR-LT",
    "venue": "ISBI 2026",
    "platform": "Codabench",
    "url": "https://rad-lt.github.io/CXR-LT-2026/",
    "statusNote": "Final testing closed 3 Feb 2026; the organizer page has moved. Phase-opening dates conflict between the overview and key-dates table, so the test opening is left unconfirmed. Challenge labels were restricted to competition use and had to be deleted after the 11 Apr event; PadChest image access has separate terms.",
    "dataAvailable": "registration-closed",
    "taskType": [
      "classification"
    ],
    "modality": [
      "X-ray"
    ],
    "anatomy": "chest",
    "dimensionality": "2D",
    "numCases": "Organizer advertises 160,000+ chest X-rays; 30 training labels and 6 unseen labels",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "None stated",
    "overview": "Long-tailed multi-label and zero-shot classification of thoracic findings in PadChest chest X-rays, including generalization to six unseen disease labels.",
    "prizeType": "none",
    "venueFamily": "ISBI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "CXR-LT 2026 organizer page at its current address",
        "url": "https://rad-lt.github.io/CXR-LT-2026/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Development phase",
        "startISO": "2025-11-24",
        "endISO": "2026-01-13",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Test phase",
        "startISO": null,
        "endISO": "2026-02-03",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Top teams invited",
        "startISO": "2026-02-17",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "ISBI challenge event",
        "startISO": "2026-04-11",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "lcrmpi",
    "name": "LCR-MPI — Low-Concentration MPI Reconstruction",
    "shortName": "LCR-MPI",
    "venue": "ISBI 2026",
    "platform": "Self-hosted",
    "url": "https://www.mpilab.net/LCR-MPI-Challenge/",
    "statusNote": "Competition and paper submission deadline extended to 1 Mar 2026; challenge completed at ISBI 2026.",
    "dataAvailable": "on-registration",
    "taskType": [
      "reconstruction"
    ],
    "modality": [
      "Magnetic-Particle-Imaging"
    ],
    "anatomy": "n/a (phantom)",
    "dimensionality": "2D",
    "numCases": "Simulated + real FFL-MPI datasets",
    "datasetSizeGB": null,
    "scale": "small",
    "prizes": "None stated",
    "overview": "Reconstruct high-quality field-free-line Magnetic Particle Imaging under low tracer concentration, scored by SSIM, PSNR and NRMSE.",
    "prizeType": "none",
    "venueFamily": "ISBI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "LCR-MPI official page",
        "url": "https://www.mpilab.net/LCR-MPI-Challenge/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final submission",
        "startISO": "2025-12-01",
        "endISO": "2026-03-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "riva",
    "name": "RIVA — Cervical Cytology Challenge",
    "shortName": "RIVA",
    "venue": "ISBI 2026",
    "platform": "Kaggle",
    "url": "https://lia-ditella.github.io/rivachallenge/",
    "statusNote": "Final evaluation ended 20 Feb 2026; dataset openly available on Zenodo/Kaggle.",
    "dataAvailable": "public",
    "taskType": [
      "detection",
      "classification"
    ],
    "modality": [
      "Cytology-microscopy"
    ],
    "anatomy": "cervix",
    "dimensionality": "2D",
    "numCases": "959 fields, 26,158 annotated nuclei, 8 Bethesda classes",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Track A $2,000 / $1,200; Track B $1,200 / $600",
    "overview": "Detect and classify cervical cells on a large multi-expert Pap-smear dataset (8 Bethesda classes) for precancer/cancer screening.",
    "prizeType": "cash",
    "venueFamily": "ISBI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "RIVA official page",
        "url": "https://lia-ditella.github.io/rivachallenge/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "test",
        "type": "test",
        "label": "Final evaluation",
        "startISO": "2025-12-15",
        "endISO": "2026-02-20",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "wbcbench26",
    "name": "WBCBench 2026 — Robust White Blood Cell Classification",
    "shortName": "WBCBench",
    "venue": "ISBI 2026",
    "platform": "Kaggle",
    "url": "https://xudong-ma.github.io/WBCBench2026-Robust-White-Blood-Cell-Classification/",
    "statusNote": "Concluded at ISBI 2026 (11 Apr); dataset now public on Hugging Face.",
    "dataAvailable": "public",
    "taskType": [
      "classification"
    ],
    "modality": [
      "Microscopy-blood-smear"
    ],
    "anatomy": "blood",
    "dimensionality": "2D",
    "numCases": "55,012 images across 13 WBC classes",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "$800 / $600 / $500 + $100 Best Paper",
    "overview": "Robust 13-class white-blood-cell classification on 55k blood-smear images under severe class imbalance and simulated domain shift.",
    "prizeType": "cash",
    "venueFamily": "ISBI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "WBCBench official page",
        "url": "https://xudong-ma.github.io/WBCBench2026-Robust-White-Blood-Cell-Classification/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Challenge competition",
        "startISO": "2026-01-01",
        "endISO": "2026-04-11",
        "startEstimated": true,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "ISBI challenge event",
        "startISO": "2026-04-11",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "endouc",
    "name": "EndoUC — Ulcerative Colitis Grading in Endoscopy",
    "shortName": "EndoUC",
    "venue": "ISBI 2026",
    "platform": "Synapse",
    "url": "https://endouc.github.io/EndoUC-CV.github.io/",
    "statusNote": "Completed at ISBI 2026 (8–11 Apr); the organizer publishes final-test results. Its January results entry contains a year typo, so the exact participant cutoff is left unconfirmed. Data access requires Synapse registration and a signed challenge agreement.",
    "dataAvailable": "on-registration",
    "taskType": [
      "classification",
      "report-generation"
    ],
    "modality": [
      "Endoscopy"
    ],
    "anatomy": "colon",
    "dimensionality": "2D",
    "numCases": "2,945 colonoscopy images",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "None stated",
    "overview": "Mayo Endoscopic Score classification, image captioning and unseen-center generalization for ulcerative-colitis colonoscopy images.",
    "prizeType": "none",
    "venueFamily": "ISBI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "EndoUC organizer page at its current address",
        "url": "https://endouc.github.io/EndoUC-CV.github.io/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Challenge participation (completed; final cutoff unconfirmed)",
        "startISO": "2025-11-20",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Challenge paper submission",
        "startISO": null,
        "endISO": "2026-02-26",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "ISBI conference and winners announcement",
        "startISO": "2026-04-08",
        "endISO": "2026-04-11",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "csv26",
    "name": "CSV 2026 — Carotid Plaque Segmentation & Vulnerability",
    "shortName": "CSV",
    "venue": "ISBI 2026",
    "platform": "Self-hosted",
    "url": "https://biomedicalimaging.org/2026/challenges/",
    "statusNote": "Historical ISBI 2026 challenge listing. Exact participant deadlines and any current submission round remain unconfirmed; the 11 Apr conference session is recorded separately and is not a competition cutoff.",
    "dataAvailable": "unknown",
    "taskType": [
      "segmentation",
      "classification"
    ],
    "modality": [
      "Ultrasound"
    ],
    "anatomy": "carotid artery",
    "dimensionality": "2D",
    "numCases": "~1,500 paired carotid ultrasound images",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "None stated",
    "overview": "Segment atherosclerotic plaque and classify its vulnerability from paired carotid B-mode ultrasound, to improve stroke-risk stratification.",
    "prizeType": "none",
    "venueFamily": "ISBI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-07-31",
    "sources": [
      {
        "id": "official",
        "label": "CSV official page",
        "url": "https://biomedicalimaging.org/2026/challenges/",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Historical challenge (participant dates unconfirmed)",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "ISBI challenge session",
        "startISO": "2026-04-11",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "rsnaaneurysm",
    "name": "RSNA Intracranial Aneurysm Detection",
    "shortName": "RSNA Aneurysm",
    "venue": "Kaggle / RSNA 2025",
    "platform": "Kaggle",
    "url": "https://www.kaggle.com/competitions/rsna-intracranial-aneurysm-detection",
    "statusNote": "Kaggle competition closed 14 Oct 2025 (winners announced Nov 2025); dataset available to researchers via RSNA MIRA under a non-commercial research license.",
    "dataAvailable": "on-registration",
    "taskType": [
      "detection",
      "segmentation"
    ],
    "modality": [
      "CT-angiography",
      "MRA",
      "MRI"
    ],
    "anatomy": "brain",
    "dimensionality": "3D",
    "numCases": "~6,500+ studies; 3,500+ annotated aneurysms from 18 institutions",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "$50,000 total (top 9 teams)",
    "overview": "Detect and localize intracranial aneurysms across 13 vascular locations using multimodal CTA, MRA and MRI; some studies include 3D vessel segmentations.",
    "prizeType": "cash",
    "venueFamily": "RSNA",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "RSNA Aneurysm official page",
        "url": "https://www.kaggle.com/competitions/rsna-intracranial-aneurysm-detection",
        "type": "platform",
        "lastCheckedISO": null
      },
      {
        "id": "rsna",
        "label": "RSNA AI Challenge results page",
        "url": "https://www.rsna.org/artificial-intelligence/ai-image-challenge/intracranial-aneurysm-detection-ai-challenge",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Competition submissions",
        "startISO": "2025-07-29",
        "endISO": "2025-10-14",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official",
          "rsna"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "rsnaknee26",
    "name": "RSNA Knee Abnormality Detection AI Challenge",
    "shortName": "RSNA Knee MRI",
    "venue": "Kaggle / RSNA 2026",
    "platform": "Kaggle / RSNA",
    "url": "https://www.rsna.org/artificial-intelligence/ai-image-challenge/knee-mri-ai-challenge",
    "statusNote": "Entry/team formation closed 15 Oct and final competition submissions closed 22 Oct 2026. The 5 Nov deliverables deadline is for selected winners; recognition follows at RSNA 2026.",
    "dataAvailable": "on-registration",
    "taskType": [
      "detection",
      "classification"
    ],
    "modality": [
      "MRI"
    ],
    "anatomy": "knee",
    "dimensionality": "3D",
    "numCases": ">5,000 knee MRI exams from 19 sites (reports in 12 languages)",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "$77,000 total",
    "overview": "Detect a range of knee abnormalities (ligament/meniscus tears, cartilage loss, effusion, synovitis) on MRI, using both images and radiology-report text.",
    "prizeType": "cash",
    "venueFamily": "RSNA",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "RSNA Knee MRI official page",
        "url": "https://www.rsna.org/artificial-intelligence/ai-image-challenge/knee-mri-ai-challenge",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "platform",
        "label": "RSNA Knee Abnormality Detection on Kaggle",
        "url": "https://www.kaggle.com/competitions/rsna-knee-abnormality-detection/overview",
        "type": "platform",
        "lastCheckedISO": "2026-08-15"
      },
      {
        "id": "competition",
        "label": "Kaggle official competition timeline",
        "url": "https://www.kaggle.com/competitions/rsna-knee-abnormality-detection/overview",
        "type": "platform",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Entry and team formation",
        "startISO": "2026-07-30",
        "endISO": "2026-10-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official",
          "platform"
        ]
      },
      {
        "id": "development",
        "type": "development",
        "label": "Competition submissions",
        "startISO": "2026-07-30",
        "endISO": "2026-10-22",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official",
          "platform"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "panorama",
    "name": "PANORAMA — Pancreatic Cancer Diagnosis",
    "shortName": "PANORAMA",
    "venue": "TCIA / Grand Challenge",
    "platform": "grand-challenge.org",
    "url": "https://panorama.grand-challenge.org/",
    "statusNote": "Competitive leaderboard closed (results Feb 2025; Lancet Oncology Jan 2026). Public dev dataset remains available.",
    "dataAvailable": "public",
    "taskType": [
      "detection",
      "classification"
    ],
    "modality": [
      "CT"
    ],
    "anatomy": "pancreas",
    "dimensionality": "3D",
    "numCases": ">1,500 contrast-enhanced CT; 400 hidden test",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "€2,000 total (1,000 / 500 / 250 / 150 / 100) + authorship",
    "overview": "Benchmarks AI against abdominal radiologists for detecting and diagnosing pancreatic ductal adenocarcinoma (PDAC) on contrast-enhanced CT.",
    "prizeType": "cash",
    "venueFamily": "Standalone",
    "venueType": "platform",
    "lastVerifiedISO": "2026-11-11",
    "sources": [
      {
        "id": "official",
        "label": "PANORAMA official page",
        "url": "https://panorama.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-11-11"
      }
    ],
    "phases": [
      {
        "id": "leaderboard",
        "type": "leaderboard",
        "label": "Competitive leaderboard",
        "startISO": "2024-11-01",
        "endISO": "2025-02-28",
        "startEstimated": true,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Journal publication",
        "startISO": "2026-01-01",
        "endISO": null,
        "startEstimated": true,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "biomedseg-int",
    "name": "BiomedSegFM — Interactive 3D Segmentation",
    "shortName": "BiomedSegFM (Interactive)",
    "venue": "CVPR 2026",
    "platform": "Codabench",
    "url": "https://www.codabench.org/competitions/5263/",
    "statusNote": "The CVPR 2026 submission window closed 15 May 2026; the official page now reports submission confirmations.",
    "dataAvailable": "public",
    "taskType": [
      "segmentation"
    ],
    "modality": [
      "CT",
      "MRI",
      "PET",
      "Ultrasound",
      "Microscopy"
    ],
    "anatomy": "multiple",
    "dimensionality": "3D",
    "numCases": "Large multi-modal 3D set (junma/CVPR-BiomedSegFM on HF)",
    "datasetSizeGB": 340,
    "scale": "foundation",
    "prizes": "None stated",
    "overview": "Build a foundation model that segments 3D biomedical volumes via interactive prompts (bounding box + up to 5 correction clicks) across CT, MRI, PET, US and microscopy.",
    "prizeType": "none",
    "venueFamily": "CVPR",
    "venueType": "conference",
    "lastVerifiedISO": "2026-07-23",
    "sources": [
      {
        "id": "official",
        "label": "BiomedSegFM (Interactive) official page",
        "url": "https://www.codabench.org/competitions/5263/",
        "type": "platform",
        "lastCheckedISO": "2026-07-23"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "CVPR 2026 challenge submissions",
        "startISO": "2026-02-01",
        "endISO": "2026-05-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "biomedseg-txt",
    "name": "BiomedSegFM — Text-guided 3D Segmentation",
    "shortName": "BiomedSegFM (Text)",
    "venue": "CVPR 2026",
    "platform": "Codabench",
    "url": "https://www.codabench.org/competitions/5651/",
    "statusNote": "The CVPR 2026 submission window closed 15 May 2026; the official page now reports submission confirmations.",
    "dataAvailable": "public",
    "taskType": [
      "segmentation"
    ],
    "modality": [
      "CT",
      "MRI",
      "PET",
      "Ultrasound",
      "Microscopy"
    ],
    "anatomy": "multiple",
    "dimensionality": "3D",
    "numCases": "Shares the 340 GB BiomedSegFM dataset",
    "datasetSizeGB": 340,
    "scale": "foundation",
    "prizes": "None stated",
    "overview": "Segment structures in 3D biomedical volumes from free-text prompts, training a text-guided segmentation foundation model spanning five modalities.",
    "prizeType": "none",
    "venueFamily": "CVPR",
    "venueType": "conference",
    "lastVerifiedISO": "2026-07-23",
    "sources": [
      {
        "id": "official",
        "label": "BiomedSegFM (Text) official page",
        "url": "https://www.codabench.org/competitions/5651/",
        "type": "platform",
        "lastCheckedISO": "2026-07-23"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "CVPR 2026 challenge submissions",
        "startISO": "2026-02-01",
        "endISO": "2026-05-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "selma3d26",
    "name": "SELMA3D 2026 — Self-supervised Light-sheet Microscopy Segmentation",
    "shortName": "SELMA3D 2026",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://selma3d2026.grand-challenge.org/",
    "statusNote": "The delayed phases ultimately ran in Aug–Sep: the official timeline lists preliminary testing 11 Aug–30 Sep and final testing 14–30 Sep. The challenge is completed.",
    "dataAvailable": "public",
    "taskType": [
      "segmentation"
    ],
    "modality": [
      "Microscopy"
    ],
    "anatomy": "mouse and human biological structures",
    "dimensionality": "3D",
    "numCases": ">35,050 unannotated 3D patches + >210 manually annotated patches",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Not stated",
    "overview": "Two self-supervised 3D light-sheet microscopy segmentation tracks: one under fixed-data conditions and one that permits open data for pretraining, with shared annotated fine-tuning data.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "SELMA3D 2026 official page",
        "url": "https://selma3d2026.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "timeline",
        "label": "SELMA3D 2026 timeline",
        "url": "https://selma3d2026.grand-challenge.org/timeline/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "data-release",
        "type": "data-release",
        "label": "Training data release",
        "startISO": "2026-04-23",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "data-release-preliminary",
        "type": "data-release",
        "label": "Preliminary test samples",
        "startISO": "2026-05-30",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "preliminary",
        "type": "test",
        "label": "Preliminary submission phase",
        "startISO": "2026-08-11",
        "endISO": "2026-09-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "timeline"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final test submissions",
        "startISO": "2026-09-14",
        "endISO": "2026-09-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "timeline"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "graceaapm26",
    "name": "Grace Kim Memorial Grand Challenge — TBI/TMI/TMLI Planning",
    "shortName": "AAPM Grace Challenge",
    "venue": "AAPM Annual Meeting 2026",
    "platform": "AAPM / ProKnow",
    "url": "https://www.aapm.org/GrandChallenge/Grace/Default.asp",
    "statusNote": "The 2026 competition phase ended 1 May; winners were announced 22 May and present at AAPM 16–22 Jul.",
    "dataAvailable": "on-registration",
    "taskType": [
      "treatment-planning"
    ],
    "modality": [
      "CT"
    ],
    "anatomy": "whole body, marrow and lymphoid targets",
    "dimensionality": "3D",
    "numCases": "3 practice CT/structure-set cases; competition CT set not publicly enumerated",
    "datasetSizeGB": null,
    "scale": "small",
    "prizes": "Complimentary AAPM Annual Meeting registration for the winner in each of three planning categories",
    "overview": "AAPM-sponsored challenge to create clinically deliverable intensity-modulated total-body, total-marrow and total-marrow-and-lymphoid irradiation plans from CT and structure-set data.",
    "prizeType": "recognition",
    "venueFamily": "Standalone",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "AAPM Grace Challenge official page",
        "url": "https://www.aapm.org/GrandChallenge/Grace/Default.asp",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Competition phase",
        "startISO": "2025-12-01",
        "endISO": "2026-05-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Winner announcement",
        "startISO": "2026-05-22",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "AAPM presentation",
        "startISO": "2026-07-16",
        "endISO": "2026-07-22",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "synthoct26",
    "name": "SynthOCT Challenge 2026 — Physics-based OCT Synthesis",
    "shortName": "SynthOCT",
    "venue": "MICCAI 2026 · SASHIMI workshop",
    "platform": "synthoct.com",
    "url": "https://synthoct.com/",
    "statusNote": "Final code/model and camera-ready submissions closed 14 Aug 2026 after an outage-related extension.",
    "dataAvailable": "public",
    "taskType": [
      "generation",
      "reconstruction"
    ],
    "modality": [
      "OCT"
    ],
    "anatomy": "biological tissue microstructure",
    "dimensionality": "2D",
    "numCases": "120 public in-vivo human-skin OCT B-scans, 256 × 512 pixels; not the hidden test set",
    "datasetSizeGB": 0.038,
    "scale": "medium",
    "prizes": "Not stated",
    "overview": "Generate tissue-mimicking digital phantoms that a fixed virtual scanner converts into synthetic OCT B-scans, scored for optical attenuation and speckle-statistics consistency rather than visual plausibility alone.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "workshop",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "SynthOCT official page",
        "url": "https://synthoct.com/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "SynthOCT public B-scans, counts, file size and CC BY 4.0 licence",
        "url": "https://zenodo.org/records/18095266",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Active challenge platform",
        "startISO": "2026-06-01",
        "endISO": "2026-08-14",
        "startEstimated": true,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final code and model submission",
        "startISO": null,
        "endISO": "2026-08-14",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Camera-ready paper",
        "startISO": null,
        "endISO": "2026-08-14",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "rare26",
    "name": "RARE26 — Early Neoplasia Recognition in Barrett’s Esophagus",
    "shortName": "RARE26",
    "venue": "MICCAI 2026 · EndoVis",
    "platform": "grand-challenge.org",
    "url": "https://rare26.grand-challenge.org/",
    "statusNote": "Open development closed 31 Aug and closed testing ended 7 Sep 2026 (UTC). The final report was due 14 Sep and results were presented at the 27 Sep EndoVis event; no new submission round is confirmed.",
    "dataAvailable": "on-registration",
    "taskType": [
      "classification"
    ],
    "modality": [
      "Endoscopy"
    ],
    "anatomy": "esophagus",
    "dimensionality": "2D",
    "numCases": "Not publicly stated; prevalence-balanced evaluation simulates ~1% early-neoplasia rate",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Gift cards: €1,000 / €500 / €250 / €150 / €100; challenge-paper collaboration for participants",
    "overview": "Classify Barrett’s-esophagus endoscopy images for early neoplasia using PPV at 90% recall, a metric designed for the challenge’s very low real-world disease prevalence.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "workshop",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "RARE26 official page",
        "url": "https://rare26.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "awards",
        "label": "RARE26 organizer prizes",
        "url": "https://rare26.grand-challenge.org/",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "timeline",
        "label": "RARE26 completed phase schedule",
        "url": "https://rare26.grand-challenge.org/timeline/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Open development submissions",
        "startISO": "2026-05-01",
        "endISO": "2026-08-31",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "timeline"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Closed testing",
        "startISO": "2026-09-01",
        "endISO": "2026-09-07",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "timeline"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Report deadline",
        "startISO": null,
        "endISO": "2026-09-14",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI presentation window",
        "startISO": "2026-10-04",
        "endISO": "2026-10-08",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "imed26",
    "name": "iMED Challenge 2026 — Multi-endoscope 3D Perception",
    "shortName": "iMED2026",
    "venue": "MICCAI 2026 · EndoVis",
    "platform": "Synapse",
    "url": "https://imed-challenge.github.io/",
    "statusNote": "Team registration closed 15 Aug and final Docker submissions closed 1 Sep 2026. Methods reports were due 8 Sep and Challenge Day was 27 Sep; the old validation-opening text does not confirm reopened submissions.",
    "dataAvailable": "on-registration",
    "taskType": [
      "registration",
      "reconstruction"
    ],
    "modality": [
      "Endoscopy"
    ],
    "anatomy": "minimally invasive surgical scenes",
    "dimensionality": "mixed",
    "numCases": "Static NVS: 61 training / 19 test scenes; deformable NVS: 20 sequences with approximately 200 input and 200 held-out frames per case",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Not stated",
    "overview": "Estimate relative camera pose between two endoscopes and synthesize held-out endoscope views in deformable surgical environments for real-time guidance and digital-twin applications.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "workshop",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "iMED2026 official page",
        "url": "https://imed-challenge.github.io/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "iMED dataset splits and signed-agreement requirement",
        "url": "https://imed-challenge.github.io/data.html",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "access",
        "label": "iMED official Synapse challenge workspace",
        "url": "https://www.synapse.org/Synapse:syn74277461/wiki/639538",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Team registration",
        "startISO": "2026-04-15",
        "endISO": "2026-08-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Public validation",
        "startISO": "2026-06-30",
        "endISO": "2026-09-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final Docker submission",
        "startISO": null,
        "endISO": "2026-09-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Methods report",
        "startISO": null,
        "endISO": "2026-09-08",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "EndoVis challenge day",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "treat-mmtb26",
    "name": "TREAT-MMTB 2026 — Multimodal Tuberculosis Management",
    "shortName": "TREAT-MMTB",
    "venue": "MICCAI 2026",
    "platform": "Self-hosted",
    "url": "https://treat-mmtb.mi2rl.co/",
    "statusNote": "Applications and the external Docker phase closed 31 Jul and 20 Aug respectively; final rankings are scheduled for 1 Sep 2026.",
    "dataAvailable": "on-registration",
    "taskType": [
      "detection",
      "segmentation",
      "classification"
    ],
    "modality": [
      "X-ray"
    ],
    "anatomy": "chest / lungs",
    "dimensionality": "2D",
    "numCases": "Multi-center chest X-ray cohorts from five international sites; exact case count not stated",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "$1,400 / $700 / $350 for each of the cavity and TB-diagnosis tracks",
    "overview": "Detect and segment TB cavities on chest X-ray and classify TB using CXR plus clinical metadata, with external validation across five international sites.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "TREAT-MMTB official page",
        "url": "https://treat-mmtb.mi2rl.co/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "application",
        "type": "application",
        "label": "Participation applications",
        "startISO": "2026-04-10",
        "endISO": "2026-07-31",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "development",
        "type": "development",
        "label": "Internal competition phase",
        "startISO": "2026-04-10",
        "endISO": "2026-07-24",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "External Docker phase",
        "startISO": "2026-08-01",
        "endISO": "2026-08-20",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Final rankings",
        "startISO": "2026-09-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI awards",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "bicmac26",
    "name": "BIC-MAC 2026 — Cross-Modal PET Attenuation Correction",
    "shortName": "BIC-MAC",
    "venue": "MICCAI 2026",
    "platform": "Codabench",
    "url": "https://bic-mac-challenge.github.io/",
    "statusNote": "Registration, validation and final-evaluation submissions closed 15 Aug 2026.",
    "dataAvailable": "on-registration",
    "taskType": [
      "reconstruction"
    ],
    "modality": [
      "PET",
      "MRI",
      "X-ray"
    ],
    "anatomy": "whole body",
    "dimensionality": "mixed",
    "numCases": "99 healthy volunteers; 75 training and 4 validation cases publicly described",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "€1,000 prize pool",
    "overview": "Generate a 3D pseudo-CT from non-attenuation-corrected PET, MRI and/or a topogram, then evaluate the resulting attenuation correction through reproducible PET reconstruction.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "BIC-MAC official page",
        "url": "https://bic-mac-challenge.github.io/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Registration and data access",
        "startISO": "2026-04-01",
        "endISO": "2026-08-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Pre-evaluation submissions",
        "startISO": "2026-04-01",
        "endISO": "2026-08-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final Docker submission",
        "startISO": null,
        "endISO": "2026-08-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Leaderboard and winners",
        "startISO": "2026-09-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI session",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "orena-save-focus26",
    "name": "ORena SAVE FOCUS — Surgical Video Understanding",
    "shortName": "ORena SAVE FOCUS",
    "venue": "MICCAI 2026",
    "platform": "ORena / Grand Challenge",
    "url": "https://or-arena.org/save-focus/",
    "statusNote": "The organizer publishes the completed challenge results and reports that $60,000 was awarded across three tracks. Registration/pre-evaluation closed 1 Sep and final Docker submissions were due 8 Sep 2026; no new round is confirmed.",
    "dataAvailable": "on-registration",
    "taskType": [
      "classification",
      "detection"
    ],
    "modality": [
      "Endoscopy"
    ],
    "anatomy": "minimally invasive surgical scenes",
    "dimensionality": "video",
    "numCases": "HeiCo-FOCUS: 30 procedures / 96 hours / 30,000 VQA pairs; LapChole-FOCUS: 100 labelled + 70 unlabelled procedures / 20,000 VQA pairs",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Cash prize pool stated by organizers; exact allocation is on the challenge platform",
    "overview": "Benchmark vision-language models on tracking, counting and localizing foreign objects such as sponges and needles across single images, short clips and full laparoscopic procedures.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "ORena SAVE FOCUS results and participation information",
        "url": "https://or-arena.org/save-focus/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "ORena official dataset batches, gated access and usage terms",
        "url": "https://or-arena.org/save-focus/data/",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Registration",
        "startISO": "2026-05-15",
        "endISO": "2026-09-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Public pre-evaluation",
        "startISO": "2026-05-15",
        "endISO": "2026-09-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final Docker and method submission",
        "startISO": null,
        "endISO": "2026-09-08",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI event",
        "startISO": "2026-10-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "topaneu26",
    "name": "TopAneu 2026 — Vessel-Specific Aneurysm Analysis",
    "shortName": "TopAneu",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://topaneu-26.grand-challenge.org/",
    "statusNote": "The revised sanity-check window ended 21 Sep 2026 at 23:59 CEST; final submissions ran 11–21 Sep. Results are published and competition participation is closed.",
    "dataAvailable": "on-registration",
    "taskType": [
      "classification",
      "segmentation",
      "detection"
    ],
    "modality": [
      "CT",
      "MRI"
    ],
    "anatomy": "brain vasculature",
    "dimensionality": "3D",
    "numCases": "~850 multi-centre CTA/MRA scans with 50+ vessel-specific location classes",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Not stated",
    "overview": "Classify aneurysms at more than 50 vessel locations and produce vessel-specific voxel-level segmentations from CTA and MRA, with size-aware evaluation.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "TopAneu official page",
        "url": "https://topaneu-26.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "data-release",
        "type": "data-release",
        "label": "Training data release",
        "startISO": "2026-06-15",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "registration",
        "type": "registration",
        "label": "Grand Challenge enrolment",
        "startISO": "2026-06-15",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "sanity",
        "type": "sanity-check",
        "label": "Sanity-check phase",
        "startISO": "2026-08-01",
        "endISO": "2026-09-21",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Final test submissions",
        "startISO": "2026-09-11",
        "endISO": "2026-09-21",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI challenge event",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "cvpr26ctdx",
    "name": "CVPR 2026 — Foundation Models for CT Diagnosis",
    "shortName": "CVPR26 CT-Dx",
    "venue": "CVPR 2026",
    "platform": "Codabench",
    "url": "https://www.codabench.org/competitions/12650/",
    "statusNote": "Challenge opened 1 Feb; final testing closed 15 May 2026 and submission confirmations were sent.",
    "dataAvailable": "public",
    "taskType": [
      "classification"
    ],
    "modality": [
      "CT"
    ],
    "anatomy": "chest, abdomen",
    "dimensionality": "3D",
    "numCases": "Not publicly stated",
    "datasetSizeGB": null,
    "scale": "foundation",
    "prizes": "None stated",
    "overview": "Benchmarks 3D CT foundation models for whole-body diagnosis under realistic class imbalance, via linear probing and embedding aggregation of frozen encoders.",
    "prizeType": "none",
    "venueFamily": "CVPR",
    "venueType": "conference",
    "lastVerifiedISO": "2026-07-23",
    "sources": [
      {
        "id": "official",
        "label": "CVPR26 CT-Dx official page",
        "url": "https://www.codabench.org/competitions/12650/",
        "type": "platform",
        "lastCheckedISO": "2026-07-23"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Challenge competition",
        "startISO": "2026-02-01",
        "endISO": "2026-05-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Test window",
        "startISO": "2026-05-10",
        "endISO": "2026-05-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "CVPR FMV workshop",
        "startISO": "2026-06-03",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "mrixfields26",
    "name": "MRIxFields 2026 — Cross-Field MRI Translation and Harmonization",
    "shortName": "MRIxFields",
    "venue": "MICCAI 2026",
    "platform": "Self-hosted / Synapse",
    "url": "https://mrixfields.chihucloud.com/2026/",
    "statusNote": "Registration and Docker submissions closed 10 Sep 2026. The organizer scheduled final results for 1 Oct at MICCAI; no post-challenge submission phase is confirmed.",
    "dataAvailable": "on-registration",
    "taskType": [
      "reconstruction",
      "image translation"
    ],
    "modality": [
      "MRI"
    ],
    "anatomy": "brain",
    "dimensionality": "3D",
    "numCases": "2,500+ cases spanning 0.1T, 1.5T, 3T, 5T and 7T MRI",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Approximately $21,000 total prize pool across three tasks",
    "overview": "Translate and harmonize structural brain MRI across five field strengths, including 7T synthesis, ultra-low-field enhancement and controllable any-to-any field translation.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "MRIxFields 2026 official page",
        "url": "https://mrixfields.chihucloud.com/2026/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "registry",
        "label": "MICCAI registered challenge design",
        "url": "https://zenodo.org/records/19847223",
        "type": "registry",
        "lastCheckedISO": "2026-07-31"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Registration",
        "startISO": "2026-04-01",
        "endISO": "2026-09-10",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Testing and Docker submissions",
        "startISO": "2026-07-01",
        "endISO": "2026-09-10",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Final results",
        "startISO": "2026-10-08",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "echorisk26",
    "name": "EchoRisk 2026 — Cardio-Oncology Echocardiography",
    "shortName": "EchoRisk",
    "venue": "MICCAI 2026 · STACOM",
    "platform": "Synapse",
    "url": "https://echorisk-miccai.github.io/",
    "statusNote": "Registration and final Docker submissions closed 20 Aug 2026. Organizers explicitly state that new data-access requests are no longer accepted after registration closes.",
    "dataAvailable": "registration-closed",
    "taskType": [
      "classification",
      "regression",
      "prediction"
    ],
    "modality": [
      "Ultrasound"
    ],
    "anatomy": "heart",
    "dimensionality": "2D+time",
    "numCases": "422 patients; 2,159 DICOM echo videos; 1,036 fully paired examinations",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Not stated",
    "overview": "Estimate left-ventricular function, classify dysfunction and predict therapy-induced cardiotoxicity from longitudinal and baseline echocardiography.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "workshop",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "EchoRisk official page",
        "url": "https://echorisk-miccai.github.io/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "submission",
        "label": "EchoRisk Docker submission guide",
        "url": "https://echorisk-miccai.github.io/submission-guide.html",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "CARDIOCARE EchoRisk dataset and data-use agreement",
        "url": "https://echorisk-miccai.github.io/dataset.html",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "rules",
        "label": "EchoRisk registration closed; no new data-access requests",
        "url": "https://echorisk-miccai.github.io/rules.html",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Team registration",
        "startISO": null,
        "endISO": "2026-08-20",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "submission"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final Docker submission",
        "startISO": null,
        "endISO": "2026-08-20",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "submission"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Results release",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "submission"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "doserad26",
    "name": "DoseRAD 2026 — Real-Time Radiotherapy Dose Calculation",
    "shortName": "DoseRAD",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://doserad2026.grand-challenge.org/",
    "statusNote": "Grand Challenge now lists submissions as open for the post-challenge benchmark through 31 Dec. Verified account required, maximum five participants per team. Original competition closed 31 Aug 2026.",
    "dataAvailable": "public",
    "taskType": [
      "regression",
      "reconstruction"
    ],
    "modality": [
      "CT",
      "MRI"
    ],
    "anatomy": "multi-organ radiotherapy",
    "dimensionality": "3D",
    "numCases": "122 patients: 75 training, 40 hidden test, 7 external test; 40,500 photon segments and 81,000 proton beamlets for training",
    "datasetSizeGB": 864,
    "scale": "medium",
    "prizes": "USD 1,000 for each of four tasks (USD 4,000 total); original competition awards",
    "overview": "Predict clinically usable three-dimensional photon and proton dose distributions from CT or MRI and beam-delivery parameters, benchmarked against Monte Carlo calculations.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "DoseRAD official challenge page",
        "url": "https://doserad2026.grand-challenge.org/timeline-and-rules/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "platform-status",
        "label": "Grand Challenge current challenge index",
        "url": "https://grand-challenge.org/challenges/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "DoseRAD dataset, splits and reported 864 GB size",
        "url": "https://doserad2026.grand-challenge.org/data/",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "awards",
        "label": "DoseRAD task prizes and eligibility",
        "url": "https://doserad2026.grand-challenge.org/awards/",
        "type": "organizer",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "download",
        "label": "DoseRAD public training download and CC BY-NC 4.0 licence",
        "url": "https://zenodo.org/records/19347848",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Training and validation",
        "startISO": "2026-04-10",
        "endISO": "2026-08-31",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Final test phase",
        "startISO": "2026-08-01",
        "endISO": "2026-08-31",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "post-challenge",
        "type": "leaderboard",
        "label": "Post-challenge phase",
        "startISO": "2026-10-01",
        "endISO": "2026-12-31",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "platform-status"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Results presentation",
        "startISO": "2026-10-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "rexgrounding26",
    "name": "ReXGrounding 2026 — Free-Text Findings to 3D CT Segmentations",
    "shortName": "ReXGrounding",
    "venue": "MICCAI 2026",
    "platform": "Self-hosted",
    "url": "https://rexrank.ai/ReXGroundingCT/challenge.html",
    "statusNote": "MICCAI competition submissions closed 14 Sep 2026 at 23:59 Eastern Time. The separate ReXGroundingCT benchmark remains open for new models on the same 300-case test set.",
    "dataAvailable": "public",
    "taskType": [
      "segmentation",
      "grounding"
    ],
    "modality": [
      "CT"
    ],
    "anatomy": "chest",
    "dimensionality": "3D",
    "numCases": "300 held-out test CT cases; public training and validation data",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Not stated",
    "overview": "Localize unconstrained radiology findings written in free text to precise volumetric segmentation masks in chest CT.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "ReXGrounding official challenge page",
        "url": "https://rexrank.ai/ReXGroundingCT/challenge.html",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "registry",
        "label": "MICCAI registered challenge design",
        "url": "https://zenodo.org/records/19737020",
        "type": "registry",
        "lastCheckedISO": "2026-07-31"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Registration",
        "startISO": null,
        "endISO": "2026-09-14",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "leaderboard",
        "type": "leaderboard",
        "label": "Challenge submissions",
        "startISO": null,
        "endISO": "2026-09-14",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI challenge session",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "registry"
        ]
      },
      {
        "id": "post-challenge",
        "type": "leaderboard",
        "label": "Post-challenge ReXGroundingCT benchmark",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": true,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "mamasynth26",
    "name": "MAMA-Synth 2026 — Virtual Contrast-Enhanced Breast MRI",
    "shortName": "MAMA-Synth",
    "venue": "MICCAI 2026 · Deep-Breath workshop",
    "platform": "grand-challenge.org",
    "url": "https://mamasynth.grand-challenge.org/",
    "statusNote": "Final testing closed 10 Jul 2026. The revised organizer timeline lists official results for 2 Aug and the winners event for 27 Sep; no reopened submission phase is confirmed.",
    "dataAvailable": "on-registration",
    "taskType": [
      "image translation",
      "reconstruction"
    ],
    "modality": [
      "MRI"
    ],
    "anatomy": "breast",
    "dimensionality": "mixed",
    "numCases": "1,506 MAMA-MIA training cases from 25+ centres; external test cohorts of 200 and 100 cases",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "€500 / €250 / €150 plus a €300 best-paper award",
    "overview": "Synthesize virtual post-contrast breast MRI from pre-contrast acquisitions to reduce reliance on gadolinium while preserving diagnostically relevant enhancement.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "workshop",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "MAMA-Synth official organizer page",
        "url": "https://www.ub.edu/mama-synth/mama-synth.html",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "platform",
        "label": "MAMA-Synth Grand Challenge timeline",
        "url": "https://mamasynth.grand-challenge.org/timeline/",
        "type": "platform",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "dataset",
        "label": "MAMA-Synth cohort sizes and public-data-only policy",
        "url": "https://mamasynth.grand-challenge.org/data/",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "download",
        "label": "MAMA-MIA training data on Synapse",
        "url": "https://www.synapse.org/Synapse:syn60868042/wiki/628716",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "validation",
        "type": "validation",
        "label": "Validation phase",
        "startISO": "2026-05-08",
        "endISO": "2026-06-24",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official",
          "platform"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Final test phase",
        "startISO": "2026-06-25",
        "endISO": "2026-07-10",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official",
          "platform"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Challenge paper submission",
        "startISO": null,
        "endISO": "2026-07-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official",
          "platform"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Official results release",
        "startISO": "2026-08-02",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "platform"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "Winners announcement",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "platform"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "fetus26",
    "name": "FETUS 2026 — Fetal Heart Ultrasound Segmentation and Sizing",
    "shortName": "FETUS 2026",
    "venue": "ISBI 2026",
    "platform": "Self-hosted",
    "url": "https://cola-shao.github.io/timeline/",
    "statusNote": "Completed: registration closed 14 Dec 2025, test submissions closed 22 Feb and method reports 15 Mar 2026 (UTC). The organizer promises post-challenge sharing, but current download access remains unverified.",
    "dataAvailable": "unknown",
    "taskType": [
      "segmentation",
      "regression"
    ],
    "modality": [
      "Ultrasound"
    ],
    "anatomy": "fetal heart",
    "dimensionality": "2D",
    "numCases": "Multi-centre fetal echocardiography; 13 anatomical segmentation targets and 11 biometric parameters; image count unconfirmed",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Not stated",
    "overview": "Semi-supervised fetal-heart ultrasound segmentation and sizing across multiple views, centres and scanner vendors. The organizer describes 13 segmented structures and 11 biometric measurements.",
    "prizeType": "none",
    "venueFamily": "ISBI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "ISBI 2026 official challenge listing",
        "url": "https://biomedicalimaging.org/2026/challenges/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "organizer-timeline",
        "label": "FETUS2026 exact phase schedule (UTC)",
        "url": "https://cola-shao.github.io/timeline/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "FETUS2026 official dataset specification",
        "url": "https://cola-shao.github.io/dataset/",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Team registration",
        "startISO": "2025-12-07",
        "endISO": "2025-12-14",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "organizer-timeline"
        ]
      },
      {
        "id": "development",
        "type": "development",
        "label": "Algorithm development",
        "startISO": "2025-12-15",
        "endISO": "2026-02-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "organizer-timeline"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Validation submissions",
        "startISO": "2026-02-02",
        "endISO": "2026-02-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "organizer-timeline"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Test submissions",
        "startISO": "2026-02-16",
        "endISO": "2026-02-22",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "organizer-timeline"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Final method report",
        "startISO": "2026-03-02",
        "endISO": "2026-03-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "organizer-timeline"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "ISBI winner announcement window",
        "startISO": "2026-04-08",
        "endISO": "2026-04-11",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "organizer-timeline"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "clearec26",
    "name": "CLEAR-EC — Corneal Endothelium Cell Assessment",
    "shortName": "CLEAR-EC",
    "venue": "Grand Challenge",
    "platform": "grand-challenge.org",
    "url": "https://clear-ec.grand-challenge.org/",
    "statusNote": "The platform marks CLEAR-EC completed. Only the five advancing teams were eligible for Phase II, and new-team entry closed with Phase I on 14 Sep.",
    "dataAvailable": "public",
    "taskType": [
      "regression"
    ],
    "modality": [
      "Specular-microscopy"
    ],
    "anatomy": "corneal endothelium",
    "dimensionality": "2D",
    "numCases": "Not publicly stated (training data on Zenodo)",
    "datasetSizeGB": null,
    "scale": "small",
    "prizes": "Not stated",
    "overview": "Predict corneal endothelial graft-quality metrics — endothelial cell density, coefficient of variation and hexagonality — from specular-microscopy images to support corneal transplant assessment.",
    "prizeType": "none",
    "venueFamily": "Standalone",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "CLEAR-EC official page",
        "url": "https://clear-ec.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "phase-status",
        "label": "Grand Challenge active Phase II listing",
        "url": "https://grand-challenge.org/challenges/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Registration & Phase I submissions",
        "startISO": "2026-07-15",
        "endISO": "2026-09-14",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "results-1",
        "type": "results",
        "label": "Phase I evaluation",
        "startISO": "2026-09-14",
        "endISO": "2026-09-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Phase II final evaluation",
        "startISO": null,
        "endISO": "2026-11-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "phase-status"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "foundus26",
    "name": "FoundUS 2026 — Foundation Model for Ultrasound Biometry",
    "shortName": "FoundUS",
    "venue": "MICCAI 2026 · Medical World Model workshop",
    "platform": "Codabench",
    "url": "https://www.codabench.org/competitions/15590/",
    "statusNote": "Validation closed 10 Aug and the organizer-run final Docker test closed 15 Aug 2026.",
    "dataAvailable": "public",
    "taskType": [
      "landmark-detection",
      "regression"
    ],
    "modality": [
      "Ultrasound"
    ],
    "anatomy": "prenatal, intrapartum & cardiac",
    "dimensionality": "2D",
    "numCases": "Nine ultrasound task families covering more than 20 clinical parameters",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Cash awards and certificates (amounts not stated)",
    "overview": "Detect ultrasound landmarks and derive clinical biometric measurements across prenatal, intrapartum and adult cardiac imaging, with cross-device and cross-center evaluation.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "workshop",
    "lastVerifiedISO": "2026-08-15",
    "sources": [
      {
        "id": "platform",
        "label": "FoundUS Codabench competition",
        "url": "https://www.codabench.org/competitions/15590/",
        "type": "platform",
        "lastCheckedISO": "2026-08-15"
      },
      {
        "id": "final-platform",
        "label": "FoundUS final-test competition",
        "url": "https://www.codabench.org/competitions/17560/",
        "type": "platform",
        "lastCheckedISO": "2026-08-15"
      }
    ],
    "phases": [
      {
        "id": "data-release",
        "type": "data-release",
        "label": "Training data release",
        "startISO": "2026-04-15",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "platform"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Validation submissions",
        "startISO": "2026-06-01",
        "endISO": "2026-08-10",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "platform"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final Docker test",
        "startISO": "2026-08-01",
        "endISO": "2026-08-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "platform",
          "final-platform"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "uusivc26",
    "name": "UUSIVC 2026 — Universal Ultrasound Image & Video Analysis",
    "shortName": "UUSIVC2026",
    "venue": "MICCAI 2026",
    "platform": "Codabench",
    "url": "https://uusivc2026-sudo.github.io/uusivc2026.github.io/",
    "statusNote": "Participant Docker and short-paper submissions closed 25 Aug 2026. The subsequent testing was organizer-run and final results are now published.",
    "dataAvailable": "public",
    "taskType": [
      "classification",
      "segmentation"
    ],
    "modality": [
      "Ultrasound"
    ],
    "anatomy": "multi-organ",
    "dimensionality": "mixed",
    "numCases": "Multi-organ B-mode and contrast-enhanced ultrasound images and videos; count not stated",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Not stated",
    "overview": "Build universal models for multi-organ classification and segmentation across B-mode and contrast-enhanced ultrasound images and videos.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "UUSIVC2026 official page",
        "url": "https://uusivc2026-sudo.github.io/uusivc2026.github.io/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "platform",
        "label": "UUSIVC2026 Codabench competition",
        "url": "https://www.codabench.org/competitions/17263/",
        "type": "platform",
        "lastCheckedISO": "2026-08-15"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Registration and validation submissions",
        "startISO": "2026-06-29",
        "endISO": "2026-08-25",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "platform"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Short paper and Docker submission",
        "startISO": null,
        "endISO": "2026-08-25",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "platform"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Test submissions",
        "startISO": "2026-08-26",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI results presentation",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "amplifai26",
    "name": "AMPLIFAI 2026 — Multi-Phase Liver Imaging for AI",
    "shortName": "AMPLIFAI",
    "venue": "MICCAI 2026",
    "platform": "Codabench",
    "url": "https://um-ihc-ca2i.github.io/amplifai-challenge/",
    "statusNote": "The organizer confirms that the AMPLIFAI Challenge has concluded and publishes the winning teams. The original registration and testing deadlines were 1 Sep and 15 Sep 2026; no new round is confirmed.",
    "dataAvailable": "public",
    "taskType": [
      "classification"
    ],
    "modality": [
      "CT"
    ],
    "anatomy": "liver",
    "dimensionality": "3D",
    "numCases": "59 validation and 174 hidden test cases; multi-phase training set on Hugging Face",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "$1,750 total ($1,000 / $500 / $250)",
    "overview": "Classify hepatocellular-carcinoma lesions into standardized LI-RADS categories from multi-phase abdominal CT in a secure organizer-run evaluation environment.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "platform",
        "label": "AMPLIFAI Codabench competition",
        "url": "https://www.codabench.org/competitions/14290/",
        "type": "platform",
        "lastCheckedISO": "2026-08-15"
      },
      {
        "id": "organizer",
        "label": "AMPLIFAI official site",
        "url": "https://um-ihc-ca2i.github.io/amplifai-challenge/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Team registration",
        "startISO": "2026-04-01",
        "endISO": "2026-09-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "organizer"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Validation submissions",
        "startISO": "2026-07-17",
        "endISO": "2026-07-31",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "organizer"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Final test submissions",
        "startISO": "2026-08-01",
        "endISO": "2026-09-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "organizer"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI challenge day",
        "startISO": "2026-10-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "platform"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "cathaction26",
    "name": "CATHACTION 2026 — Endovascular Tool & Collision Analysis",
    "shortName": "CATHACTION",
    "venue": "MICCAI 2026",
    "platform": "Self-hosted",
    "url": "https://endomiccai.github.io/cathation/",
    "statusNote": "Challenge submissions closed 15 Aug and technical reports closed 20 Aug 2026; the MICCAI workshop follows 1 Oct.",
    "dataAvailable": "public",
    "taskType": [
      "segmentation",
      "detection"
    ],
    "modality": [
      "X-ray",
      "Video"
    ],
    "anatomy": "vasculature",
    "dimensionality": "2D",
    "numCases": ">600,000 frames across phantom, animal fluoroscopy and human procedures",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Recognition and joint challenge-publication eligibility",
    "overview": "Segment endovascular tools and detect tool–vessel collisions across phantom, animal and human X-ray fluoroscopy domains.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "CATHACTION official page",
        "url": "https://endomiccai.github.io/cathation/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "final",
        "type": "final-submission",
        "label": "Challenge submission",
        "startISO": "2026-08-10",
        "endISO": "2026-08-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Technical report",
        "startISO": null,
        "endISO": "2026-08-20",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI workshop",
        "startISO": "2026-10-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "chimera-agent26",
    "name": "CHIMERA-Agent 2026 — Prostate Cancer Decision Reasoning",
    "shortName": "CHIMERA-Agent",
    "venue": "MICCAI 2026",
    "platform": "grand-challenge.org",
    "url": "https://chimera-agent.grand-challenge.org/",
    "statusNote": "Revised provisional schedule replaces the 15 Dec final cutoff. Images, debugging and validation are planned for 15 Dec 2026. Validation closes and testing starts 10 Jan 2027. Final cutoff and new-team entry unconfirmed.",
    "dataAvailable": "on-registration",
    "taskType": [
      "classification",
      "prognosis",
      "reasoning"
    ],
    "modality": [
      "MRI",
      "Histopathology",
      "Clinical-data"
    ],
    "anatomy": "prostate",
    "dimensionality": "structured embeddings",
    "numCases": "195 training / 75 validation / 250 test cases; 100 test cases from an external institute",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "€1,500 per round (€750 / €500 / €250) plus a $500 innovation award; eligibility rules apply",
    "overview": "Agent reasoning over clinical JSON, MRI reports and frozen MRI/pathology embeddings for biopsy, treatment and recurrence decisions. Participants do not receive raw DICOM or WSI images at inference time.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "CHIMERA-Agent official page",
        "url": "https://chimera-agent.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "timeline",
        "label": "CHIMERA-Agent timeline and rules",
        "url": "https://chimera-agent.grand-challenge.org/challenge-timeline/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "awards",
        "label": "CHIMERA-Agent submission rounds and awards",
        "url": "https://chimera-agent.grand-challenge.org/awards/",
        "type": "platform",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "dataset",
        "label": "CHIMERA-Agent case counts, embeddings and task-specific labels",
        "url": "https://chimera-agent.grand-challenge.org/data-sources-and-imaging/",
        "type": "dataset",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "phase-2",
        "label": "CHIMERA-Agent Phase 2 rules and provisional schedule",
        "url": "https://chimera-agent.grand-challenge.org/chimera-agent-phase-2/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Registration and training-data access",
        "startISO": "2026-07-10",
        "endISO": "2026-09-14",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official",
          "timeline"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final test submission",
        "startISO": "2026-09-01",
        "endISO": "2026-09-14",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official",
          "timeline"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI challenge event",
        "startISO": "2026-09-27",
        "endISO": "2026-10-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "timeline"
        ]
      },
      {
        "id": "round-2",
        "type": "test",
        "label": "Phase 2 test (provisional opening)",
        "startISO": "2027-01-10",
        "endISO": null,
        "startEstimated": true,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "phase-2"
        ]
      },
      {
        "id": "validation-2",
        "type": "validation",
        "label": "Phase 2 validation (provisional)",
        "startISO": "2026-12-15",
        "endISO": "2027-01-10",
        "startEstimated": true,
        "endEstimated": true,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "phase-2"
        ]
      },
      {
        "id": "data-2",
        "type": "data-release",
        "label": "Phase 2 training data (announced; gated access)",
        "startISO": "2026-11-02",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "phase-2"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "multisat26",
    "name": "MultiSAT 2026 — MultiBypass Surgical Action Triplets",
    "shortName": "MultiSAT",
    "venue": "MICCAI 2026 · EndoVis",
    "platform": "Self-hosted",
    "url": "https://camma-public.github.io/mbt40_challenge/",
    "statusNote": "Registration closed 2 Jul. The last published Docker, presentation and report deadline was 3 Sep 2026.",
    "dataAvailable": "on-registration",
    "taskType": [
      "action-recognition",
      "classification"
    ],
    "modality": [
      "Surgical-video"
    ],
    "anatomy": "cardiothoracic surgery",
    "dimensionality": "2D+time",
    "numCases": "MultiBypass-4C-T40 surgical-video dataset; exact case count not stated on the site",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Recognition and challenge-publication eligibility",
    "overview": "Recognize instrument–verb–target action triplets in multi-center coronary-bypass surgical video using containerized models.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "workshop",
    "lastVerifiedISO": "2026-08-15",
    "sources": [
      {
        "id": "official",
        "label": "MultiSAT official page",
        "url": "https://camma-public.github.io/mbt40_challenge/",
        "type": "organizer",
        "lastCheckedISO": "2026-08-15"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Team registration",
        "startISO": "2026-04-01",
        "endISO": "2026-07-02",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final Docker, presentation and report",
        "startISO": "2026-06-18",
        "endISO": "2026-09-03",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "MICCAI challenge week",
        "startISO": "2026-09-27",
        "endISO": "2026-10-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "surgvu26",
    "name": "SurgVU26 — Surgical Visual Understanding",
    "shortName": "SurgVU26",
    "venue": "MICCAI 2026 · EndoVis",
    "platform": "grand-challenge.org",
    "url": "https://surgvu26.grand-challenge.org/",
    "statusNote": "Registration closed 15 Aug, preliminary testing ended 2 Sep, and final testing closed 6 Sep 2026. Methodology reports were due 13 Sep and Challenge Day was 27 Sep; no new round is confirmed.",
    "dataAvailable": "on-registration",
    "taskType": [
      "detection",
      "localization",
      "visual-question-answering"
    ],
    "modality": [
      "Surgical-video"
    ],
    "anatomy": "robot-assisted surgery",
    "dimensionality": "2D+time",
    "numCases": "280 long robotic-surgery videos from 155 training sessions; 12 tool categories and surgical VQA",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Per category: 2026 awards USD 1,000 / 500 / 250, or overall awards USD 3,000 / 2,000 / 1,000; no double award; USD 500 methodology-report award",
    "overview": "Localize robotic surgical tools and keypoints from weak tool-presence labels, and answer questions about short da Vinci surgical videos. Original 2026 competition is completed.",
    "prizeType": "cash",
    "venueFamily": "MICCAI",
    "venueType": "workshop",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "SurgVU26 official page",
        "url": "https://surgvu26.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dates",
        "label": "SurgVU26 important dates",
        "url": "https://surgvu26.grand-challenge.org/important-dates/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "SurgVU26 training videos, sessions and VQA format",
        "url": "https://surgvu26.grand-challenge.org/data-description/",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "awards",
        "label": "SurgVU26 tiered cash awards and eligibility",
        "url": "https://surgvu26.grand-challenge.org/prizes/",
        "type": "organizer",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "access",
        "label": "SurgVU26 official data-access instructions",
        "url": "https://surgvu26.grand-challenge.org/data-download/",
        "type": "organizer",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "New-team registration",
        "startISO": "2026-05-08",
        "endISO": "2026-08-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "dates"
        ]
      },
      {
        "id": "preliminary",
        "type": "validation",
        "label": "Preliminary testing",
        "startISO": "2026-07-20",
        "endISO": "2026-09-02",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "dates"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Final test phase",
        "startISO": "2026-08-21",
        "endISO": "2026-09-06",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "dates"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Methodology report",
        "startISO": null,
        "endISO": "2026-09-13",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "dates"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "EndoVis challenge day",
        "startISO": "2026-09-27",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "dates"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "cobra26",
    "name": "COBRA2026 — Cone-Beam CT Reconstruction for Radiotherapy",
    "shortName": "COBRA2026",
    "venue": "MIDL 2027",
    "platform": "grand-challenge.org",
    "url": "https://cobra2026.grand-challenge.org/",
    "statusNote": "Registration and validation are open through 15 Feb 2027. Preliminary testing postponed to 16 Jan. Organizer dates for final testing are 29 Jan–15 Feb. Check the platform for the exact opening.",
    "dataAvailable": "on-registration",
    "taskType": [
      "reconstruction"
    ],
    "modality": [
      "CBCT",
      "CT"
    ],
    "anatomy": "pelvis",
    "dimensionality": "3D",
    "numCases": "867 clinical cases plus matched simulations from six centers (about 950 GB)",
    "datasetSizeGB": 950,
    "scale": "large",
    "prizes": "Cash prizes may be awarded subject to funding",
    "overview": "Reconstruct planning-quality pelvic CBCT volumes from raw radiotherapy projections and acquisition geometry across Elekta and Varian systems.",
    "prizeType": "cash",
    "venueFamily": "MIDL",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "COBRA2026 official page",
        "url": "https://cobra2026.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "timeline",
        "label": "COBRA2026 timetable and rules",
        "url": "https://cobra2026.grand-challenge.org/timetablerules/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Registration and training phase",
        "startISO": "2026-07-13",
        "endISO": "2027-02-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "timeline"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Validation phase",
        "startISO": "2026-12-01",
        "endISO": "2027-02-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "timeline"
        ]
      },
      {
        "id": "preliminary",
        "type": "sanity-check",
        "label": "Preliminary test phase",
        "startISO": "2027-01-16",
        "endISO": "2027-02-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "timeline"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Final test phase",
        "startISO": "2027-01-29",
        "endISO": "2027-02-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "timeline"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Results announcement",
        "startISO": "2027-03-22",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "timeline"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "dalphin",
    "name": "DALPHIN — Digital Pathology AI Copilot Benchmark",
    "shortName": "DALPHIN",
    "venue": "Grand Challenge",
    "platform": "grand-challenge.org",
    "url": "https://dalphin.grand-challenge.org/",
    "statusNote": "Long-term benchmark with public data and rolling submissions; no deadline or formal competition prizes.",
    "dataAvailable": "public",
    "taskType": [
      "visual-question-answering",
      "classification"
    ],
    "modality": [
      "Histopathology"
    ],
    "anatomy": "multi-organ pathology",
    "dimensionality": "2D",
    "numCases": "300 cases, 1,236 images and 1,757 questions across 14 pathology subspecialties",
    "datasetSizeGB": 1.175,
    "scale": "medium",
    "prizes": "None — continuous research benchmark",
    "overview": "Evaluate pathology vision-language copilots on tissue recognition, neoplastic status, behavior, diagnosis and case-specific clinical questions against sequestered reference labels.",
    "prizeType": "none",
    "venueFamily": "Standalone",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "DALPHIN official benchmark",
        "url": "https://dalphin.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "DALPHIN public images, questions and metadata",
        "url": "https://zenodo.org/records/18609450",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "leaderboard",
        "type": "leaderboard",
        "label": "Continuous benchmark submissions",
        "startISO": "2026-05-01",
        "endISO": null,
        "startEstimated": true,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": true,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "lightmycells2",
    "name": "Light My Cells 2 — Transmitted Light to Fluorescence",
    "shortName": "Light My Cells 2",
    "venue": "ISBI 2027",
    "platform": "grand-challenge.org",
    "url": "https://lightmycells2.grand-challenge.org/",
    "statusNote": "ISBI 2027 confirmed. Validation ended 30 Nov. Final evaluation runs 1–13 Dec 2026 for existing participants. Results scheduled for 18 Dec.",
    "dataAvailable": "on-registration",
    "taskType": [
      "image translation",
      "reconstruction"
    ],
    "modality": [
      "Microscopy"
    ],
    "anatomy": "cells and organelles",
    "dimensionality": "mixed",
    "numCases": "76 training studies with more than 150,000 images; 2D fluorescence and stack-to-MIP tasks",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Top three: certificates, challenge-paper coauthorship and open-source integration support; no cash amount announced",
    "overview": "Predict fluorescence channels for nuclei, mitochondria, tubulin and actin from label-free transmitted-light microscopy, including a new stack-to-MIP task.",
    "prizeType": "recognition",
    "venueFamily": "ISBI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "Light My Cells 2 official page",
        "url": "https://lightmycells2.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "timeline",
        "label": "Light My Cells 2 timeline",
        "url": "https://lightmycells2.grand-challenge.org/timeline/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "registration",
        "label": "France BioImaging registration announcement",
        "url": "https://www.eurobioimaging.eu/news/france-bioimagings-light-my-cells-2-challenge/",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "dataset",
        "label": "France-BioImaging: 76 studies, 150,000+ images, validation dates",
        "url": "https://france-bioimaging.org/fbi-special-events/france-bioimaging-light-my-cells-2-challenge-is-open/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "awards",
        "label": "Light My Cells 2 published prizes",
        "url": "https://lightmycells2.grand-challenge.org/prizes/",
        "type": "organizer",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "rules",
        "label": "Light My Cells 2 licence and external-model policy",
        "url": "https://lightmycells2.grand-challenge.org/rules-and-policies/",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "programme",
        "label": "ISBI 2027 challenge programme",
        "url": "https://biomedicalimaging.org/2027/challenges/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "index",
        "label": "Grand Challenge submission status",
        "url": "https://grand-challenge.org/challenges/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "data-release",
        "type": "data-release",
        "label": "Training database release",
        "startISO": "2026-07-31",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official",
          "timeline"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Validation challenge",
        "startISO": "2026-09-21",
        "endISO": "2026-11-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "timeline",
          "registration",
          "dataset"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Test evaluation",
        "startISO": "2026-12-01",
        "endISO": "2026-12-13",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "dataset",
          "index"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Results release",
        "startISO": "2026-12-18",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "timeline"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "fets27",
    "name": "FeTS 2027 — Federated Tumor Segmentation",
    "shortName": "FeTS 2027",
    "venue": "MICCAI 2027",
    "platform": "Synapse (planned)",
    "url": "https://zenodo.org/records/19852083",
    "statusNote": "MICCAI 2027 early accept. The registered organizer design plans registration/data from 1 Feb and model/source-code plus short-paper submission by 31 Jul 2027. Registration is not yet open; the future Synapse endpoint is unverified.",
    "dataAvailable": "not-yet-released",
    "taskType": [
      "segmentation",
      "federated learning"
    ],
    "modality": [
      "MRI"
    ],
    "anatomy": "brain",
    "dimensionality": "3D",
    "numCases": "3,661 training / 583 validation / 1,425 test patients",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "NIH merit certificates for top three; sponsored awards under discussion",
    "overview": "Develop federated aggregation methods for brain-tumor segmentation without pooling institutional data. The registered design specifies NVIDIA FLARE and BraTS-derived pre- and postoperative MRI; external training data are not allowed.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-11-11",
    "sources": [
      {
        "id": "official",
        "label": "Registered organizer design (planned schedule)",
        "url": "https://zenodo.org/records/19852083",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "registry",
        "label": "MICCAI 2027 early accepts",
        "url": "https://miccai.org/sig/sig-challenges/",
        "type": "registry",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "design",
        "label": "Registered challenge design with planned 2027 schedule",
        "url": "https://zenodo.org/records/19852083/files/334-The_Federated_Tumor_Segmentation_Challenge_2027_2026-04-22T16-50-53.pdf?download=1",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Planned registration",
        "startISO": "2027-02-01",
        "endISO": "2027-07-31",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "design"
        ]
      },
      {
        "id": "data-release",
        "type": "data-release",
        "label": "Planned training and validation release",
        "startISO": "2027-02-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "design"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Source code, model and short paper due",
        "startISO": null,
        "endISO": "2027-07-31",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "design"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "trials-report27",
    "name": "TriALS-Report 2027 — Abdominal CT Report Generation",
    "shortName": "TriALS-Report",
    "venue": "MICCAI 2027",
    "platform": "Synapse (planned)",
    "url": "https://zenodo.org/records/19849408",
    "statusNote": "MICCAI 2027 early accept. Planned challenge registration opens 1 Jan, team/data access 14 Jan, validation 14 Feb; team registration closes 1 Aug, Docker is due 10 Sep and methodology 17 Sep 2027. Registration is not yet open.",
    "dataAvailable": "not-yet-released",
    "taskType": [
      "report-generation",
      "classification"
    ],
    "modality": [
      "CT"
    ],
    "anatomy": "abdomen",
    "dimensionality": "3D",
    "numCases": "4,390 cases / 17,560 volumes; split 3,073 training / 439 validation / 878 test",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Travel awards planned; cash amounts unconfirmed",
    "overview": "Generate abdominal reports from multiphase CT or noncontrast CT alone, using triphasic reference reports. Private training data are ineligible for prizes under the registered design.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-11-11",
    "sources": [
      {
        "id": "official",
        "label": "Registered organizer design (planned schedule)",
        "url": "https://zenodo.org/records/19849408",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "registry",
        "label": "MICCAI 2027 early accepts",
        "url": "https://miccai.org/sig/sig-challenges/",
        "type": "registry",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "design",
        "label": "Registered challenge design with planned 2027 schedule",
        "url": "https://zenodo.org/records/19849408/files/336-TriALS-Report_Triphasic-Aided_Non-Contrast_Abdominal_3D_Multi-Modal_Report_Generation_2026-04-22T16-51-25.pdf?download=1",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Planned challenge registration",
        "startISO": "2027-01-01",
        "endISO": "2027-08-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "design"
        ]
      },
      {
        "id": "data-release",
        "type": "data-release",
        "label": "Planned training release and team registration",
        "startISO": "2027-01-14",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "design"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Planned validation phase",
        "startISO": "2027-02-14",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "design"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Docker submission deadline",
        "startISO": null,
        "endISO": "2027-09-10",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "design"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Methodology submission deadline",
        "startISO": null,
        "endISO": "2027-09-17",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "design"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "bigmri26",
    "name": "BIG-MRI — Breast Cancer Risk Prediction",
    "shortName": "BIG-MRI",
    "venue": "MICCAI 2026",
    "platform": "Grand Challenge (planned)",
    "url": "https://big-radboudumc.github.io/",
    "statusNote": "The provisional 6 Dec final date has passed. The organizer warns of data delays and schedule changes. No replacement deadline is published and participation is not confirmed open.",
    "dataAvailable": "not-yet-released",
    "taskType": [
      "prognosis",
      "regression"
    ],
    "modality": [
      "MRI",
      "Clinical-data"
    ],
    "anatomy": "breast",
    "dimensionality": "3D",
    "numCases": "High-risk breast MRI screening cohort; count not yet published",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Not stated",
    "overview": "Predict absolute 2- and 5-year incident breast cancer risk from MRI alone or MRI plus clinical information. Both tracks share the published schedule.",
    "prizeType": "none",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "BIG-MRI organizer schedule and release warning",
        "url": "https://big-radboudumc.github.io/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "preliminary",
        "type": "development",
        "label": "Planned preliminary development",
        "startISO": "2026-11-02",
        "endISO": "2026-11-16",
        "startEstimated": true,
        "endEstimated": true,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Planned validation",
        "startISO": "2026-11-16",
        "endISO": "2026-12-06",
        "startEstimated": true,
        "endEstimated": true,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Planned final submission",
        "startISO": null,
        "endISO": "2026-12-06",
        "startEstimated": false,
        "endEstimated": true,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "jrc27",
    "name": "AI Challenge in JRC 2027 — CT Scout Landmark Localization",
    "shortName": "JRC 2027",
    "venue": "JRC 2027 / JSRT",
    "platform": "JSRT entry form / designated cloud storage",
    "url": "https://www.jsrt.or.jp/gmeeting/soukai83eng/?page_id=63",
    "statusNote": "Entry is open through 18 Dec 2026 at 17:00 JST; evaluation predictions and a method document are due 29 Jan 2027 at 17:00 JST. Each team must include a JSRT, JRS or JSMP member. Training materials are scheduled for early November; delivery to registered teams has not been independently confirmed.",
    "dataAvailable": "not-yet-released",
    "taskType": [
      "localization",
      "regression"
    ],
    "modality": [
      "CT",
      "X-ray"
    ],
    "anatomy": "lung",
    "dimensionality": "2D",
    "numCases": "Virtual CT scout radiographs derived from public CT datasets; count not stated",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "JPY 100,000 / 50,000 / 40,000 plus three JPY 20,000 originality awards",
    "overview": "Predict lung-apex and lung-base coordinates in frontal or lateral virtual scout radiographs. Every team must include a JSRT, JRS or JSMP member; awardees must present in person at their own expense.",
    "prizeType": "cash",
    "venueFamily": "JRC",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "JSRT challenge task, eligibility and deadlines",
        "url": "https://www.jsrt.or.jp/gmeeting/soukai83eng/?page_id=63",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Team entry deadline",
        "startISO": null,
        "endISO": "2026-12-18",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Predictions and method document due",
        "startISO": null,
        "endISO": "2027-01-29",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "Tentative award presentations",
        "startISO": "2027-04-17",
        "endISO": null,
        "startEstimated": true,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "cellmapdream26",
    "name": "CM4AI-AnVIL Cell Map Prediction DREAM Challenge",
    "shortName": "Cell Map DREAM",
    "venue": "DREAM / AnVIL 2026–2027",
    "platform": "Synapse / AnVIL",
    "url": "https://anvilproject.org/events/cm4ai-anvil2026-dream-challenge",
    "statusNote": "Organizer announces an open challenge from 19 Oct 2026 through 1 Feb 2027. Register through the linked Synapse workspace and confirm detailed submission requirements there.",
    "dataAvailable": "on-registration",
    "taskType": [
      "image translation",
      "generation"
    ],
    "modality": [
      "Microscopy"
    ],
    "anatomy": "cells and subcellular proteins",
    "dimensionality": "2D",
    "numCases": "50,000 cells stained for 500 proteins, plus Human Protein Atlas reference data",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "$50,000 monetary awards plus $70,000 cloud credits and potential challenge-paper coauthorship",
    "overview": "Generate target-protein immunofluorescence channels from amino-acid sequences and reference microscopy channels. The organizer provides an AnVIL starter kit; registration is linked through Synapse.",
    "prizeType": "cash",
    "venueFamily": "Standalone",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "AnVIL official challenge announcement and dates",
        "url": "https://anvilproject.org/events/cm4ai-anvil2026-dream-challenge",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "platform",
        "label": "Cell Map DREAM Synapse workspace",
        "url": "https://www.synapse.org/Synapse:syn77349038/wiki/643745",
        "type": "platform",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Challenge participation",
        "startISO": "2026-10-19",
        "endISO": "2027-02-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "umud26",
    "name": "UMUD — Muscle Architecture in Ultrasound Data",
    "shortName": "UMUD",
    "venue": "Kaggle / UMUD 2026",
    "platform": "Kaggle",
    "url": "https://www.kaggle.com/competitions/umud-challenge-muscle-architecture-in-ultrasound-data/overview",
    "statusNote": "New-team entry and submissions closed on 14 Nov 2026 at 23:00 UTC (18:00 EST). Provisional top-three teams must release publicly licensed, reproducible code to qualify for CHF prizes. The organizer warns that duplicate training images can inflate internal validation scores; leaderboard scores are unaffected.",
    "dataAvailable": "on-registration",
    "taskType": [
      "regression"
    ],
    "modality": [
      "Ultrasound"
    ],
    "anatomy": "skeletal muscle",
    "dimensionality": "2D",
    "numCases": "2,761 fascicle training images + 1,048 aponeurosis training images; 309 test images",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "CHF 3,000 total (CHF 1,500 / 1,000 / 500)",
    "overview": "Estimate pennation angle, fascicle length and muscle thickness from ultrasound. The top three teams must release an OSI-licensed, FAIR and reproducible repository.",
    "prizeType": "cash",
    "venueFamily": "Standalone",
    "venueType": "platform",
    "lastVerifiedISO": "2026-11-11",
    "sources": [
      {
        "id": "official",
        "label": "Kaggle UMUD overview, deadline and awards",
        "url": "https://www.kaggle.com/competitions/umud-challenge-muscle-architecture-in-ultrasound-data/overview",
        "type": "platform",
        "lastCheckedISO": "2026-11-11"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Prediction submissions",
        "startISO": "2026-03-31",
        "endISO": "2026-11-14",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "medvidu26",
    "name": "MedVidU 2026 — Medical Video Understanding",
    "shortName": "MedVidU",
    "venue": "ECCV 2026 · MedVidU workshop",
    "platform": "Hugging Face / OpenReview",
    "url": "https://medvidu.github.io/",
    "statusNote": "Closed: challenge predictions and the mandatory paper were due 27 Jul 2026 at 23:59 AoE; the workshop took place 9 Sep. A remaining leaderboard link does not confirm reopened submissions.",
    "dataAvailable": "public",
    "taskType": [
      "classification",
      "action recognition",
      "grounding",
      "captioning"
    ],
    "modality": [
      "Surgical-video"
    ],
    "anatomy": "surgical and clinical procedures",
    "dimensionality": "video",
    "numCases": "MedVidBench: laparoscopic, open and robotic surgery plus nursing",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "$800 first place / $200 second place",
    "overview": "Benchmark safety assessment, next-action prediction, skill assessment, temporal grounding and medical video captioning. Added for ECCV coverage as an archive, not an upcoming competition.",
    "prizeType": "cash",
    "venueFamily": "ECCV",
    "venueType": "workshop",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "MedVidU official challenge and workshop schedule",
        "url": "https://medvidu.github.io/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "validation",
        "label": "Challenge leaderboard submissions",
        "startISO": "2026-05-20",
        "endISO": "2026-07-27",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Mandatory challenge paper",
        "startISO": null,
        "endISO": "2026-07-27",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "ECCV MedVidU workshop",
        "startISO": "2026-09-09",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "owl27",
    "name": "OWL — Observing What Models Learn",
    "shortName": "OWL",
    "venue": "WACV 2027 · CVPath workshop",
    "platform": "grand-challenge.org",
    "url": "https://owl.grand-challenge.org/",
    "statusNote": "Scored testing ended 30 Nov 2026. Sanity checks through 7 Dec did not extend scoring. The platform marks the challenge completed.",
    "dataAvailable": "on-registration",
    "taskType": [
      "prognosis",
      "interpretability"
    ],
    "modality": [
      "Histopathology-WSI"
    ],
    "anatomy": "prostate",
    "dimensionality": "2D",
    "numCases": "508 training cases / 861 hidden test cases; approximately 2 TB of training data",
    "datasetSizeGB": 2000,
    "scale": "large",
    "prizes": "Top-team presentations and joint benchmark publication; no cash amount confirmed",
    "overview": "Predict biochemical recurrence risk from prostatectomy whole-slide images and supply spatial attribution maps plus interpretation reports. Requires verified profiles, offline Docker execution and a publication embargo; scored testing closed 30 Nov.",
    "prizeType": "recognition",
    "venueFamily": "WACV",
    "venueType": "workshop",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "OWL organizer challenge page",
        "url": "https://owl.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "timeline",
        "label": "OWL authoritative phase timeline",
        "url": "https://owl.grand-challenge.org/timeline/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "workshop",
        "label": "WACV 2027 CVPath workshop and optional paper deadline",
        "url": "https://cvpath-vision4neuro.github.io/wacv2027/challenge.html",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "platform-status",
        "label": "Grand Challenge active sanity-check listing",
        "url": "https://grand-challenge.org/challenges/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "papers",
        "label": "CVPath extended optional short-paper deadline",
        "url": "https://cvpath-vision4neuro.github.io/wacv2027/cvpath.html",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      }
    ],
    "phases": [
      {
        "id": "development",
        "type": "development",
        "label": "Competition participation",
        "startISO": "2026-08-22",
        "endISO": "2026-11-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "workshop",
          "timeline"
        ]
      },
      {
        "id": "sanity",
        "type": "sanity-check",
        "label": "Container sanity checks (not scored competition)",
        "startISO": "2026-10-16",
        "endISO": "2026-12-07",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "timeline",
          "platform-status"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Scored test submission",
        "startISO": "2026-11-05",
        "endISO": "2026-11-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "timeline"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "Optional CVPath short paper",
        "startISO": null,
        "endISO": "2026-11-13",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "papers"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "topbrainv2",
    "name": "TopBrain Version 2 — Brain Vessel Segmentation",
    "shortName": "TopBrain V2",
    "venue": "Grand Challenge 2026 · MICCAI follow-on",
    "platform": "grand-challenge.org",
    "url": "https://topbrain2026.grand-challenge.org/",
    "statusNote": "New TB56 and stenosis annotations announced 10 Dec. The platform lists stenosis final testing from 25 Dec and an overall window ending 31 Dec 2026 at 22:59 UTC. No confirmed final cutoff or open entry.",
    "dataAvailable": "public",
    "taskType": [
      "segmentation"
    ],
    "modality": [
      "CT",
      "MRI"
    ],
    "anatomy": "brain vasculature",
    "dimensionality": "3D",
    "numCases": "50 CTA/MRA scans (25 paired studies); released v1 labels: 40 CTA / 42 MRA classes; August 2026 adds TA36 labels; 10 Dec update adds 56 vessel classes and stenosis annotations",
    "datasetSizeGB": 1.964,
    "scale": "medium",
    "prizes": "Not stated",
    "overview": "Segment detailed brain-vessel anatomy in CTA and MRA, with follow-on vein and stenosis tasks. Public data are for noncommercial research with attribution; commercial use requires permission.",
    "prizeType": "none",
    "venueFamily": "Standalone",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "TopBrain Version 2 organizer page",
        "url": "https://topbrain2026.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "platform-status",
        "label": "TopBrain public platform status and overall window",
        "url": "https://grand-challenge.org/api/v1/challenges/TopBrain2026/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "phase-listing",
        "label": "Grand Challenge forthcoming phase listing",
        "url": "https://grand-challenge.org/challenges/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "TopBrain official data release, exact archive size and licence",
        "url": "https://zenodo.org/records/21972006",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "test",
        "type": "test",
        "label": "Stenosis final testing (cutoff unconfirmed)",
        "startISO": "2026-12-25",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "platform-status",
          "phase-listing"
        ]
      },
      {
        "id": "window-end",
        "type": "event",
        "label": "Published overall window end (not a confirmed submission cutoff)",
        "startISO": "2026-12-31",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "platform-status"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "facevitals27",
    "name": "FaceVitals — IEEE Signal Processing Cup 2027",
    "shortName": "FaceVitals",
    "venue": "ICASSP 2027 · IEEE SP Cup",
    "platform": "IEEE SPS registration/submission portal",
    "url": "https://signalprocessingsociety.org/community-involvement/signal-processing-cup",
    "statusNote": "New-team registration closed 25 Oct 2026. Phase 1 ended 30 Nov. Phase 2 work is due 16 Jan 2027 for registered teams. Teams require 3–10 undergraduates, a faculty supervisor and at least three SPS student members; organizer data require a legal agreement.",
    "dataAvailable": "on-registration",
    "taskType": [
      "regression",
      "physiological monitoring"
    ],
    "modality": [
      "RGB-video"
    ],
    "anatomy": "face / cardiovascular physiology",
    "dimensionality": "video",
    "numCases": "No single fixed cohort; organizer clinical data by agreement or public rPPG datasets",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "USD 5,000 / 2,500 / 1,500 for finalists; eligible travel support and conference registration",
    "overview": "Estimate heart rate, SpO2 and blood pressure from RGB facial videos under varied conditions. Undergraduate teams need a faculty supervisor and at least three SPS student members; finalists must attend in person.",
    "prizeType": "cash",
    "venueFamily": "ICASSP",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "IEEE SP Cup 2027 dates, eligibility and awards",
        "url": "https://signalprocessingsociety.org/community-involvement/signal-processing-cup",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "rules",
        "label": "FaceVitals official technical document and data requirements",
        "url": "https://signalprocessingsociety.org/sites/default/files/2026-10/2027-SP-Cup-Official-Document-FaceVitals.pdf",
        "type": "organizer",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Team registration deadline",
        "startISO": "2026-09-11",
        "endISO": "2026-10-25",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "phase-1",
        "type": "final-submission",
        "label": "Phase 1 team work due",
        "startISO": null,
        "endISO": "2026-11-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "phase-2",
        "type": "final-submission",
        "label": "Phase 2 team work due",
        "startISO": null,
        "endISO": "2027-01-16",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "ICASSP final competition window",
        "startISO": "2027-05-16",
        "endISO": "2027-05-21",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "prisma26",
    "name": "PRISM-AI — Breast Cancer Risk Algorithm Evaluation",
    "shortName": "PRISM-AI",
    "venue": "PRISM-AI study 2026",
    "platform": "grand-challenge.org",
    "url": "https://prisma24.grand-challenge.org/",
    "statusNote": "Registration closed 30 Jun. The organizer now lists debugging for registered teams and a December test window with no exact cutoff. A working debug submission is required.",
    "dataAvailable": "evaluation-only",
    "taskType": [
      "prognosis",
      "risk prediction"
    ],
    "modality": [
      "Mammography"
    ],
    "anatomy": "breast",
    "dimensionality": "2D",
    "numCases": "72,076 women in the primary analysis from 79,736 prospective participants; four standard mammographic views per exam",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Public evaluation and study publication; no cash award announced",
    "overview": "Independent evaluation of existing pretrained five-year breast-cancer risk algorithms. This is not a model-development contest: the mammography cohort is withheld, with only example inputs released.",
    "prizeType": "recognition",
    "venueFamily": "Standalone",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "PRISM-AI organizer overview",
        "url": "https://prisma24.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "timeline",
        "label": "PRISM-AI revised 2026 deadlines",
        "url": "https://prisma24.grand-challenge.org/timeline/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "PRISM-AI hidden evaluation cohort and case counts",
        "url": "https://prisma24.grand-challenge.org/data/",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "rules",
        "label": "PRISM-AI participation rules",
        "url": "https://prisma24.grand-challenge.org/rules/",
        "type": "platform",
        "lastCheckedISO": "2026-11-11"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Registration closed",
        "startISO": null,
        "endISO": "2026-06-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "timeline"
        ]
      },
      {
        "id": "debug",
        "type": "sanity-check",
        "label": "Registered-team debugging",
        "startISO": "2026-08-04",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "timeline"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "December 2026 test (exact dates pending)",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "timeline"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "sipaimtem26",
    "name": "SIPAIM 2026 — TEM Axon & Myelin Segmentation",
    "shortName": "SIPAIM TEM",
    "venue": "SIPAIM 2026",
    "platform": "ICM registration / submission portal",
    "url": "https://alexandrojim.github.io/tem-challenge/",
    "statusNote": "Registration closed 9 Nov 2026 at 23:59 CET. Registered teams had until 13 Nov 2026 at 23:59:59 CET; the organizer overview, upload panel and conference listing now agree. At least one winning-team member must register for the SIPAIM conference or workshop to claim the award.",
    "dataAvailable": "on-registration",
    "taskType": [
      "instance segmentation"
    ],
    "modality": [
      "Electron-microscopy"
    ],
    "anatomy": "mouse corpus callosum",
    "dimensionality": "2D",
    "numCases": "400 TEM micrographs: 266 training / 134 test; 4096 × 3008 pixels",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "€500 total: €250 / €150 / €100; conference/workshop registration required to claim",
    "overview": "Segment paired axon and myelin instances in mouse-brain electron microscopy. Awards require at least one team member registered for the SIPAIM conference or workshop.",
    "prizeType": "cash",
    "venueFamily": "SIPAIM",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "SIPAIM TEM organizer portal (rendered registration and awards)",
        "url": "https://alexandrojim.github.io/tem-challenge/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "design",
        "label": "Loaded organizer overview and 13 Nov deadline",
        "url": "https://alexandrojim.github.io/tem-challenge/content/challenge.md",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "dataset",
        "label": "TEM dataset counts and paired mask encoding",
        "url": "https://alexandrojim.github.io/tem-challenge/content/data.md",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "conference",
        "label": "SIPAIM conference challenge listing and 13 Nov submission deadline",
        "url": "https://www.sipaim.org/challenge",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Mandatory team registration",
        "startISO": null,
        "endISO": "2026-11-09",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final submission (registered teams only)",
        "startISO": null,
        "endISO": "2026-11-13",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "design",
          "conference"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "SIPAIM conference window",
        "startISO": "2026-11-18",
        "endISO": "2026-11-20",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "conference"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "panther25",
    "name": "PANTHER — Pancreatic Tumor MRI Segmentation Benchmark",
    "shortName": "PANTHER",
    "venue": "MICCAI 2025 · post-challenge benchmark",
    "platform": "grand-challenge.org",
    "url": "https://panther.grand-challenge.org/",
    "statusNote": "The organizer explicitly reopened post-challenge development submissions. Original 2025 prize competition is completed. The platform lists an operational window through 13 Apr 2027 at 21:59 UTC; this is not a new prize-round deadline.",
    "dataAvailable": "on-registration",
    "taskType": [
      "segmentation"
    ],
    "modality": [
      "MRI"
    ],
    "anatomy": "pancreas",
    "dimensionality": "3D",
    "numCases": "Training: 92 annotated + 367 unannotated diagnostic MRI, plus 50 MR-Linac scans; hidden test: 30 per task",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Original 2025 awards: €500 / €300 / €200 per task; no new cash prize round announced",
    "overview": "Segment pancreatic tumors in diagnostic MRI and MR-Linac radiotherapy images. Dataset access is restricted to approved noncommercial research requests; submissions run as offline Docker containers.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "PANTHER organizer overview",
        "url": "https://panther.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "timeline",
        "label": "PANTHER explicit post-challenge reopening",
        "url": "https://panther.grand-challenge.org/timeline/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "PANTHER imaging and label splits",
        "url": "https://panther.grand-challenge.org/dataset-imging-labels/",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "access",
        "label": "PANTHER restricted dataset request and licence",
        "url": "https://zenodo.org/records/15192302",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "platform-window",
        "label": "PANTHER platform operational window",
        "url": "https://grand-challenge.org/api/v1/challenges/PANTHER/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "post-challenge",
        "type": "leaderboard",
        "label": "Post-challenge development submissions",
        "startISO": null,
        "endISO": "2027-04-13",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "timeline",
          "platform-window"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "trackrad25",
    "name": "TrackRAD — Real-Time Tumor Tracking in Cine MRI",
    "shortName": "TrackRAD",
    "venue": "MICCAI 2025 · post-challenge benchmark",
    "platform": "grand-challenge.org",
    "url": "https://trackrad2025.grand-challenge.org/",
    "statusNote": "Organizer explicitly confirms the post-challenge phase is open. The platform operational window ends 30 Dec 2026 at 23:00 UTC; original MICCAI 2025 awards are completed.",
    "dataAvailable": "public",
    "taskType": [
      "tracking",
      "segmentation"
    ],
    "modality": [
      "MRI"
    ],
    "anatomy": "thorax / abdomen / pelvis",
    "dimensionality": "video",
    "numCases": "477 unlabelled + 50 labelled training patients; 8 validation / 50 test patients; 2.8 million+ unlabelled frames",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Original 2025 awards: USD 1,000 / 600 / 400 / 300 / 200; no new cash award announced",
    "overview": "Track tumor contours in time-resolved sagittal cine-MRI using a first-frame template. Public training data are licensed for research; Docker algorithms are evaluated on withheld cases.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "TrackRAD explicit post-challenge opening",
        "url": "https://trackrad2025.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "TrackRAD patient/frame counts and access policy",
        "url": "https://trackrad2025.grand-challenge.org/data/",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "rules",
        "label": "TrackRAD post-challenge rules and resources",
        "url": "https://trackrad2025.grand-challenge.org/rules/",
        "type": "platform",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "platform-window",
        "label": "TrackRAD platform operational window",
        "url": "https://grand-challenge.org/api/v1/challenges/TrackRad2025/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "post-challenge",
        "type": "leaderboard",
        "label": "Post-challenge benchmark submissions",
        "startISO": null,
        "endISO": "2026-12-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "platform-window"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "synthrad25",
    "name": "SynthRAD2025 — MRI/CBCT to Synthetic CT",
    "shortName": "SynthRAD2025",
    "venue": "MICCAI 2025 · post-challenge benchmark",
    "platform": "grand-challenge.org",
    "url": "https://synthrad2025.grand-challenge.org/",
    "statusNote": "Post-challenge submissions are open. The organizer rules specify 1 Sep 2025–15 Mar 2030; the platform API shows a one-day later end. The catalog uses the earlier organizer date. Original 2025 prize competition is finished.",
    "dataAvailable": "on-registration",
    "taskType": [
      "image translation",
      "reconstruction"
    ],
    "modality": [
      "MRI",
      "CBCT",
      "CT"
    ],
    "anatomy": "head and neck / thorax / abdomen",
    "dimensionality": "3D",
    "numCases": "890 MRI–CT pairs and 1,472 CBCT–CT pairs across five European centres (all splits)",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Original 2025 awards: €875 / €550 / €325 per task; no new post-challenge cash award announced",
    "overview": "Generate synthetic planning CT from MRI or CBCT. Public data have centre-specific licences; centre D requires separate approval and limited challenge-only use.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "SynthRAD2025 organizer overview",
        "url": "https://synthrad2025.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "rules",
        "label": "SynthRAD2025 post-challenge schedule and centre-specific licences",
        "url": "https://synthrad2025.grand-challenge.org/rules/",
        "type": "platform",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "dataset",
        "label": "SynthRAD2025 actual cohort and release schedule",
        "url": "https://zenodo.org/records/14918089",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "post-challenge",
        "type": "leaderboard",
        "label": "Post-challenge algorithm evaluation",
        "startISO": "2025-09-01",
        "endISO": "2030-03-15",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "rules"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "uls23",
    "name": "ULS23 — Universal 3D Lesion Segmentation",
    "shortName": "ULS23",
    "venue": "MICCAI 2023 · continuous benchmark",
    "platform": "grand-challenge.org",
    "url": "https://uls23.grand-challenge.org/",
    "statusNote": "The organizer reopened the test leaderboard in March 2025 and added extended-inference leaderboards on 11 Oct 2026. These allow up to two hours of inference; no new cash prize round is announced.",
    "dataAvailable": "public",
    "taskType": [
      "segmentation"
    ],
    "modality": [
      "CT"
    ],
    "anatomy": "multi-organ lesions",
    "dimensionality": "3D",
    "numCases": "Six public data releases; includes 750 newly annotated DeepLesion lesions plus bone/pancreas and processed public cohorts",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Research benchmarking; no current cash award announced",
    "overview": "Segment arbitrary CT lesions from cropped volumes of interest. The organizer repository links the six imaging releases, labels and reference model.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "ULS23 October 2026 leaderboard update",
        "url": "https://uls23.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "ULS23 official imaging releases, labels and baseline",
        "url": "https://github.com/DIAGNijmegen/ULS23",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      }
    ],
    "phases": [
      {
        "id": "benchmark",
        "type": "leaderboard",
        "label": "Continuous lesion-segmentation evaluation",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": true,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "picai22",
    "name": "PI-CAI — Prostate MRI Detection Benchmark",
    "shortName": "PI-CAI",
    "venue": "MICCAI 2022 · continuous benchmark",
    "platform": "grand-challenge.org",
    "url": "https://pi-cai.grand-challenge.org/",
    "statusNote": "The public validation/tuning leaderboard continues beyond the original 2022 competition. The current platform reports OPEN; this listing does not reopen the original closed-testing awards or reader study.",
    "dataAvailable": "public",
    "taskType": [
      "detection",
      "classification"
    ],
    "modality": [
      "MRI"
    ],
    "anatomy": "prostate",
    "dimensionality": "3D",
    "numCases": "1,500 public MRI exams from 1,476 patients; 100 hidden tuning / 1,000 hidden test exams",
    "datasetSizeGB": 26.869,
    "scale": "large",
    "prizes": "Continuous benchmarking; original competition awards are completed",
    "overview": "Detect clinically significant prostate cancer in biparametric MRI. Public training scans use a CC BY-NC 4.0 licence; human labels are incomplete for part of the positive cohort.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "PI-CAI organizer overview",
        "url": "https://pi-cai.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "PI-CAI cohort definitions and annotation limitations",
        "url": "https://pi-cai.grand-challenge.org/DATA/",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "download",
        "label": "PI-CAI public training images and licence",
        "url": "https://zenodo.org/records/6624726",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "design",
        "label": "Registered design: continuous validation/tuning after 2022",
        "url": "https://zenodo.org/records/6522364",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "platform-status",
        "label": "PI-CAI current public platform status",
        "url": "https://grand-challenge.org/api/v1/challenges/PI-CAI/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "benchmark",
        "type": "leaderboard",
        "label": "Continuous validation and tuning",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": true,
        "state": "active",
        "sourceIds": [
          "design",
          "platform-status"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "cellseg22",
    "name": "NeurIPS CellSeg — Multi-Modality Cell Segmentation",
    "shortName": "NeurIPS CellSeg",
    "venue": "NeurIPS 2022 · continuous benchmark",
    "platform": "grand-challenge.org",
    "url": "https://neurips22-cellseg.grand-challenge.org/",
    "statusNote": "The organizer maintains a sustainable benchmark with up to three submissions per day, and the platform reports OPEN. The original NeurIPS 2022 competition and prizes are completed.",
    "dataAvailable": "public",
    "taskType": [
      "instance segmentation"
    ],
    "modality": [
      "Microscopy"
    ],
    "anatomy": "cells",
    "dimensionality": "2D",
    "numCases": "1,000 labelled + 1,725 unlabelled training images; 101 tuning / 422 test images",
    "datasetSizeGB": 21.341,
    "scale": "large",
    "prizes": "Continuous research benchmark; no new cash prize round announced",
    "overview": "Generalist cell-instance segmentation across brightfield, fluorescence, phase-contrast and DIC microscopy. Public images and masks use a CC BY-NC-ND licence.",
    "prizeType": "recognition",
    "venueFamily": "NeurIPS",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "CellSeg ongoing submission instructions",
        "url": "https://neurips22-cellseg.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "CellSeg public dataset, licence and sustainable benchmark statement",
        "url": "https://zenodo.org/records/10719375",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "publication",
        "label": "Organizer publication: exact train/tuning/test image counts",
        "url": "https://cimini-lab.broadinstitute.org/files/ciminilab/files/the_multimodality_cell_segmentation.pdf",
        "type": "publication",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "platform-status",
        "label": "CellSeg current public platform status",
        "url": "https://grand-challenge.org/api/v1/challenges/NeurIPS22-CellSeg/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "benchmark",
        "type": "leaderboard",
        "label": "Continuous cell segmentation evaluation",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": true,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "toothfairy3",
    "name": "ToothFairy3 — Dental CBCT Segmentation Benchmark",
    "shortName": "ToothFairy3",
    "venue": "MICCAI 2025 · ODIN post-challenge benchmark",
    "platform": "grand-challenge.org",
    "url": "https://toothfairy3.grand-challenge.org/",
    "statusNote": "The platform currently accepts post-challenge submissions for both tasks. The operational window ends 31 Dec 2030 at 23:00 UTC. The 2025 prize competition closed 24 Aug 2025; new submissions do not reopen its awards.",
    "dataAvailable": "on-registration",
    "taskType": [
      "segmentation",
      "interactive segmentation"
    ],
    "modality": [
      "CBCT"
    ],
    "anatomy": "teeth / maxillofacial structures",
    "dimensionality": "3D",
    "numCases": "77-class segmentation and bilateral inferior-alveolar-canal tasks; scan count not verified",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Original 2025 awards: €1,000 / €500 / €300 per task; no new cash award announced",
    "overview": "Segment maxillofacial anatomy or interactively segment the inferior alveolar canal in 0.3 mm isotropic CBCT. Training data require sign-up and use CC BY-NC-SA; test images remain private.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "ToothFairy3 organizer and post-challenge phases",
        "url": "https://toothfairy3.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "ToothFairy3 data access, format and licence",
        "url": "https://toothfairy3.grand-challenge.org/dataset/",
        "type": "dataset",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "awards",
        "label": "ToothFairy3 original awards and scoring",
        "url": "https://toothfairy3.grand-challenge.org/ranking-prizes/",
        "type": "platform",
        "lastCheckedISO": "2026-10-25"
      },
      {
        "id": "platform-status",
        "label": "ToothFairy3 public operational window",
        "url": "https://grand-challenge.org/api/v1/challenges/ToothFairy3/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "post-challenge",
        "type": "leaderboard",
        "label": "Post-challenge segmentation submissions",
        "startISO": null,
        "endISO": "2030-12-31",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "platform-status"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "celltracking",
    "name": "Cell Tracking Challenge — Tracking, Segmentation and Linking",
    "shortName": "Cell Tracking / Linking",
    "venue": "ISBI 2027 · continuous benchmark",
    "platform": "Cell Tracking Challenge",
    "url": "https://celltrackingchallenge.net/",
    "statusNote": "Eighth edition confirmed for ISBI 2027. Online submissions are evaluated monthly. Cell Linking opened on 15 Oct 2026; tracking and segmentation also accept ongoing submissions. Public data do not require registration, but submitting requires an account requested by email. No fixed final deadline is published.",
    "dataAvailable": "public",
    "taskType": [
      "segmentation",
      "tracking",
      "cell linking"
    ],
    "modality": [
      "Microscopy"
    ],
    "anatomy": "cells and nuclei",
    "dimensionality": "2D+t / 3D+t",
    "numCases": "20 dataset collections: 10 2D+t and 10 3D+t; sequence and frame counts vary",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Ongoing research benchmark; no new cash prize round announced",
    "overview": "Compare cell/nucleus segmentation, tracking and linking on real and synthetic time-lapse microscopy. Executable algorithms and method descriptions are required. Data use outside the challenge and commercial use require explicit permission; redistribution is forbidden.",
    "prizeType": "recognition",
    "venueFamily": "ISBI",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "Cell Tracking benchmark and monthly evaluation",
        "url": "https://celltrackingchallenge.net/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "news",
        "label": "Cell Linking opened for online submissions on 15 Oct 2026",
        "url": "https://celltrackingchallenge.net/news/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "submissions",
        "label": "Submission formats, executable requirements and evaluation resources",
        "url": "https://celltrackingchallenge.net/submission-of-results/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "registration",
        "label": "Registration process and account conditions",
        "url": "https://celltrackingchallenge.net/registration/",
        "type": "organizer",
        "lastCheckedISO": "2026-11-11"
      },
      {
        "id": "dataset",
        "label": "Dataset access and use restrictions",
        "url": "https://celltrackingchallenge.net/datasets/",
        "type": "organizer",
        "lastCheckedISO": "2026-10-26"
      },
      {
        "id": "data-2d",
        "label": "Ten 2D time-lapse dataset collections",
        "url": "https://celltrackingchallenge.net/2d-datasets/",
        "type": "organizer",
        "lastCheckedISO": "2026-10-26"
      },
      {
        "id": "data-3d",
        "label": "Ten 3D time-lapse dataset collections",
        "url": "https://celltrackingchallenge.net/3d-datasets/",
        "type": "organizer",
        "lastCheckedISO": "2026-10-26"
      },
      {
        "id": "programme",
        "label": "ISBI 2027 challenge programme",
        "url": "https://biomedicalimaging.org/2027/challenges/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "tracking-segmentation",
        "type": "leaderboard",
        "label": "Monthly tracking and segmentation evaluation",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": true,
        "state": "active",
        "sourceIds": [
          "official",
          "submissions"
        ]
      },
      {
        "id": "linking",
        "type": "leaderboard",
        "label": "Monthly cell linking evaluation",
        "startISO": "2026-10-15",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": true,
        "state": "active",
        "sourceIds": [
          "news",
          "submissions"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "drac22",
    "name": "DRAC — Diabetic Retinopathy Analysis",
    "shortName": "DRAC",
    "venue": "MICCAI 2022 · post-challenge benchmark",
    "platform": "grand-challenge.org",
    "url": "https://drac22.grand-challenge.org/post-challenge-submission/",
    "statusNote": "Post-challenge registration and prediction submissions are supported by the organizer instructions, and the platform reports OPEN. The original 2022 competition is finished; no new fixed deadline or cash award is announced.",
    "dataAvailable": "public",
    "taskType": [
      "segmentation",
      "classification",
      "image quality assessment"
    ],
    "modality": [
      "OCT-A"
    ],
    "anatomy": "retina",
    "dimensionality": "2D",
    "numCases": "Segmentation: 109 train / 65 test images; quality: 665 / 438; DR grading: 611 / 386 (task sets are not summed as unique patients)",
    "datasetSizeGB": 2.239,
    "scale": "medium",
    "prizes": "Ongoing research benchmark; no new cash prize round announced",
    "overview": "Segment diabetic retinopathy lesions, assess image quality and grade DR on ultra-wide OCT angiography. Training and test images plus training labels are public; test labels remain hidden. Join Grand Challenge before submitting predictions.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "DRAC post-challenge entry and submission instructions",
        "url": "https://drac22.grand-challenge.org/post-challenge-submission/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "data",
        "label": "DRAC task-specific training and test counts",
        "url": "https://drac22.grand-challenge.org/Data/",
        "type": "platform",
        "lastCheckedISO": "2026-10-26"
      },
      {
        "id": "dataset",
        "label": "Public DRAC dataset; three ZIP files total 2.239 GB",
        "url": "https://zenodo.org/records/10280358",
        "type": "dataset",
        "lastCheckedISO": "2026-10-26"
      },
      {
        "id": "platform-status",
        "label": "DRAC current platform status",
        "url": "https://grand-challenge.org/api/v1/challenges/DRAC22/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "benchmark",
        "type": "leaderboard",
        "label": "Post-challenge evaluation: three tasks",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": true,
        "state": "active",
        "sourceIds": [
          "official",
          "platform-status"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "amos22",
    "name": "AMOS22 — Multi-Modality Abdominal Multi-Organ Segmentation",
    "shortName": "AMOS22",
    "venue": "MICCAI 2022 · post-challenge benchmark",
    "platform": "grand-challenge.org",
    "url": "https://amos22.grand-challenge.org/",
    "statusNote": "Organizer offers regular test-set submissions after the original competition; the platform reports OPEN. Its far-future operational end date is not a participant deadline. The newer AMOS site has placeholder leaderboards, so use the existing Grand Challenge evaluation. Original 2022 prizes are historical.",
    "dataAvailable": "public",
    "taskType": [
      "segmentation"
    ],
    "modality": [
      "CT",
      "MRI"
    ],
    "anatomy": "abdominal organs",
    "dimensionality": "3D",
    "numCases": "600 labelled scans: 500 CT + 100 MRI; 15 organs",
    "datasetSizeGB": 24.234,
    "scale": "large",
    "prizes": "Ongoing research benchmark; no new cash prize round announced",
    "overview": "Evaluate abdominal multi-organ segmentation in CT-only and combined CT/MRI tracks. Public release contains 600 labelled scans; supplementary unlabelled cohorts are separate. The organizer warns that the public archive differs from original contest packaging.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "AMOS organizer post-challenge test-submission announcement",
        "url": "https://amos22.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "instructions",
        "label": "Public download and original packaging caveat",
        "url": "https://amos22.grand-challenge.org/Instructions/",
        "type": "platform",
        "lastCheckedISO": "2026-10-26"
      },
      {
        "id": "dataset",
        "label": "AMOS labelled archive and metadata: 24.234 GB",
        "url": "https://zenodo.org/records/7262581",
        "type": "dataset",
        "lastCheckedISO": "2026-10-26"
      },
      {
        "id": "platform-status",
        "label": "AMOS regular evaluation remains OPEN",
        "url": "https://grand-challenge.org/api/v1/challenges/AMOS22/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "new-site",
        "label": "New AMOS dataset overview; AMOS-MM is a separate benchmark",
        "url": "https://era-ai-biomed.github.io/amos/dataset.html",
        "type": "organizer",
        "lastCheckedISO": "2026-10-26"
      }
    ],
    "phases": [
      {
        "id": "benchmark",
        "type": "leaderboard",
        "label": "Regular CT and CT/MRI test evaluation",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": true,
        "state": "active",
        "sourceIds": [
          "official",
          "platform-status"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "imageclefcaption27",
    "name": "ImageCLEFmedical Caption 2027",
    "shortName": "ImageCLEF Caption",
    "venue": "CLEF / ImageCLEF 2027",
    "platform": "ImageCLEF organizer",
    "url": "https://www.imageclef.org/2027/medical/caption",
    "statusNote": "Registration planned for January, exact date pending. Development data 15 Feb, test data 19 Apr, participant runs due 30 Apr 2027.",
    "dataAvailable": "not-yet-released",
    "taskType": [
      "caption generation",
      "concept detection"
    ],
    "modality": [
      "Radiology images"
    ],
    "anatomy": "multi-organ radiology",
    "dimensionality": "2D images + text",
    "numCases": "2027 dataset count not yet published",
    "datasetSizeGB": null,
    "scale": "unknown",
    "prizes": "2027 awards not yet published",
    "overview": "Detect medical concepts and generate captions for radiology images. The organizers describe ROCOv2 and publish separate baselines for both tasks.",
    "prizeType": "none",
    "venueFamily": "ImageCLEF",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "Official 2027 task and schedule",
        "url": "https://www.imageclef.org/2027/medical/caption",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "programme",
        "label": "ImageCLEF 2027 programme",
        "url": "https://www.imageclef.org/2027",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "January 2027 registration (day pending)",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "programme"
        ]
      },
      {
        "id": "submission",
        "type": "final-submission",
        "label": "Participant runs",
        "startISO": "2027-04-19",
        "endISO": "2027-04-30",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "CLEF conference in Bucharest",
        "startISO": "2027-09-14",
        "endISO": "2027-09-17",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "data-release",
        "type": "data-release",
        "label": "Development data",
        "startISO": "2027-02-15",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "imageclefgans27",
    "name": "ImageCLEFmedical GANs 2027",
    "shortName": "ImageCLEF GANs",
    "venue": "CLEF / ImageCLEF 2027",
    "platform": "ImageCLEF organizer",
    "url": "https://www.imageclef.org/2027/medical/gans",
    "statusNote": "Entry, data releases and run deadlines are pending. CLEF takes place 14–17 Sep 2027 in Bucharest.",
    "dataAvailable": "not-yet-released",
    "taskType": [
      "generation",
      "privacy evaluation",
      "classification"
    ],
    "modality": [
      "Medical images"
    ],
    "anatomy": "multi-organ",
    "dimensionality": "Not yet specified",
    "numCases": "2027 dataset count not yet published",
    "datasetSizeGB": null,
    "scale": "unknown",
    "prizes": "2027 awards not yet published",
    "overview": "Investigate whether generative models retain traces of real medical training images. The 2027 edition is announced, but individual subtasks, modalities, datasets and scoring are still TBA; previous editions must not supply current rules.",
    "prizeType": "none",
    "venueFamily": "ImageCLEF",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "Official 2027 task and schedule",
        "url": "https://www.imageclef.org/2027/medical/gans",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "programme",
        "label": "ImageCLEF 2027 programme",
        "url": "https://www.imageclef.org/2027",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "2027 registration — date TBA",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "programme"
        ]
      },
      {
        "id": "submission",
        "type": "final-submission",
        "label": "2027 participant runs — deadline TBA",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "CLEF conference in Bucharest",
        "startISO": "2027-09-14",
        "endISO": "2027-09-17",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "medvqagi27",
    "name": "ImageCLEF MEDVQA-GI 2027",
    "shortName": "MEDVQA-GI",
    "venue": "CLEF / ImageCLEF 2027",
    "platform": "ImageCLEF organizer",
    "url": "https://www.imageclef.org/2027/medical/medvqa-gi",
    "statusNote": "Entry, data releases and run deadlines are pending. CLEF takes place 14–17 Sep 2027 in Bucharest. Complete the general registration form and email the organizers. No Ai4Media account required.",
    "dataAvailable": "not-yet-released",
    "taskType": [
      "visual-question-answering",
      "multimodal reasoning"
    ],
    "modality": [
      "Endoscopy"
    ],
    "anatomy": "gastrointestinal tract",
    "dimensionality": "2D images + text",
    "numCases": "2027 dataset count not yet published",
    "datasetSizeGB": null,
    "scale": "unknown",
    "prizes": "2027 awards not yet published",
    "overview": "Answer clinically grounded GI endoscopy questions with explainable, safe multimodal reasoning. Exact subtasks, data, metrics and deadlines are TBA. The organizer says this task does not use Ai4Media evaluation.",
    "prizeType": "none",
    "venueFamily": "ImageCLEF",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "Official 2027 task and schedule",
        "url": "https://www.imageclef.org/2027/medical/medvqa-gi",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "programme",
        "label": "ImageCLEF 2027 programme",
        "url": "https://www.imageclef.org/2027",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "2027 registration — date TBA",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "programme"
        ]
      },
      {
        "id": "submission",
        "type": "final-submission",
        "label": "2027 participant runs — deadline TBA",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "CLEF conference in Bucharest",
        "startISO": "2027-09-14",
        "endISO": "2027-09-17",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "mediqa-magic27",
    "name": "ImageCLEF MEDIQA-MAGIC 2027",
    "shortName": "MEDIQA-MAGIC",
    "venue": "CLEF / ImageCLEF 2027",
    "platform": "ImageCLEF organizer",
    "url": "https://www.imageclef.org/2027/medical/mediqa",
    "statusNote": "Entry, data releases and run deadlines are pending. CLEF takes place 14–17 Sep 2027 in Bucharest.",
    "dataAvailable": "not-yet-released",
    "taskType": [
      "segmentation",
      "visual-question-answering",
      "response generation"
    ],
    "modality": [
      "Clinical photography"
    ],
    "anatomy": "skin",
    "dimensionality": "2D images + text",
    "numCases": "2027 dataset count not yet published",
    "datasetSizeGB": null,
    "scale": "unknown",
    "prizes": "2027 awards not yet published",
    "overview": "Combine dermatology images with clinical narratives and queries to generate lesion segmentations and clinical answers. The third edition is announced; exact subtasks, data and evaluation are not yet published.",
    "prizeType": "none",
    "venueFamily": "ImageCLEF",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "Official 2027 task and schedule",
        "url": "https://www.imageclef.org/2027/medical/mediqa",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "programme",
        "label": "ImageCLEF 2027 programme",
        "url": "https://www.imageclef.org/2027",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "2027 registration — date TBA",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "programme"
        ]
      },
      {
        "id": "submission",
        "type": "final-submission",
        "label": "2027 participant runs — deadline TBA",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "event",
        "type": "event",
        "label": "CLEF conference in Bucharest",
        "startISO": "2027-09-14",
        "endISO": "2027-09-17",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "stp26",
    "name": "STP Challenge 2026 — Spatial transcriptomics and proteomics",
    "shortName": "STP 2026",
    "venue": "HKUST · Fudan University · Bioinformatics Society of Hong Kong",
    "platform": "Codabench",
    "url": "https://wang-lab.hkust.edu.hk/others/STPChallenge2026/index.html",
    "statusNote": "Individual interest form available from 5 Dec. Formal team entry follows launch on 20 Dec. One team per research group, up to three members. Students need supervisor permission. Data and scoring links pending.",
    "dataAvailable": "not-yet-released",
    "taskType": [
      "prediction"
    ],
    "modality": [
      "Tissue imaging",
      "Spatial transcriptomics",
      "Spatial proteomics"
    ],
    "anatomy": "Unspecified",
    "dimensionality": "Spatial",
    "numCases": "Paired datasets, counts pending",
    "datasetSizeGB": null,
    "scale": "unknown",
    "prizes": "No prize announced",
    "overview": "Predict spatial protein abundance from RNA with or without tissue images, or predict gene expression from proteins. Data agreement required. Docker archive and methods paper must be releasable publicly. Top teams must publish code. Independent publications require provider consent.",
    "prizeType": "none",
    "venueFamily": "STP",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "STP tracks, timeline and rules",
        "url": "https://wang-lab.hkust.edu.hk/others/STPChallenge2026/index.html",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "form",
        "label": "Individual interest form",
        "url": "https://ust.az1.qualtrics.com/jfe/form/SV_6yX6egA85d3ZTZI",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Individual pre-registration only",
        "startISO": "2026-12-05",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "form"
        ]
      },
      {
        "id": "development",
        "type": "development",
        "label": "Data release and development",
        "startISO": "2026-12-20",
        "endISO": "2027-02-20",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Testing, Docker archive and methods paper",
        "startISO": "2027-02-21",
        "endISO": "2027-03-05",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "agentus27",
    "name": "Agent-Based Multimodal Learning for Ultrasound Analysis",
    "shortName": "Agent-based ultrasound",
    "venue": "ISBI 2027",
    "platform": "TBA",
    "url": "https://biomedicalimaging.org/2027/challenges/",
    "statusNote": "ISBI lists the challenge. Participant portal and entry dates pending.",
    "dataAvailable": "unknown",
    "taskType": [
      "segmentation",
      "classification",
      "detection",
      "question answering"
    ],
    "modality": [
      "Ultrasound"
    ],
    "anatomy": "multiple",
    "dimensionality": "2D, video and 3D",
    "numCases": "Not confirmed",
    "datasetSizeGB": null,
    "scale": "unknown",
    "prizes": "No prize confirmed",
    "overview": "The FMC-UIA extension covers images, videos and volumes, including biometry and reasoning across ultrasound tasks.",
    "prizeType": "none",
    "venueFamily": "ISBI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "Agent-based ultrasound organizer page",
        "url": "https://biomedicalimaging.org/2027/challenges/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Registration dates pending",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "endodepthx27",
    "name": "EndoDepth-X — Endoscopic Depth Estimation",
    "shortName": "EndoDepth-X",
    "venue": "ISBI 2027",
    "platform": "Synapse",
    "url": "https://www.synapse.org/Synapse:syn78754691/wiki/644253",
    "statusNote": "ISBI links to a Synapse workspace. Entry and submission dates unconfirmed.",
    "dataAvailable": "unknown",
    "taskType": [
      "depth estimation"
    ],
    "modality": [
      "Endoscopy"
    ],
    "anatomy": "endoscopic field",
    "dimensionality": "Unspecified",
    "numCases": "Not confirmed",
    "datasetSizeGB": null,
    "scale": "unknown",
    "prizes": "No prize confirmed",
    "overview": "Estimate depth under severe image degradation not seen during training.",
    "prizeType": "none",
    "venueFamily": "ISBI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "EndoDepth-X organizer page",
        "url": "https://www.synapse.org/Synapse:syn78754691/wiki/644253",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "programme",
        "label": "ISBI 2027 challenge programme",
        "url": "https://biomedicalimaging.org/2027/challenges/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Registration dates pending",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "programme"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "pankcc27",
    "name": "PANKCC — Pancreatic Cancer Detection and Segmentation on MRI",
    "shortName": "PANKCC",
    "venue": "ISBI 2027",
    "platform": "PINKCC",
    "url": "https://pankcc.pinkcc.com/challenge/timeline",
    "statusNote": "Registration scheduled for 14 Dec. Training data 18 Dec. Public testing starts 8 Jan, private testing 9 Feb. Submission deadline 22 Feb 2027.",
    "dataAvailable": "not-yet-released",
    "taskType": [
      "detection",
      "segmentation"
    ],
    "modality": [
      "MRI"
    ],
    "anatomy": "pancreas",
    "dimensionality": "Unspecified",
    "numCases": "475 training MRI exams, 50 public and 100 private test exams",
    "datasetSizeGB": null,
    "scale": "unknown",
    "prizes": "No prize confirmed",
    "overview": "Detect pancreatic cancer and segment tumors on MRI. From 9 Feb submissions must cover all 150 test exams.",
    "prizeType": "none",
    "venueFamily": "ISBI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "PANKCC organizer page",
        "url": "https://pankcc.pinkcc.com/challenge/timeline",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "programme",
        "label": "ISBI 2027 challenge programme",
        "url": "https://biomedicalimaging.org/2027/challenges/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Scheduled registration opening",
        "startISO": "2026-12-14",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "data-release",
        "type": "data-release",
        "label": "Training data",
        "startISO": "2026-12-18",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Public test submissions",
        "startISO": "2027-01-08",
        "endISO": "2027-02-22",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "final-submission",
        "type": "final-submission",
        "label": "Full test set",
        "startISO": "2027-02-09",
        "endISO": "2027-02-22",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "results",
        "type": "results",
        "label": "Final results",
        "startISO": "2027-02-23",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "thorsynth27",
    "name": "ThorSynth — Synthetic Thoracic CT from Dixon MRI",
    "shortName": "ThorSynth",
    "venue": "ISBI 2027",
    "platform": "Codabench",
    "url": "https://thorsynth.github.io/",
    "statusNote": "Request access by 1 Feb 2027 at 23:59 UTC. Manual approval required. Training release moved to 14 Dec. Testing runs 2–20 Feb.",
    "dataAvailable": "not-yet-released",
    "taskType": [
      "synthesis"
    ],
    "modality": [
      "MRI",
      "CT"
    ],
    "anatomy": "thorax",
    "dimensionality": "3D",
    "numCases": "150–200 MRI–CT triplets planned",
    "datasetSizeGB": null,
    "scale": "unknown",
    "prizes": "Top teams invited to present and co-author the challenge paper",
    "overview": "Generate CT from 3T Dixon MRI for mediastinal or lung reconstruction kernels. One account per team. Team leader signs the data use agreement.",
    "prizeType": "recognition",
    "venueFamily": "ISBI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "ThorSynth organizer page",
        "url": "https://thorsynth.github.io/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "programme",
        "label": "ISBI 2027 challenge programme",
        "url": "https://biomedicalimaging.org/2027/challenges/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "rules",
        "label": "ThorSynth schedule and rules",
        "url": "https://thorsynth.github.io/rules.html",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "platform",
        "label": "ThorSynth team registration",
        "url": "https://www.codabench.org/competitions/18768/",
        "type": "platform",
        "lastCheckedISO": null
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Team registration",
        "startISO": "2026-12-01",
        "endISO": "2027-02-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "official",
          "rules"
        ]
      },
      {
        "id": "data-release",
        "type": "data-release",
        "label": "Training data",
        "startISO": "2026-12-14",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "rules"
        ]
      },
      {
        "id": "validation",
        "type": "validation",
        "label": "Validation opens",
        "startISO": "2027-01-13",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "rules"
        ]
      },
      {
        "id": "test",
        "type": "test",
        "label": "Final test",
        "startISO": "2027-02-02",
        "endISO": "2027-02-20",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "rules"
        ]
      },
      {
        "id": "paper",
        "type": "paper",
        "label": "ISBI paper deadline",
        "startISO": null,
        "endISO": "2027-02-26",
        "startEstimated": false,
        "endEstimated": false,
        "participation": false,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "upcoming",
        "sourceIds": [
          "official",
          "rules"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "lunovo26",
    "name": "LUNOVO26 — Lung Nodule Volumetry",
    "shortName": "LUNOVO26",
    "venue": "LUNOVO 2026",
    "platform": "grand-challenge.org",
    "url": "https://lunovo26.grand-challenge.org/",
    "statusNote": "Only vendors with a CE-certified lung nodule volumetry product may join. A research agreement with Radboudumc is required. No closing date confirmed.",
    "dataAvailable": "evaluation-only",
    "taskType": [
      "volumetry"
    ],
    "modality": [
      "CT"
    ],
    "anatomy": "lung",
    "dimensionality": "3D",
    "numCases": "Not confirmed",
    "datasetSizeGB": null,
    "scale": "unknown",
    "prizes": "No prize confirmed",
    "overview": "Evaluate pulmonary nodule volume measurements on phantom and clinical repeat scans.",
    "prizeType": "none",
    "venueFamily": "Standalone",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "LUNOVO overview",
        "url": "https://lunovo26.grand-challenge.org/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "eligibility",
        "label": "Vendor restrictions",
        "url": "https://lunovo26.grand-challenge.org/how-to-participate/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "timeline",
        "label": "Evaluation phases",
        "url": "https://lunovo26.grand-challenge.org/timeline/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "index",
        "label": "Grand Challenge submission status",
        "url": "https://grand-challenge.org/challenges/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "leaderboard",
        "type": "leaderboard",
        "label": "Vendor evaluation only",
        "startISO": "2026-07-10",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "active",
        "sourceIds": [
          "eligibility",
          "timeline",
          "index"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "puma25",
    "name": "PUMA — Panoptic Segmentation of Nuclei and Tissue in Melanoma",
    "shortName": "PUMA",
    "venue": "Grand Challenge · rolling post-challenge benchmark",
    "platform": "grand-challenge.org",
    "url": "https://puma.grand-challenge.org/",
    "statusNote": "Original competition concluded 15 Apr 2025; transitioned into a rolling post-challenge benchmark open for continuous Docker submissions through 15 Apr 2030.",
    "dataAvailable": "public",
    "taskType": [
      "segmentation"
    ],
    "modality": [
      "Histopathology-WSI"
    ],
    "anatomy": "skin melanoma",
    "dimensionality": "2D",
    "numCases": "315 H&E ROIs (155 primary, 155 metastatic melanoma at 40x)",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Original 2025 awards concluded; rolling post-challenge leaderboard",
    "overview": "Panoptic segmentation of tissue regions and nucleus instances (including tumor-infiltrating lymphocytes) in primary and metastatic melanoma H&E histology.",
    "prizeType": "recognition",
    "venueFamily": "Standalone",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "PUMA Grand Challenge page",
        "url": "https://puma.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "post-challenge",
        "type": "leaderboard",
        "label": "Rolling post-challenge submissions",
        "startISO": "2025-04-15",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": true,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "luna25",
    "name": "LUNA25 — Lung Nodule Analysis 2025",
    "shortName": "LUNA25",
    "venue": "MICCAI 2025 · post-challenge benchmark",
    "platform": "grand-challenge.org",
    "url": "https://luna25.grand-challenge.org/",
    "statusNote": "Closed testing concluded 31 Jul 2025; post-challenge leaderboard remains open on Grand Challenge for continuous algorithm benchmarking.",
    "dataAvailable": "public",
    "taskType": [
      "classification"
    ],
    "modality": [
      "CT"
    ],
    "anatomy": "lung",
    "dimensionality": "3D",
    "numCases": "4,069 NLST baseline LDCT scans (training on Zenodo) + European screening test cohorts",
    "datasetSizeGB": null,
    "scale": "large",
    "prizes": "Original 2025 competition concluded; post-challenge benchmark leaderboard",
    "overview": "Estimate malignancy risk of indeterminate pulmonary nodules (5–15 mm) on low-dose chest CT scans from lung cancer screening trials.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "LUNA25 Grand Challenge page",
        "url": "https://luna25.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "dataset",
        "label": "LUNA25 public NLST imaging dataset (Zenodo)",
        "url": "https://zenodo.org/records/14223624",
        "type": "dataset",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "closed-test",
        "type": "test",
        "label": "Closed testing phase",
        "startISO": "2025-07-01",
        "endISO": "2025-07-31",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "post-challenge",
        "type": "leaderboard",
        "label": "Post-challenge leaderboard",
        "startISO": "2025-08-01",
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": true,
        "state": "active",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "midog25",
    "name": "MIDOG 2025 — Mitosis Domain Generalization",
    "shortName": "MIDOG25",
    "venue": "MICCAI 2025",
    "platform": "grand-challenge.org",
    "url": "https://midog2025.grand-challenge.org/",
    "statusNote": "Final Docker and abstract submissions closed 1 Sep 2025 (extended from 31 Aug). Track 1 covers mitosis detection across domains; Track 2 covers atypical mitosis classification.",
    "dataAvailable": "public",
    "taskType": [
      "detection",
      "classification"
    ],
    "modality": [
      "Histopathology-WSI"
    ],
    "anatomy": "multi-tumor pathology",
    "dimensionality": "2D",
    "numCases": "503 training cases (MIDOG++) + 120 multi-tumor human and veterinary test cases",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Top teams recognized at MICCAI 2025",
    "overview": "Domain-generalizable mitotic figure detection in whole-slide images and classification of normal vs. atypical mitotic figures across human and veterinary tumors.",
    "prizeType": "recognition",
    "venueFamily": "MICCAI",
    "venueType": "conference",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "MIDOG 2025 Grand Challenge page",
        "url": "https://midog2025.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "registration",
        "type": "registration",
        "label": "Participant registration",
        "startISO": null,
        "endISO": "2025-08-14",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      },
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final Docker and abstract submission",
        "startISO": "2025-08-15",
        "endISO": "2025-09-01",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "ai4life-mdc25",
    "name": "AI4Life MDC25 — Microscopy Supervised Denoising",
    "shortName": "AI4Life MDC25",
    "venue": "AI4Life / Euro-BioImaging 2025",
    "platform": "grand-challenge.org",
    "url": "https://ai4life-mdc25.grand-challenge.org/",
    "statusNote": "Final submissions closed 31 Aug 2025 after an extension from 12 Aug 2025.",
    "dataAvailable": "public",
    "taskType": [
      "denoising",
      "restoration"
    ],
    "modality": [
      "Microscopy"
    ],
    "anatomy": "cellular microscopy",
    "dimensionality": "mixed",
    "numCases": "Paired noisy and clean ground-truth biological microscopy datasets",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Community recognition via Euro-BioImaging / AI4Life",
    "overview": "Supervised denoising of biological microscopy images using paired noisy and clean reference acquisitions across diverse imaging modalities.",
    "prizeType": "recognition",
    "venueFamily": "Standalone",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "AI4Life MDC25 Grand Challenge page",
        "url": "https://ai4life-mdc25.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "organizer",
        "label": "AI4Life Challenges portal",
        "url": "https://ai4life.eurobioimaging.eu/challenges/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "final",
        "type": "final-submission",
        "label": "Final submission",
        "startISO": null,
        "endISO": "2025-08-31",
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": true,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official",
          "organizer"
        ]
      }
    ]
  },
  {
    "schemaVersion": 2,
    "id": "ai4life-cidc25",
    "name": "AI4Life CIDC25 — Calcium Imaging Denoising",
    "shortName": "AI4Life CIDC25",
    "venue": "AI4Life / Euro-BioImaging 2025",
    "platform": "grand-challenge.org",
    "url": "https://ai4life-cidc25.grand-challenge.org/",
    "statusNote": "2025 calcium imaging denoising challenge hosted by AI4Life and Euro-BioImaging; competition phase completed.",
    "dataAvailable": "public",
    "taskType": [
      "denoising",
      "restoration"
    ],
    "modality": [
      "Microscopy"
    ],
    "anatomy": "neuronal and cellular activity",
    "dimensionality": "2D+t",
    "numCases": "Synthetic and experimental calcium imaging microscopy recordings",
    "datasetSizeGB": null,
    "scale": "medium",
    "prizes": "Community recognition via Euro-BioImaging / AI4Life",
    "overview": "Denoise calcium imaging microscopy recordings while preserving cell morphology and spatio-temporal neuronal activity traces.",
    "prizeType": "recognition",
    "venueFamily": "Standalone",
    "venueType": "platform",
    "lastVerifiedISO": "2026-12-13",
    "sources": [
      {
        "id": "official",
        "label": "AI4Life CIDC25 Grand Challenge page",
        "url": "https://ai4life-cidc25.grand-challenge.org/",
        "type": "platform",
        "lastCheckedISO": "2026-12-13"
      },
      {
        "id": "organizer",
        "label": "AI4Life Challenges portal",
        "url": "https://ai4life.eurobioimaging.eu/challenges/",
        "type": "organizer",
        "lastCheckedISO": "2026-12-13"
      }
    ],
    "phases": [
      {
        "id": "final",
        "type": "final-submission",
        "label": "2025 competition",
        "startISO": null,
        "endISO": null,
        "startEstimated": false,
        "endEstimated": false,
        "participation": true,
        "acceptingNewTeams": false,
        "rolling": false,
        "state": "completed",
        "sourceIds": [
          "official",
          "organizer"
        ]
      }
    ]
  }
];
