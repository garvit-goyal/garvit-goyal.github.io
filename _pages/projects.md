---
permalink: /projects/
title: "Research & Projects"
author_profile: true
---

## Recent Research

<div class="project-entry" id="muon-orthogonalization">
  <div class="entry-meta">With <a href="https://sites.google.com/site/yangyaoqingcmu/home" target="_blank" rel="noopener">Dr. Yaoqing Yang</a> · <a href="https://home.dartmouth.edu/" target="_blank" rel="noopener">Dartmouth College</a> · September 2026</div>
  <h3>Muon Orthogonalization and Neural Network Hessian Structure</h3>
  <p>How does the orthogonalization step in Muon relate to the curvature of neural networks? Our work studies this relationship through the gradient self-outer-product (GSOP) at initialization.</p>
  <p>We examined the relationship between Muon's implicit preconditioner and neural network Hessians, empirically verifying the predicted asymptotic scaling laws for GSOP diagonal dominance. The analysis was also extended to open-source LLM architectures, demonstrating that diagonal dominance strengthens with model width across all attention projections at initialization.</p>
  <p class="project-links">Under review at ICLR 2027 · <a href="https://arxiv.org/abs/2610.28975" target="_blank" rel="noopener">Preprint</a></p>
</div>

<div class="project-entry" id="reliability-in-tabular-foundation-models">
  <div class="entry-meta">With <a href="https://scholar.google.com/citations?hl=en&amp;user=UpHQFasAAAAJ" target="_blank" rel="noopener">Dr. Shaurya Rohatgi</a> · Institute of Foundation Models, <a href="https://mbzuai.ac.ae/" target="_blank" rel="noopener">MBZUAI</a> · January 2026–Present</div>
  <h3>Reliability of Tabular Foundation Models</h3>
  <p>What makes a foundation model confidently wrong? I study this question at both the dataset and representation levels in tabular foundation models. My work on selective reliability identified strong associations between neighborhood structure and selective risk, with confidence-ranking differences persisting beyond predictive accuracy.</p>
  <p>In ongoing work across <a href="https://github.com/PriorLabs/tabpfn" target="_blank" rel="noopener">TabPFN</a>, <a href="https://github.com/soda-inria/tabicl" target="_blank" rel="noopener">TabICLv2</a>, and <a href="https://github.com/layer6ai-labs/TabDPT-inference" target="_blank" rel="noopener">TabDPT</a> and over 300 datasets, I demonstrated that high-confidence errors align with incorrect classes early in model depth and closely resemble correctly classified examples in representation space. I am extending this work toward a mechanistic understanding of confident errors.</p>
  <p class="project-links">Related paper: <em>Data Complexity and Selective Reliability in Tabular Foundation Models</em> · Proceedings in Mathematics &amp; Statistics, Springer, In Press, 2026.</p>
</div>

<div class="project-entry" id="before-you-tune">
  <div class="entry-meta">With <a href="https://www.civil.iitb.ac.in/~avimaji/" target="_blank" rel="noopener">Dr. Avijit Maji</a> · <a href="https://www.iitb.ac.in/" target="_blank" rel="noopener">IIT Bombay</a> · March–August 2026</div>
  <h3>Hyperparameter Optimization and Dataset Meta-Features</h3>
  <p>Can the properties of a dataset inform hyperparameter tuning decisions before optimization begins? I formulated tuning gain (relative performance improvement with HPO over default settings) and optimizer sensitivity (how much optimizer choice matters in terms of final performance) as separate pre-HPO prediction problems and designed a benchmark to study them.</p>
  <p>I identified consistent associations between decision-tree-based meta-features and relative tuning gains across four learning algorithms. I also described the dependence of HPO performance on optimizer choice across nine optimization methods, finding that optimizer sensitivity varies with dataset complexity and size.</p>
  <p class="project-links">Under review at Transactions on Machine Learning Research (TMLR).</p>
</div>

<div class="project-entry" id="multi-hop-icl">
  <div class="entry-meta">With <a href="https://sites.google.com/site/yangyaoqingcmu/home" target="_blank" rel="noopener">Dr. Yaoqing Yang</a> · <a href="https://home.dartmouth.edu/" target="_blank" rel="noopener">Dartmouth College</a> · October 2026–Present</div>
  <h3>Emergence of Multi-Hop In-Context Learning</h3>
  <p>I am analyzing the training dynamics underlying multi-hop in-context learning and developing a theoretical formulation for the emergence of compositional reasoning in Transformers.</p>
  <p class="project-links">Manuscript in preparation.</p>
</div>

<div class="project-entry" id="diffusion-sampling">
  <div class="entry-meta">With <a href="https://www.iitr.ac.in/~MA/Ramjiwri" target="_blank" rel="noopener">Dr. Ram Jiwari</a> · <a href="https://www.iitr.ac.in/" target="_blank" rel="noopener">IIT Roorkee</a> · March 2026–Present</div>
  <h3>Layer-Adapted Sampling Schedules for Diffusion Models</h3>
 <p>I am exploring the use of singular perturbation theory and layer-adapted mesh constructions to design diffusion sampling schedules that account for rapidly varying dynamics at low noise levels. The aim is to develop analogs of parameter-uniform error guarantees for diffusion sampling, where the underlying dynamics depend on the data distribution and learned score functions.</p>
</div>

## Selected Projects

<div class="project-entry" id="lane-change-detection">
  <div class="entry-meta">Independent Project · 2026</div>
  <h3>Automated Lane Change Detection in Surveillance Videos</h3>
  <p>Developed a computer vision pipeline integrating YOLO-based vehicle detection, multi-object tracking, and adaptive lane geometry estimation; employed polynomial fitting and perspective-normalized trajectory analysis to detect lane changes across varying road geometries and camera perspectives.</p>
</div>

<div class="project-entry" id="sentence-representations">
  <div class="entry-meta"><a href="https://www.gatech.edu/" target="_blank" rel="noopener">Georgia Tech</a> · CS 7650: Natural Language · 2022</div>
  <h3>Geometric Representation Learning for Sentence-BERT</h3>
  <p>Proposed extensions to <a href="https://www.sbert.net/" target="_blank" rel="noopener">Sentence-BERT</a> using convolutional pooling and non-Euclidean representation learning; demonstrated improvements in semantic similarity and characterized the numerical stability limitations of Lorentzian embeddings.</p>
</div>

<div class="project-entry" id="adaptive-gcn">
  <div class="entry-meta"><a href="https://www.gatech.edu/" target="_blank" rel="noopener">Georgia Tech</a> · CSE 6240: Web Search and Text Mining · 2022</div>
  <h3>Adaptive Dual-Branch Graph Convolutional Networks for Imbalanced Node Classification</h3>
  <p>Developed an adaptive dual-branch graph convolutional network for imbalanced node classification, combining class-frequency resampling with a time-varying learning objective; improved upon D-GCN on two of three benchmark citation networks.</p>
</div>

<div class="project-entry" id="federated-learning">
  <div class="entry-meta"><a href="https://www.gatech.edu/" target="_blank" rel="noopener">Georgia Tech</a> · ECE 6254: Statistical Machine Learning · 2022</div>
  <h3>Manifold Mixup for Personalized Federated Learning</h3>
  <p>Investigated manifold mixup as a representation regularizer for personalized federated learning; found that regularization degraded performance under frequent model aggregation, highlighting limitations of applying mixup to insufficiently trained local representations.</p>
</div>

<div class="project-entry" id="social-network-simulation">
  <div class="entry-meta"><a href="https://www.gatech.edu/" target="_blank" rel="noopener">Georgia Tech</a> · CSE 6730: Modeling and Simulation · 2022</div>
  <h3>Emergent Dynamics of Social Network Adoption</h3>
  <p>Developed a stochastic agent-based model of social network adoption incorporating peer conformity and sentiment diffusion; characterized how network topology and initial conditions shape collective behavior.</p>
</div>



## Earlier Research & Projects

<div class="project-entry" id="vehicle-behavior">
  <div class="entry-meta">With <a href="https://www.civil.iitb.ac.in/~avimaji/" target="_blank" rel="noopener">Dr. Avijit Maji</a> · <a href="https://www.iitb.ac.in/" target="_blank" rel="noopener">IIT Bombay</a> · 2019–2020</div>
  <h3>Machine Learning for Vehicle Trajectory Prediction on Highway Curves</h3>
  <p>Developed a trajectory-processing pipeline to extract inter-vehicle interactions from roadway video and trained Random Forest models of vehicle speed and lateral position conditional on roadway geometry and neighboring-vehicle interactions. This work culminated in my undergraduate thesis.</p>
</div>

<div class="project-entry" id="traffic-simulation">
  <div class="entry-meta">With <a href="https://www.civil.iitb.ac.in/~avimaji/" target="_blank" rel="noopener">Dr. Avijit Maji</a> and <a href="https://oldwww.iiests.ac.in/index.php/anuj-kishor-budhkar-about" target="_blank" rel="noopener">Dr. Anuj Budhkar</a> · <a href="https://www.iitb.ac.in/" target="_blank" rel="noopener">IIT Bombay</a> · 2017–2018</div>
  <h3>Microsimulation and Driving-Simulator Studies of Mixed-Traffic Behavior</h3>
  <p>Developed and calibrated simulation environments to investigate vehicle dynamics, the influence of driving behavior and local interactions on traffic flow, merging patterns, and shockwave propagation.</p>
</div>

<div class="project-entry" id="traffic-flow-prediction">
  <div class="entry-meta"><a href="https://www.iitb.ac.in/" target="_blank" rel="noopener">IIT Bombay</a> · 2020</div>
  <h3>Long-Horizon Traffic-Flow Prediction with Deep Convolutional Networks</h3>
  <p>Adapted and compared deep convolutional architectures for spatiotemporal traffic-flow prediction at extended prediction horizons.</p>
</div>

<div class="project-entry" id="visual-positioning">
  <div class="entry-meta"><a href="https://www.iitb.ac.in/" target="_blank" rel="noopener">IIT Bombay</a> · 2020</div>
  <h3>Hybrid Visual Positioning with Semantic Filtering and Semi-Direct Odometry</h3>
  <p>Designed a visual-positioning framework combining semantic filtering with semi-direct visual odometry to reduce feature-matching outliers and estimate camera motion.</p>
</div>
