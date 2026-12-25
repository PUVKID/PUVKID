<!-- ky-reader:start -->

[한국어](../../../docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A84.md) · **English** · [View portfolio ↗](https://puvkid.github.io/PUVKID/?lang=en#project=PUVKID&view=level&level=4)

**Reading levels** · [1 Beginner](../levels/level1.md) · [2 Explorer](../levels/level2.md) · [3 Practitioner](../levels/level3.md) · **4 Advanced** · [5 Expert](../levels/level5.md)

<!-- ky-reader:end -->

<p align="left"><img src="../../../assets/shuckle-coding-friends.png" alt="Shuckle and friends coding" width="720" /></p>

[Shuckle WallPaper · Round 6 · LEVEL 4](../round6.md#user-content-reading-level-4) · [한국어 원문](../../../assets/wallpaper/6차/docs/차수설명.md#user-content-reading-level-4)

# Kwak Yunsuk · 곽윤석

<!-- language-choice:start -->
🟣 [한국어](../../../docs/읽기안내/레벨4.md) · **English**
<!-- language-choice:end -->

## LEVEL 4 - Advanced

I research computer vision and deep learning and build software.

<details><summary>Choose another reading level</summary>

| Reading level | Focus |
| :--- | :--- |
| **[LEVEL 1 · Beginner](../levels/level1.md)** | Purpose and operation |
| **[LEVEL 2 · Explorer](../levels/level2.md)** | Structure and connections |
| **[LEVEL 3 · Practitioner](../levels/level3.md)** | Preparation, execution, and results |
| **LEVEL 4 · Advanced (current)** | Implementation, design, and failures |
| **[LEVEL 5 · Expert](../levels/level5.md)** | Evidence, protocols, and limitations |

</details>

**For those studying and extending implementations** — Examine **module boundaries, design choices, failure handling, and experimental conditions**. Consider how a proposed change affects other stages and interpretation of results.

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
| <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Image classification and privacy** | **Compare lung CT classification under input and feature transformations.** Trace input transformations versus edge/cloud splitting and `pool1_pool` feature blur.<br>Consider how data splitting, result-reuse branches, reconstruction evaluation, and incomplete or alternative execution paths affect interpretation. |
| <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Image classification** | Compare YOLO, ViT, and CNN for normal/defective camera modules. Read model F1, time, and size together and examine discrepancies between text, graphs, and tables.<br>Distinguish validation for manufacturing deployment from the manuscript's classification experiment. |
| <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/읽기안내/레벨4.md))<br>**Patient re-identification** | **Compare chest X-ray blur and mosaic transformations and re-identification performance.** Examine patient separation, transformation coordinates, denominators, and dashboard connections. Consider the effect of CUDA interruption and interface changes on result reuse. |
| <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Object detection** | YOLOv8n and image filters locate small balls; layout and count rules determine normal versus defective. Trace preprocessing, small-object detection, condition-specific output paths, and settings.<br>Do not confuse preprocessing effects with data or training-condition effects. |
| <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Object detection** | **Integrate pedestrian-environment data and detect eight classes.** Trace labels across sources, class mapping, and training/evaluation choices.<br>Consider differences in data quality and the interpretive effect of test-based selection. |
| <a id="illegal-dumping-detection-project"></a>[Illegal Dumping Detection Project](https://github.com/PUVKID/Illegal-Dumping-Detection-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/Illegal-Dumping-Detection-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Detection and tracking** | Detect events from stationary-object duration and a person leaving. Examine tracking state, timing conditions, event transitions, settings, and output boundaries.<br>Use code and revision records to assess occlusion, reappearance, and stationary-object decisions. |
| <a id="camera-module-gap-project"></a>[**Camera Module Gap Project**](https://github.com/PUVKID/Camera-Module-Gap-Detection-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/Camera-Module-Gap-Detection-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Geometric alignment and image processing** | **Measure gaps using alignment and region filters.** Examine dynamic ROI alignment, filter combinations, binarization, and aggregation across sample lines.<br>Means, deviations, missing values, outliers, and image-quality metrics describe different issues. |

## Vision and language

These projects connect information from drawings to **dialogue and documents**.

Consider visual summaries, language-model inputs and outputs, and evaluation scope.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="drawing-analysis-project"></a>[**Drawing Analysis Project**](https://github.com/PUVKID/Drawing-Analysis-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/Drawing-Analysis-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Detection summaries and dialogue** | Connect YOLO results to GPT dialogue and an analysis PDF. Trace detection, summary format, prompt construction, dialogue state, and document-generation boundaries.<br>Also check input errors, detection failures, and external-service dependencies. |
| <a id="art-therapy-dialogue-project"></a>[Art Therapy Dialogue Project](https://github.com/PUVKID/Art-Therapy-Dialogue-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/Art-Therapy-Dialogue-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Dialogue and evaluation** | **Build and evaluate dialogue using drawing detection summaries.** Examine the Gradio interface, detection-success summary, GPT-4o-mini input, and response evaluation.<br>Distinguish evidence of implementation, dialogue quality, and clinical effectiveness. |

## Natural language processing

Examine **types and emotional expressions in text**, such as reviews and content.

Distinguish collection scope, labels and review, and aggregation denominators.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="pokémon-brand-analysis-project"></a>[Pokémon Brand Analysis Project](https://github.com/PUVKID/Pokemon-Brand-Analysis-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/Pokemon-Brand-Analysis-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Sentiment and content classification** | **Classify reviews and content and analyze sentiment.** Trace collection scope, duplicates, labeling, reviewed samples, and aggregation.<br>Account for differing sample counts across data types when comparing results. |

## Recommender systems

Study how to decide **what to show whom** among many candidates.

Case similarity and graph-filter use of ratings are distinct approaches.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="adhd-play-therapy-project"></a>[**ADHD Play Therapy Project**](https://github.com/PUVKID/ADHD-Play-Therapy-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/ADHD-Play-Therapy-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Case-based reasoning** | **Design play-therapy recommendations based on similar cases.** Examine boundaries of case representation, similarity, recommendation rules, and feedback incorporation.<br>Distinguish documented steps from the scope of available implementation and experiments. |
| <a id="rating-aware-recommendation-project"></a>[Rating Aware Recommendation Project](https://github.com/PUVKID/Rating-Aware-Recommendation-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/Rating-Aware-Recommendation-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Graph signal processing** | **Graph-filter recommendations incorporating ratings.** Examine how the two Rating-Aware Graph Filtering adjacency matrices, thresholds, and combination weights affect results.<br>Review both gains and decreases by dataset and metric. |

## Time-series forecasting and simulated trading

Use chronological prices to **forecast future movements and record simulated trading**.

Distinguish information availability, prediction time, execution time, and real trading.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="upbit-paper-trading-project"></a>[**Upbit Paper Trading Project**](https://github.com/PUVKID/Upbit-Paper-Trading-Project/blob/main/en/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A84.md) ([Korean source](https://github.com/PUVKID/Upbit-Paper-Trading-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Tree ensembles** | A dashboard displaying XGBoost predictions and simulated executions. Trace data timestamps, signal acceptance, simulated execution, state control, and recording boundaries.<br>Do not combine prediction output and trading outcomes into one success metric. |
| <a id="etf-project"></a>[**ETF Project**](https://github.com/PUVKID/ETF-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/ETF-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Pretrained time-series model** | Further train Chronos-2 and simulate ETF trading in Korean won. Trace training windows, forecast reference time, won aggregation, execution rules, and CUDA-error recovery boundaries.<br>Separate displayed formatting from calculation values. |

## Embedded systems and IoT

Small devices connect sensor readings to **screens, lights, and file records**.

Examine device communication, measurement failures, PC collection, and timestamps step by step.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="indoor-air-monitor-project"></a>[**Indoor Air Monitor Project**](https://github.com/PUVKID/Indoor-Air-Monitor-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/Indoor-Air-Monitor-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Sensor communication** | Arduino air-quality measurement and Python CSV logging. Trace I2C device sharing, sensor-specific reads, display rotation, worst-grade LED decisions, and CSV validation.<br>Distinguish wiring/device errors from data-format errors. |

In the [ICT-IndoorAD](https://github.com/ICT-IndoorAD) collaborative project, I handled Arduino sensor measurements, LCD/LED display, and Python CSV logging. Sensor values appear on a small LCD and LEDs and are recorded with timestamps in a CSV file on the PC. Code is also available in the [repository for my contribution](https://github.com/ICT-IndoorAD/Yunsuk-Kwak).

## Desktop software

Build Windows tools that **show task status or assist document conversion**.

Consider record sources, processing status, external dependencies, and user-confirmation boundaries.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="flipring-project"></a>[**FlipRing Project**](https://github.com/PUVKID/FlipRing-File-Converter-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/FlipRing-File-Converter-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Document processing** | A Windows app for conversion, PDF editing, and OCR. Examine conversion-engine selection, document-app integration, waiting/failure handling, save boundaries, and UI connections.<br>Do not turn user confirmation into automatic success. |
| <a id="codex-orbit"></a>[**Codex Orbit**](https://github.com/PUVKID/Codex-Orbit/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/Codex-Orbit/blob/main/docs/읽기안내/레벨4.md))<br>**Desktop widget and notifications** | A Windows widget displaying local Codex task status and model changes. Examine boundaries of local status collection, display, settings, and rendering.<br>Check the source of model-change information and the effects of revision-specific UI changes. |

## Android automation

Programs read a mobile screen and **perform touches according to specified conditions**.

Distinguish recognition, decision, execution, and stopping boundaries, and device-specific verification scope.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="pxe-project"></a>[**PXE Project**](https://github.com/PUVKID/PXE-Touch-Macro-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/PXE-Touch-Macro-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Accessibility and screen recognition** | Conditional touch automation based on screen text and accessibility information. Trace accessibility/OCR input, condition evaluation, touch execution, scheduling, and state transitions.<br>Check how denied permissions, screen changes, and stop requests affect each stage. |

## Game programming

Implement flows where **game state, rewards, and screens change** in response to player actions.

Check scenes, state transitions, timing, saves, and UI behavior together.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="hole-it-project"></a>[**Hole It Project**](https://github.com/PUVKID/Hole-It-Game-Project/blob/main/en/docs/levels/level4.md) ([Korean source](https://github.com/PUVKID/Hole-It-Game-Project/blob/main/docs/읽기안내/레벨4.md))<br>**Unity gameplay** | **A game in which the player grows by absorbing objects.** Trace GameManager state transitions, collection and end conditions, rewards, pause, and local save boundaries.<br>Check where scenes and UI state change together. |

## Reading revisions and source material

| Order | Read | Relationship to check |
| ---: | :--- | :--- |
| 1 | **Project purpose, inputs, and outputs** | Start here. Connect what is received, how it is processed, and what is produced. |
| 2 | **Revision documents at the same level** | Revisions 1 and 2 are development or experimental history; LEVEL 1 and 2 are reading levels. |
| 3 | **Folders, full comparisons, code, and papers** | Open these as needed to check evidence.<br>Do not count earlier manuscripts from the same research as separate publications. |
| 4 | **Observed results and limitations** | Read together.<br>Planning, implementation, execution, measurement, and publication are distinct states; one does not prove another. |

**When reading numbers:** Check conditions and units with accuracy, time, and sample counts. Do not combine manuscript values with later experimental results; distinguish rounded summaries from stored original values.

[LEVEL 1 - Beginner](../levels/level1.md) · [LEVEL 2 - Explorer](../levels/level2.md) · [LEVEL 3 - Practitioner](../levels/level3.md) · LEVEL 4 - Advanced · [LEVEL 5 - Expert](../levels/level5.md)

<div align="center">

## Statistical Learning · Measurement Checks

</div>

| Project | Focus |
| :--- | :--- |
| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/en/docs/levels/level4.md) | Compare exclusion sensitivity, conditional estimates and failed measurement criteria. |
