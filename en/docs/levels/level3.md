<!-- ky-reader:start -->

[한국어](../../../docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A83.md) · **English** · [View portfolio ↗](https://puvkid.github.io/PUVKID/?lang=en#project=PUVKID&view=level&level=3)

**Reading levels** · [1 Beginner](../levels/level1.md) · [2 Explorer](../levels/level2.md) · **3 Practitioner** · [4 Advanced](../levels/level4.md) · [5 Expert](../levels/level5.md)

<!-- ky-reader:end -->

<p align="left"><img src="../../../assets/shuckle-coding-friends.png" alt="Shuckle and friends coding" width="720" /></p>

[Shuckle WallPaper · Round 6 · LEVEL 3](../round6.md#user-content-reading-level-3) · [한국어 원문](../../../assets/wallpaper/6차/docs/차수설명.md#user-content-reading-level-3)

# Kwak Yunsuk · 곽윤석

<!-- language-choice:start -->
🟣 [한국어](../../../docs/읽기안내/레벨3.md) · **English**
<!-- language-choice:end -->

## LEVEL 3 - Practitioner

I research computer vision and deep learning and build software.

<details><summary>Choose another reading level</summary>

| Reading level | Focus |
| :--- | :--- |
| **[LEVEL 1 · Beginner](../levels/level1.md)** | Purpose and operation |
| **[LEVEL 2 · Explorer](../levels/level2.md)** | Structure and connections |
| **LEVEL 3 · Practitioner (current)** | Preparation, execution, and results |
| **[LEVEL 4 · Advanced](../levels/level4.md)** | Implementation, design, and failures |
| **[LEVEL 5 · Expert](../levels/level5.md)** | Evidence, protocols, and limitations |

</details>

**For those using and experimenting** — Focus on **prerequisites, execution steps, settings, and checking results**. Distinguish projects with available code from paper-focused research and check what can actually be done.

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
| <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Image classification and privacy** | **Compare lung CT classification under input and feature transformations.** Separately examine the EfficientNetV2-S summer research, subsequent ResNet50 manuscript, and feature-map blur code, including inputs, training, evaluation, and output files.<br>Distinguish public material from medical data requiring separate preparation. |
| <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Image classification** | Compare YOLO, ViT, and CNN for normal/defective camera modules. First compare the manuscript PDF, comparison tables, and graphs.<br>This is a paper-focused repository: unavailable training code and external test results are not executable resources. |
| <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/읽기안내/레벨3.md))<br>**Patient re-identification** | **Compare chest X-ray blur and mosaic transformations and re-identification performance.** Check data preparation, conditions, evaluation outputs, and interruption records in order.<br>Verify that dashboard displays and training records refer to the same run. |
| <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Object detection** | YOLOv8n and image filters locate small balls; layout and count rules determine normal versus defective. Link each experiment's inputs, filters, training, and result files and compare matching conditions.<br>Distinguish manuscripts and presentation material from actually retained run results. |
| <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Object detection** | **Integrate pedestrian-environment data and detect eight classes.** Follow input data, class mapping, training settings, and evaluation outputs.<br>Read records of settings selected using test results with their separate limitation. |
| <a id="illegal-dumping-detection-project"></a>[Illegal Dumping Detection Project](https://github.com/PUVKID/Illegal-Dumping-Detection-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/Illegal-Dumping-Detection-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Detection and tracking** | Detect events from stationary-object duration and a person leaving. Check video input, tracking, timing conditions, and event output in order.<br>Distinguish implemented behavior, design goals, and measured results. |
| <a id="camera-module-gap-project"></a>[**Camera Module Gap Project**](https://github.com/PUVKID/Camera-Module-Gap-Detection-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/Camera-Module-Gap-Detection-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Geometric alignment and image processing** | **Measure gaps using alignment and region filters.** Compare manuscript alignment, filtering, measurement conditions, and result tables.<br>Check the scope of provided images and code separately from manuscript-reported metrics. |

## Vision and language

These projects connect information from drawings to **dialogue and documents**.

Consider visual summaries, language-model inputs and outputs, and evaluation scope.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="drawing-analysis-project"></a>[**Drawing Analysis Project**](https://github.com/PUVKID/Drawing-Analysis-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/Drawing-Analysis-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Detection summaries and dialogue** | Connect YOLO results to GPT dialogue and an analysis PDF. Check the input drawing, dialogue input, model settings, and PDF output path in order.<br>First check separately required models and connection settings against the public code's scope. |
| <a id="art-therapy-dialogue-project"></a>[Art Therapy Dialogue Project](https://github.com/PUVKID/Art-Therapy-Dialogue-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/Art-Therapy-Dialogue-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Dialogue and evaluation** | **Build and evaluate dialogue using drawing detection summaries.** Connect revision-specific manuscripts, public notebooks, and the latest publication information.<br>Compare required inputs and evaluation materials against the manuscript and code. |

## Natural language processing

Examine **types and emotional expressions in text**, such as reviews and content.

Distinguish collection scope, labels and review, and aggregation denominators.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="pokémon-brand-analysis-project"></a>[Pokémon Brand Analysis Project](https://github.com/PUVKID/Pokemon-Brand-Analysis-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/Pokemon-Brand-Analysis-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Sentiment and content classification** | **Classify reviews and content and analyze sentiment.** Follow collection, storage, reviewed samples, and analysis results.<br>Distinguish all stored rows from the sample actually reviewed. |

## Recommender systems

Study how to decide **what to show whom** among many candidates.

Case similarity and graph-filter use of ratings are distinct approaches.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="adhd-play-therapy-project"></a>[**ADHD Play Therapy Project**](https://github.com/PUVKID/ADHD-Play-Therapy-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/ADHD-Play-Therapy-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Case-based reasoning** | **Design play-therapy recommendations based on similar cases.** Follow input fields, similar-case search, and recommendation steps in the final paper.<br>Distinguish the scope of this manuscript-focused repository, which has no executable code. |
| <a id="rating-aware-recommendation-project"></a>[Rating Aware Recommendation Project](https://github.com/PUVKID/Rating-Aware-Recommendation-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/Rating-Aware-Recommendation-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Graph signal processing** | **Graph-filter recommendations incorporating ratings.** Read datasets, rating criteria, and evaluation tables alongside official publication information.<br>Check code availability and reproduction settings within the provided material. |

## Time-series forecasting and simulated trading

Use chronological prices to **forecast future movements and record simulated trading**.

Distinguish information availability, prediction time, execution time, and real trading.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="upbit-paper-trading-project"></a>[**Upbit Paper Trading Project**](https://github.com/PUVKID/Upbit-Paper-Trading-Project/blob/main/en/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A83.md) ([Korean source](https://github.com/PUVKID/Upbit-Paper-Trading-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Tree ensembles** | A dashboard displaying XGBoost predictions and simulated executions.<br>Check asset, collection, model, simulated execution settings, and run status. Distinguish STOP state, rejected signals, and execution records. |
| <a id="etf-project"></a>[**ETF Project**](https://github.com/PUVKID/ETF-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/ETF-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Pretrained time-series model** | Further train Chronos-2 and simulate ETF trading in Korean won. Follow data, training, prediction, simulation, and dashboard outputs.<br>Distinguish rounded summaries from stored originals and actual run/recovery status. |

## Embedded systems and IoT

Small devices connect sensor readings to **screens, lights, and file records**.

Examine device communication, measurement failures, PC collection, and timestamps step by step.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="indoor-air-monitor-project"></a>[**Indoor Air Monitor Project**](https://github.com/PUVKID/Indoor-Air-Monitor-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/Indoor-Air-Monitor-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Sensor communication** | Arduino air-quality measurement and Python CSV logging. Check wiring, board upload, port setup, collector execution, and CSV columns.<br>Distinguish handling of entirely empty rows from whether supplied data is a continuous recording. |

In the [ICT-IndoorAD](https://github.com/ICT-IndoorAD) collaborative project, I handled Arduino sensor measurements, LCD/LED display, and Python CSV logging. Sensor values appear on a small LCD and LEDs and are recorded with timestamps in a CSV file on the PC. Code is also available in the [repository for my contribution](https://github.com/ICT-IndoorAD/Yunsuk-Kwak).

## Desktop software

Build Windows tools that **show task status or assist document conversion**.

Consider record sources, processing status, external dependencies, and user-confirmation boundaries.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="flipring-project"></a>[**FlipRing Project**](https://github.com/PUVKID/FlipRing-File-Converter-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/FlipRing-File-Converter-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Document processing** | A Windows app for conversion, PDF editing, and OCR. Check supported formats, environment, output location, and conversion results using revision guides.<br>Distinguish damaged files, pending user confirmation, and failure records. |
| <a id="codex-orbit"></a>[**Codex Orbit**](https://github.com/PUVKID/Codex-Orbit/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/Codex-Orbit/blob/main/docs/읽기안내/레벨3.md))<br>**Desktop widget and notifications** | A Windows widget displaying local Codex task status and model changes. Check environment, startup, status display, and settings using the current revision guide.<br>Distinguish future design plans from implemented screens. |

## Android automation

Programs read a mobile screen and **perform touches according to specified conditions**.

Distinguish recognition, decision, execution, and stopping boundaries, and device-specific verification scope.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="pxe-project"></a>[**PXE Project**](https://github.com/PUVKID/PXE-Touch-Macro-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/PXE-Touch-Macro-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Accessibility and screen recognition** | Conditional touch automation based on screen text and accessibility information. Check permissions, device settings, rules, start/stop behavior, and result records for each revision.<br>Distinguish tested devices from unverified scope. |

## Game programming

Implement flows where **game state, rewards, and screens change** in response to player actions.

Check scenes, state transitions, timing, saves, and UI behavior together.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="hole-it-project"></a>[**Hole It Project**](https://github.com/PUVKID/Hole-It-Game-Project/blob/main/en/docs/levels/level3.md) ([Korean source](https://github.com/PUVKID/Hole-It-Game-Project/blob/main/docs/읽기안내/레벨3.md))<br>**Unity gameplay** | **A game in which the player grows by absorbing objects.** Check execution, scenes, play flow, rewards, pause, and save state.<br>Distinguish changed settings in each revision from behavior actually verified. |

## Reading revisions and source material

| Order | Read | Relationship to check |
| ---: | :--- | :--- |
| 1 | **Project purpose, inputs, and outputs** | Start here. Connect what is received, how it is processed, and what is produced. |
| 2 | **Revision documents at the same level** | Revisions 1 and 2 are development or experimental history; LEVEL 1 and 2 are reading levels. |
| 3 | **Folders, full comparisons, code, and papers** | Open these as needed to check evidence.<br>Do not count earlier manuscripts from the same research as separate publications. |
| 4 | **Observed results and limitations** | Read together.<br>Planning, implementation, execution, measurement, and publication are distinct states; one does not prove another. |

**When reading numbers:** Check conditions and units with accuracy, time, and sample counts. Do not combine manuscript values with later experimental results; distinguish rounded summaries from stored original values.

[LEVEL 1 - Beginner](../levels/level1.md) · [LEVEL 2 - Explorer](../levels/level2.md) · LEVEL 3 - Practitioner · [LEVEL 4 - Advanced](../levels/level4.md) · [LEVEL 5 - Expert](../levels/level5.md)

<div align="center">

## Statistical Learning · Measurement Checks

</div>

| Project | Focus |
| :--- | :--- |
| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/en/docs/levels/level3.md) | Inspect Python/R modules, original aggregate files and input prerequisites. |
