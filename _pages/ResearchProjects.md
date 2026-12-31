---
layout: archive
title: "Research"
excerpt: "Funded projects, research areas and collaborations of Ali Arshad at COMSATS University Islamabad."
permalink: /ResearchProjects/
lead: "Control of batteries, coal gasification and other energy systems, in theory, simulation and hardware."
---
## Intelligent battery pack for electric scooters

**Design and Development of Intelligent Battery Pack for Range Extension of Electric Scooter**

| Funding | PSF–TÜBİTAK competitive research grant, PKR 19.14 million. One of nine projects selected in the 2024 joint call. |
| Project number | PSF-CRP/TUBITAK-IV/EV/C-COMSATS (26) |
| Period | Two years from June 2025 |
| Principal Investigators | Dr. Ali Arshad, COMSATS University Islamabad (Pakistan) and Dr. Habip Şahin, Fırat University (Türkiye) |
| Co-Principal Investigators | Dr. Qadeer Ahmed, The Ohio State University (USA) and Dr. Abdul Rehman Yasin, The University of Lahore (Pakistan) |
| Research team | Dr. Ahmad Yar, Sohail Ahmad, Afaq Ahmed, Dr. Azmat Ullah and Sheher Bano |

An electric vehicle's range depends on its battery pack, and the pack must stop when its weakest cell is empty, even if the others still hold charge. Active cell balancing moves charge from stronger cells to weaker ones. This project designs a balancing system for an electric scooter that makes more of the stored energy available during a trip.

<div class="figure-row">
  <figure><img src="{{ '/images/BB_EV.jpg' | relative_url }}" alt="Circuit of two battery cells joined by a balancing network, feeding the inverter, electric machine and vehicle"><figcaption>A buck-boost network balances two cells while they power the vehicle.</figcaption></figure>
  <figure><img src="{{ '/images/CS.jpg' | relative_url }}" alt="Block diagram of a predictive controller, pulse width modulator, balancing network and Kalman filter in a closed loop"><figcaption>The control loop: a nonlinear model predictive controller (NMPC) drives the balancing network (ACBN), and a Kalman filter (SDKF) estimates the state of the cells.</figcaption></figure>
</div>

**Objectives**

1. Select a suitable balancing network.
2. Model each cell, including its state of charge, temperature and terminal voltage.
3. Model the balancing network, including its currents and power losses.
4. Design a robust nonlinear model predictive controller that maximises range.
5. Test the controller in simulation.
6. Build a prototype that runs in real time.

**Progress in the first year**

* Models of the battery pack and of two balancing circuits, switched-capacitor and buck-boost, with their power losses.
* A Kalman filter that estimates each cell's state of charge from voltage and current measurements.
* A predictive controller for balancing and range extension, tested in simulation.
* Two-cell and three-cell test benches for laboratory validation.

**Publications on active cell balancing**

* [Electric vehicle range extension using nonlinear MPC based active battery cell balancing]({{ '/publication/J36' | relative_url }}), 2026
* [Scalable and modular control framework for managing active cell balancing challenges]({{ '/publication/J34' | relative_url }}), 2025
* [NMPC-based performance evaluation of active balancing networks of Li-ion batteries for overnight EV charging]({{ '/publication/J33' | relative_url }}), 2025
* [Design and evaluation of nonlinear MPC for active load balancing in adjacent battery cells]({{ '/publication/C8' | relative_url }}), 2025
* [Model-based quantitative analysis of power losses aware active cell balancing networks with load]({{ '/publication/J32' | relative_url }}), 2025
* [Performance analysis of model predictive controllers for active cell balancing of electric vehicle battery]({{ '/publication/C7' | relative_url }}), 2024
* [Nonlinear model predictive control design for active cell balancing and thermal management]({{ '/publication/C6' | relative_url }}), 2024
* [Power losses aware nonlinear model predictive control design for active cell balancing]({{ '/publication/J30' | relative_url }}), 2023
* [Model-based quantitative analysis of a capacitive cell balancing technique using SoC estimator]({{ '/publication/C5' | relative_url }}), 2022

## Completed project: active cell balancing network

**Optimal Control of Active Cell Balancing Network for Lithium-ion Battery Pack**

| Funding | NESCOM, Pakistan, PKR 0.4 million |
| Period | July 2024 to September 2025 |
| Principal Investigator | Dr. Ali Arshad |
| Co-Principal Investigators | Dr. M. Rizwan Azam (CUI) and Dr. Syed Bilal Javed (NESCOM) |

## Underground coal gasification

Underground coal gasification turns coal into gas without mining it. This work, much of it for the Thar coal field in Pakistan, has produced models of the process, robust controllers and an open MATLAB simulator.

* [CAVLAB simulator on GitHub](https://github.com/Hilberto-inf/CAVLAB--UCG-process-simulator), described in [this article]({{ '/publication/J28' | relative_url }}), 2023
* [A machine learning model of the process for control design]({{ '/publication/J29' | relative_url }}), 2023
* [Multivariable dynamic sliding mode control for UCG Project Thar]({{ '/publication/J16' | relative_url }}), 2022
* [Robust H∞ control for UCG Project Thar]({{ '/publication/J14' | relative_url }}), 2021
* [Prediction of cavity growth]({{ '/publication/J7' | relative_url }}), 2019
* [Sliding mode control of the gasification process]({{ '/publication/J4' | relative_url }}), 2018

## Collaborations

* **The Ohio State University, USA**: battery systems with Dr. Qadeer Ahmed, and sliding mode control with the late Prof. Vadim Utkin (seven joint journal articles).
* **Fırat University, Türkiye**: the joint PSF–TÜBİTAK battery project, with Dr. Habip Şahin.
* **King Fahd University of Petroleum and Minerals, Saudi Arabia**: active cell balancing for battery storage in small grids, with Dr. Aamer Iqbal Bhatti.
* **University of Porto, Portugal**: control of airborne wind energy systems, with Dr. Fernando Fontes.
* **University of Rostock, Germany**: observer-based robust control, with Prof. Harald Aschemann.
* **Ghulam Ishaq Khan Institute, Pakistan**: electric vehicle batteries, with Dr. Arsalan Arif.
