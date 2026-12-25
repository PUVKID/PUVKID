<!-- ky-reader:start -->

[한국어](../../../docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A81.md) · **English** · [View portfolio ↗](https://puvkid.github.io/PUVKID/?lang=en#project=PUVKID&view=level&level=1)

**Reading levels** · **1 Beginner** · [2 Explorer](../levels/level2.md) · [3 Practitioner](../levels/level3.md) · [4 Advanced](../levels/level4.md) · [5 Expert](../levels/level5.md)

<!-- ky-reader:end -->

<p align="left"><img src="../../../assets/shuckle-coding-friends.png" alt="Shuckle and friends coding" width="720" /></p>

[Shuckle WallPaper · Round 6 · LEVEL 1](../round6.md#user-content-reading-level-1) · [한국어 원문](../../../assets/wallpaper/6차/docs/차수설명.md#user-content-reading-level-1)

# Kwak Yunsuk · 곽윤석

<!-- language-choice:start -->
🟣 [한국어](../../../docs/읽기안내/레벨1.md) · **English**
<!-- language-choice:end -->

## LEVEL 1 - Beginner

I research computer vision and deep learning and build software.

<details><summary>Choose another reading level</summary>

| Reading level | Focus |
| :--- | :--- |
| **LEVEL 1 · Beginner (current)** | Purpose and operation |
| **[LEVEL 2 · Explorer](../levels/level2.md)** | Structure and connections |
| **[LEVEL 3 · Practitioner](../levels/level3.md)** | Preparation, execution, and results |
| **[LEVEL 4 · Advanced](../levels/level4.md)** | Implementation, design, and failures |
| **[LEVEL 5 · Expert](../levels/level5.md)** | Evidence, protocols, and limitations |

</details>

**For newcomers** — Start with **what was built and how it works step by step**, rather than technology names. Unfamiliar terms are explained with everyday examples and inputs and outputs.

I use Python, C#, Arduino, and Unity. Python supports experiments, data processing, and PC logging; C# supports Windows programs and Unity games.

Arduino reads sensors; Unity is a tool for creating game scenes and behavior.

The basic project functions below lead to detailed guides at each level.

The levels cover the same projects, revisions, and original sources; they differ in **starting point and depth**.

You do not have to advance through levels to access material. Select a project name to open its guide at this level.

[Profile home](../../README.md) · [Project index](../../../docs/REVISION_INDEX.md) · [Papers and publication information](../논문목록.md) · [ORCID](https://orcid.org/0009-0004-0207-4000)

## Computer vision

This field helps computers distinguish **types, locations, and whether images show the same person**.

Classification, object detection, tracking, geometric measurement, and re-identification are distinct problems and cannot be collapsed into one accuracy score.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Image classification and privacy** | **Compare lung CT classification under input and feature transformations.** Blur CT images or rearrange small blocks, then compare how well a computer distinguishes their types.<br>Making images less recognizable and classifying them well are separate problems. |
| <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Image classification** | Compare YOLO, ViT, and CNN approaches to classifying camera modules as normal or defective.<br>Compare processing time per image and model size as well as classification quality. |
| <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/읽기안내/레벨1.md))<br>**Patient re-identification** | **Compare chest X-ray blur and mosaic transformations and re-identification performance.** The experiment asks whether images can still be recognized as belonging to the same person after blurring or mosaicing.<br>Disease classification differs from patient re-identification. |
| <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Object detection** | Locate small balls using YOLOv8n and image filters, then judge normal versus defective using layout and count rules in specified regions.<br>Compare how image processing changes ball detection and the resulting judgment. |
| <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Object detection** | **Integrate pedestrian-environment data and detect eight classes.** Locate objects encountered while walking, align object names across datasets, and check predicted locations and classes. |
| <a id="illegal-dumping-detection-project"></a>[Illegal Dumping Detection Project](https://github.com/PUVKID/Illegal-Dumping-Detection-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/Illegal-Dumping-Detection-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Detection and tracking** | Detect events from how long an object remains stationary and whether a person leaves.<br>The program connects changes across multiple frames rather than judging a single image alone. |
| <a id="camera-module-gap-project"></a>[**Camera Module Gap Project**](https://github.com/PUVKID/Camera-Module-Gap-Detection-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/Camera-Module-Gap-Detection-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Geometric alignment and image processing** | **Measure camera module gaps using image alignment and region-specific filters.** Measure a small gap between two parts in a camera-module image.<br>Adjust position and brightness representation first because tilt and reflections can destabilize measurements. |

## Vision and language

These projects connect information from drawings to **dialogue and documents**.

Consider visual-signal summaries, language-model inputs and outputs, and evaluation scope.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="drawing-analysis-project"></a>[**Drawing Analysis Project**](https://github.com/PUVKID/Drawing-Analysis-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/Drawing-Analysis-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Detection summaries and dialogue** | Connect YOLO results to GPT dialogue and an analysis PDF.<br>A generated response about a drawing does not establish a medical diagnosis or therapeutic effect. |
| <a id="art-therapy-dialogue-project"></a>[Art Therapy Dialogue Project](https://github.com/PUVKID/Art-Therapy-Dialogue-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/Art-Therapy-Dialogue-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Dialogue and evaluation** | **Build and evaluate dialogue using drawing detection summaries.** The manuscript proposes connecting detected-object summaries with the user's emotions and circumstances in dialogue.<br>The public app handles drawing analysis and text questions through separate buttons; dialogue evaluation differs from validation of actual therapeutic effects. |

## Natural language processing

Examine **types and emotional expressions in text**, including reviews and other content.

Distinguish collection scope, labels and review, and aggregation denominators.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="pokémon-brand-analysis-project"></a>[Pokémon Brand Analysis Project](https://github.com/PUVKID/Pokemon-Brand-Analysis-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/Pokemon-Brand-Analysis-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Sentiment and content classification** | **Classify reviews and content and analyze sentiment.** Collect Pokémon-related text and reviews to examine topics and positive or negative sentiment.<br>Distinguish the number collected from the number checked by people. |

## Recommender systems

Study how to decide **what to show whom** among many candidates.

Case-similarity design and graph-filter use of ratings are distinct approaches.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="adhd-play-therapy-project"></a>[**ADHD Play Therapy Project**](https://github.com/PUVKID/ADHD-Play-Therapy-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/ADHD-Play-Therapy-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Case-based reasoning** | **Design play-therapy recommendations based on similar cases.** This design research recommends digital play content using cases with similar characteristics and game responses.<br>Separate the proposed method from evidence of therapeutic effects. |
| <a id="rating-aware-recommendation-project"></a>[Rating Aware Recommendation Project](https://github.com/PUVKID/Rating-Aware-Recommendation-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/Rating-Aware-Recommendation-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Graph signal processing** | **Graph-filter recommendations incorporating user ratings.** Use people's item choices together with the scores they gave.<br>Examine user–item relationships in two ways and combine the results. |

## Time-series forecasting and simulated trading

Use chronological price data to **forecast future movements and record simulated trading**.

Distinguish when information was available, prediction time, execution time, and whether a trade was real.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="upbit-paper-trading-project"></a>[**Upbit Paper Trading Project**](https://github.com/PUVKID/Upbit-Paper-Trading-Project/blob/main/en/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A81.md) ([Korean source](https://github.com/PUVKID/Upbit-Paper-Trading-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Tree ensembles** | A dashboard showing XGBoost predictions and simulated executions, recording predictions and hypothetical trades based on price data.<br>Simulated executions differ from trades involving real money. |
| <a id="etf-project"></a>[**ETF Project**](https://github.com/PUVKID/ETF-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/ETF-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Pretrained time-series model** | Further training of Chronos-2 and simulated ETF trading in Korean won. Forecast ETF prices and display hypothetical trading results in won.<br>Distinguish this from operating a real investment account. |

## Embedded systems and IoT

Small devices read sensors and connect them to **screens, lights, and file records**.

Examine device communication, measurement failures, PC collection, and timestamps step by step.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="indoor-air-monitor-project"></a>[**Indoor Air Monitor Project**](https://github.com/PUVKID/Indoor-Air-Monitor-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/Indoor-Air-Monitor-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Sensor communication** | Arduino air-quality measurements and Python CSV logging. Sensors read indoor temperature, humidity, and air quality, display them on a small screen and LEDs, and record them on a computer.<br>When some sensors fail, successfully read values are recorded separately. |

In the [ICT-IndoorAD](https://github.com/ICT-IndoorAD) collaborative project, I handled Arduino sensor measurements, LCD/LED display, and Python CSV logging. Sensor values appear on a small LCD and LEDs and are recorded with timestamps in a CSV file on the PC. Code is also available in the [repository for my contribution](https://github.com/ICT-IndoorAD/Yunsuk-Kwak).

## Desktop software

Build Windows tools that **show task status or assist with document conversion**.

Consider record sources, processing status, external-app dependencies, and where user confirmation is required.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="flipring-project"></a>[**FlipRing Project**](https://github.com/PUVKID/FlipRing-File-Converter-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/FlipRing-File-Converter-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Document processing** | A Windows app for file conversion, PDF editing, and OCR, which reads text in images.<br>Damaged originals or cases needing confirmation are not automatically treated as successful. |
| <a id="codex-orbit"></a>[**Codex Orbit**](https://github.com/PUVKID/Codex-Orbit/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/Codex-Orbit/blob/main/docs/읽기안내/레벨1.md))<br>**Desktop widget and notifications** | A Windows widget displaying local Codex task status and model changes.<br>Begin by checking what the displayed status actually indicates. |

## Android automation

Programs read a mobile screen and **perform touches according to specified conditions**.

Distinguish recognition, decision, execution, and stopping boundaries and the scope verified on each device.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="pxe-project"></a>[**PXE Project**](https://github.com/PUVKID/PXE-Touch-Macro-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/PXE-Touch-Macro-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Accessibility and screen recognition** | Conditional touch automation using Android screen text and accessibility information.<br>Reading a screen and successfully performing a touch are separate checks. |

## Game programming

Implement flows where **game state, rewards, and screens change** in response to player actions.

Check that scenes, state transitions, timing, saves, and UI behavior agree.

| Project and category | What this level covers |
| :--- | :--- |
| <a id="hole-it-project"></a>[**Hole It Project**](https://github.com/PUVKID/Hole-It-Game-Project/blob/main/en/docs/levels/level1.md) ([Korean source](https://github.com/PUVKID/Hole-It-Game-Project/blob/main/docs/읽기안내/레벨1.md))<br>**Unity gameplay** | **A game in which the player grows by absorbing objects.** This Unity game collects objects and gives rewards.<br>See how the screen and game state change at start, during play, at reward, and when paused. |

## Reading revisions and source material

| Order | Read | Relationship to check |
| ---: | :--- | :--- |
| 1 | **Project purpose, inputs, and outputs** | Start here. Connect what is received, how it is processed, and what is produced. |
| 2 | **Revision documents at the same level** | Revisions 1 and 2 are development or experimental history; LEVEL 1 and 2 are reading levels. |
| 3 | **Folders, full comparisons, code, and papers** | Open these as needed to check evidence.<br>Do not count earlier manuscripts from the same research as separate publications. |
| 4 | **Observed results and limitations** | Read together.<br>Planning, implementation, execution, measurement, and publication are distinct states; one does not prove another. |

**When reading numbers:** Check conditions and units alongside accuracy, time, and sample counts. Do not combine manuscript values with later experimental results; distinguish rounded summaries from stored original values.

LEVEL 1 - Beginner · [LEVEL 2 - Explorer](../levels/level2.md) · [LEVEL 3 - Practitioner](../levels/level3.md) · [LEVEL 4 - Advanced](../levels/level4.md) · [LEVEL 5 - Expert](../levels/level5.md)

<div align="center">

## Statistical Learning · Measurement Checks

</div>

| Project | Focus |
| :--- | :--- |
| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/en/docs/levels/level1.md) | Predict responses and report both gains and failed checks. |
