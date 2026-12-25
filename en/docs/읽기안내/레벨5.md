<!-- ky-reader:start -->

[한국어](../../../docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A85.md) · **English** · [View portfolio ↗](https://puvkid.github.io/PUVKID/?lang=en#project=PUVKID&view=level&level=5)

**Reading levels** · [1 Beginner](../levels/level1.md) · [2 Explorer](../levels/level2.md) · [3 Practitioner](../levels/level3.md) · [4 Advanced](../levels/level4.md) · **5 Expert**

<!-- ky-reader:end -->

<p align="left"><img src="../../../assets/shuckle-coding-friends.png" alt="Shuckle and friends coding" width="720" /></p>

[Shuckle WallPaper · Round 6 · LEVEL 5](../round6.md#user-content-reading-level-5) · [한국어 원문](../../../assets/wallpaper/6차/docs/차수설명.md#user-content-reading-level-5)

# Kwak Yunsuk · 곽윤석

<!-- language-choice:start -->
🟣 [한국어](../../../docs/읽기안내/레벨5.md) · **English**
<!-- language-choice:end -->

## LEVEL 5 - Expert

I research computer vision and deep learning and build software.

<details><summary>Choose another reading level</summary>

| Reading level | Focus |
| :--- | :--- |
| **[LEVEL 1 · Beginner](../levels/level1.md)** | Purpose and operation |
| **[LEVEL 2 · Explorer](../levels/level2.md)** | Structure and connections |
| **[LEVEL 3 · Practitioner](../levels/level3.md)** | Preparation, execution, and results |
| **[LEVEL 4 · Advanced](../levels/level4.md)** | Implementation, design, and failures |
| **LEVEL 5 · Expert (current)** | Evidence, protocols, and limitations |

</details>

**For expert reviewers** — Compare **evaluation protocols, measurement evidence, reproducibility conditions, and limitations**. Check whether manuscript claims, public code, and actual observations describe the same scope.

I use Python, C#, Arduino, and Unity. Python supports experiments, data processing, and PC logging; C# supports Windows programs and Unity games.

Arduino reads sensors; Unity creates game scenes and behavior. The project functions below lead to detailed guides at each level.

The same projects, revisions, and sources are covered at each level, which changes the **starting point and depth**.

You do not need to advance through levels to see the material. Project names open the guide at this level.

[Profile home](../../README.md) · [Project index](../../../docs/REVISION_INDEX.md) · [Papers and publication information](../논문목록.md) · [ORCID](https://orcid.org/0009-0004-0207-4000)

## Computer vision

Computers distinguish **types, locations, and whether images show the same person**.

Classification, detection, tracking, geometric measurement, and re-identification are distinct problems, not one accuracy score.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Image classification and privacy** | **Compare lung CT classification under input and feature transformations.** Review image-level split limitations, pseudo-labels, and the distinction between MS-SSIM-based Privacy Score and attack success rate.<br>Do not aggregate manuscript-reported values with later code or revision-specific observations as one result. |
| <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Image classification** | Compare YOLO, ViT, and CNN for normal/defective camera modules. Review metric definitions and inconsistencies between tables, text, and figures in the manuscript.<br>Assess the scope of performance claims, including the absence of external testing and production-line validation. |
| <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/읽기안내/레벨5.md))<br>**Patient re-identification** | **Compare chest X-ray blur and mosaic transformations and re-identification performance.** Review evaluation independence, splits, transformation protocol, and actual execution evidence.<br>Distinguish experimental revisions from interface revisions and do not claim unverified generalization. |
| <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Object detection** | YOLOv8n and image filters locate small balls; layout and count rules determine normal versus defective. Check splits, repeated experiments, evaluation thresholds, and evidence for each filter combination.<br>Compare paper reports with individual run outputs without inventing unsupported rankings between conditions. |
| <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Object detection** | **Integrate pedestrian-environment data and detect eight classes.** Review data sources, class definitions, splits, and independence of test selection.<br>Do not treat reported detection metrics as equivalent evidence of real-world safety. |
| <a id="illegal-dumping-detection-project"></a>[Illegal Dumping Detection Project](https://github.com/PUVKID/Illegal-Dumping-Detection-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/Illegal-Dumping-Detection-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Detection and tracking** | Detect events from stationary-object duration and a person leaving. Compare event definitions, timing criteria, tracking errors, and measurement scope.<br>Separate planned performance from actual evaluation and do not infer unobserved false-positive or false-negative rates. |
| <a id="camera-module-gap-project"></a>[**Camera Module Gap Project**](https://github.com/PUVKID/Camera-Module-Gap-Detection-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/Camera-Module-Gap-Detection-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Geometric alignment and image processing** | **Measure gaps using alignment and region filters.** Review measurement units, alignment reference, sampling, missing/outlier definitions, and comparison criteria.<br>Assess from the manuscript and available materials whether reported processing time validates the whole production process. |

## Vision and language

These projects connect information from drawings to **dialogue and documents**.

Consider visual summaries, language-model inputs and outputs, and evaluation scope.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="drawing-analysis-project"></a>[**Drawing Analysis Project**](https://github.com/PUVKID/Drawing-Analysis-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/Drawing-Analysis-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Detection summaries and dialogue** | Connect YOLO results to GPT dialogue and an analysis PDF. Review how detection signals reach language output and the scope of evaluation.<br>Generated sentences alone do not establish psychological interpretation, diagnosis, or clinical effect. |
| <a id="art-therapy-dialogue-project"></a>[Art Therapy Dialogue Project](https://github.com/PUVKID/Art-Therapy-Dialogue-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/Art-Therapy-Dialogue-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Dialogue and evaluation** | **Build and evaluate dialogue using drawing detection summaries.** Review the published paper's evaluation design, detection-summary signal, user input, and response generation.<br>Compare claims across research stages with the code and consider the absence of clinical validation. |

## Natural language processing

Examine **types and emotional expressions in text**, such as reviews and content.

Distinguish collection scope, labels and review, and aggregation denominators.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="pokémon-brand-analysis-project"></a>[Pokémon Brand Analysis Project](https://github.com/PUVKID/Pokemon-Brand-Analysis-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/Pokemon-Brand-Analysis-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Sentiment and content classification** | **Classify reviews and content and analyze sentiment.** Review selection bias, label reliability, review scope, and denominators.<br>Do not generalize all stored rows as human-reviewed data. |

## Recommender systems

Study how to decide **what to show whom** among many candidates.

Case similarity and graph-filter use of ratings are distinct approaches.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="adhd-play-therapy-project"></a>[**ADHD Play Therapy Project**](https://github.com/PUVKID/ADHD-Play-Therapy-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/ADHD-Play-Therapy-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Case-based reasoning** | **Design play-therapy recommendations based on similar cases.** Review evidence, evaluation plans, and clinical-claim scope for the case-based design.<br>Do not present portions without code or clinical evaluation as proven implementations or effects. |
| <a id="rating-aware-recommendation-project"></a>[Rating Aware Recommendation Project](https://github.com/PUVKID/Rating-Aware-Recommendation-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/Rating-Aware-Recommendation-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Graph signal processing** | **Graph-filter recommendations incorporating ratings.** Review comparison conditions against HiGSP, definitions of F1, MRR, and NDCG, rating thresholds, weights, and splits. Include the Ratings2 ML-1M MRR @10 decrease rather than selecting only favorable metrics. |

## Time-series forecasting and simulated trading

Use chronological prices to **forecast future movements and record simulated trading**.

Distinguish information availability, prediction time, execution time, and real trading.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="upbit-paper-trading-project"></a>[**Upbit Paper Trading Project**](https://github.com/PUVKID/Upbit-Paper-Trading-Project/blob/main/en/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A85.md) ([Korean source](https://github.com/PUVKID/Upbit-Paper-Trading-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Tree ensembles** | A dashboard displaying XGBoost predictions and simulated executions. Review time alignment, information leakage, fees/execution assumptions, and evaluation period.<br>Do not generalize simulated results into actual trading returns or guaranteed future returns. |
| <a id="etf-project"></a>[**ETF Project**](https://github.com/PUVKID/ETF-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/ETF-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Pretrained time-series model** | Further train Chronos-2 and simulate ETF trading in Korean won. Review training/evaluation timing, exchange-rate and execution assumptions, aggregation denominators, and run state after recovery.<br>Distinguish rounded 100.0% from every answer actually being correct, and simulated trading from real trading. |

## Embedded systems and IoT

Small devices connect sensor readings to **screens, lights, and file records**.

Examine device communication, measurement failures, PC collection, and timestamps step by step.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="indoor-air-monitor-project"></a>[**Indoor Air Monitor Project**](https://github.com/PUVKID/Indoor-Air-Monitor-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/Indoor-Air-Monitor-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Sensor communication** | Arduino air-quality measurement and Python CSV logging. Review serial frames, validation, sensor-failure propagation, receipt timestamps, and decision criteria.<br>Do not generalize the project's LED criteria as official environmental or health judgments. |

In the [ICT-IndoorAD](https://github.com/ICT-IndoorAD) collaborative project, I handled Arduino sensor measurements, LCD/LED display, and Python CSV logging. Sensor values appear on a small LCD and LEDs and are recorded with timestamps in a CSV file on the PC. Code is also available in the [repository for my contribution](https://github.com/ICT-IndoorAD/Yunsuk-Kwak).

## Desktop software

Build Windows tools that **show task status or assist document conversion**.

Consider record sources, processing status, external dependencies, and user-confirmation boundaries.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="flipring-project"></a>[**FlipRing Project**](https://github.com/PUVKID/FlipRing-File-Converter-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/FlipRing-File-Converter-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Document processing** | A Windows app for conversion, PDF editing, and OCR. Review original preservation, format-specific conversion reliability, interruption/retry, and error propagation.<br>Distinguish a completion indicator from verification of preserved content and formatting. |
| <a id="codex-orbit"></a>[**Codex Orbit**](https://github.com/PUVKID/Codex-Orbit/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/Codex-Orbit/blob/main/docs/읽기안내/레벨5.md))<br>**Desktop widget and notifications** | A Windows widget displaying local Codex task status and model changes. Review the source, freshness, and error handling of observations and whether display matches actual execution.<br>Do not treat a reserved next-revision design as a currently implemented or approved result. |

## Android automation

Programs read a mobile screen and **perform touches according to specified conditions**.

Distinguish recognition, decision, execution, and stopping boundaries, and device-specific verification scope.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="pxe-project"></a>[**PXE Project**](https://github.com/PUVKID/PXE-Touch-Macro-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/PXE-Touch-Macro-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Accessibility and screen recognition** | Conditional touch automation based on screen text and accessibility information. Review observation delay, state synchronization, device-specific coordinates/accessibility differences, and stop guarantees.<br>Distinguish actual single-device evidence from unverified behavior on other devices. |

## Game programming

Implement flows where **game state, rewards, and screens change** in response to player actions.

Check scenes, state transitions, timing, saves, and UI behavior together.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="hole-it-project"></a>[**Hole It Project**](https://github.com/PUVKID/Hole-It-Game-Project/blob/main/en/docs/levels/level5.md) ([Korean source](https://github.com/PUVKID/Hole-It-Game-Project/blob/main/docs/읽기안내/레벨5.md))<br>**Unity gameplay** | **A game in which the player grows by absorbing objects.** Review frame/time conditions, duplicate rewards, end/pause races, and local-state preservation.<br>Distinguish configuration values from measured performance and implementation scope from playtest coverage. |

## Reading revisions and source material

| Order | Read | Relationship to check |
| ---: | :--- | :--- |
| 1 | **Project purpose, inputs, and outputs** | Start here. Connect what is received, how it is processed, and what is produced. |
| 2 | **Revision documents at the same level** | Revisions 1 and 2 are development or experimental history; LEVEL 1 and 2 are reading levels. |
| 3 | **Folders, full comparisons, code, and papers** | Open these as needed to check evidence.<br>Do not count earlier manuscripts from the same research as separate publications. |
| 4 | **Observed results and limitations** | Read together.<br>Planning, implementation, execution, measurement, and publication are distinct states; one does not prove another. |

**When reading numbers:** Check conditions and units with accuracy, time, and sample counts. Do not combine manuscript values with later experimental results; distinguish rounded summaries from stored original values.

[LEVEL 1 - Beginner](../levels/level1.md) · [LEVEL 2 - Explorer](../levels/level2.md) · [LEVEL 3 - Practitioner](../levels/level3.md) · [LEVEL 4 - Advanced](../levels/level4.md) · LEVEL 5 - Expert

<div align="center">

## Statistical Learning · Measurement Checks

</div>

| Project | Focus |
| :--- | :--- |
| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/en/docs/levels/level5.md) | Check exact metrics, fixed-model intervals and ordinal configural-fit limits. |
