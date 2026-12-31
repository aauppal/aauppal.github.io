---
permalink: /
title: "Ali Arshad"
excerpt: "Ali Arshad (Ali Arshad Uppal) is a Tenured Associate Professor of Electrical Engineering at COMSATS University Islamabad. He works on nonlinear, predictive and learning-based control of batteries and energy systems."
author_profile: true
redirect_from:
  - /about/
  - /about.html
---
{% assign journal = site.publications | where: "pubtype", "journal" %}{% assign conference = site.publications | where: "pubtype", "conference" %}

Dr. Ali Arshad is a control systems engineer and a Tenured Associate Professor in the Department of Electrical Engineering at COMSATS University Islamabad (CUI), where he heads the [Control and Energy Systems Research Group](https://cesrg-lab.github.io/). He develops nonlinear, predictive and learning-based control for energy conversion and storage systems. His current work helps electric vehicle batteries deliver more of the energy they store. He publishes as **Ali Arshad Uppal**.

<dl class="facts">
  <div><dt>{{ journal.size }}</dt><dd>journal articles</dd></div>
  <div><dt>{{ conference.size }}</dt><dd>conference papers</dd></div>
  <div><dt>19.54 million</dt><dd>rupees (PKR) in grants as Principal Investigator</dd></div>
  <div><dt>15</dt><dd>graduate students supervised or co-supervised (6 Ph.D., 9 M.S.)</dd></div>
</dl>

He received his Ph.D. in Electrical Engineering from CUI in 2016. He was a Visiting Scholar at The Ohio State University, USA (2015–2016), where he worked with the late Prof. Vadim Utkin, one of the founders of sliding mode control. He then held a postdoctoral position at the University of Porto, Portugal (2020–2021). He is a Senior Member of the IEEE and an Associate Editor of IEEE Access.

## Research

**Battery systems for electric vehicles.** A battery pack is limited by its weakest cell. We design predictive controllers that move charge between cells so that more of the stored energy can be used, while accounting for the power lost in the balancing circuit. A PSF–TÜBİTAK grant supports this work. [See the battery project]({{ '/ResearchProjects/' | relative_url }})

**Underground coal gasification.** The reaction takes place deep below the surface, with few measurements available. We build control-oriented models of the process and controllers that hold the heating value of the product gas at its target. [See the models and simulator]({{ '/ResearchProjects/#underground-coal-gasification' | relative_url }})

**Other energy and biomedical systems.** We apply the same methods to fuel cells, airborne wind energy, boiler-turbine systems, microgrids and the p53 pathway in cancer treatment. [See all publications]({{ '/publications/' | relative_url }})

## News

<dl class="dated">
  <div><dt>Dec 2026</dt><dd>Appointed Associate Editor of <em>IEEE Access</em>.</dd></div>
  <div><dt>Oct 2026</dt><dd>Dr. Azmat Ullah completed a Ph.D. on active cell balancing for electric vehicles.</dd></div>
  <div><dt>Oct 2026</dt><dd>New article on fuel cell control in <a href="{{ '/publication/J38' | relative_url }}"><em>Symmetry</em></a>.</dd></div>
  <div><dt>Sep 2026</dt><dd>Dr. Muhammad Shakeel completed a Ph.D. on distributed energy resources.</dd></div>
  <div><dt>Jul 2026</dt><dd>Workshop on battery management systems for electric mobility, held at CUI on 13–14 July.</dd></div>
  <div><dt>Jun 2026</dt><dd>New article on extending electric vehicle range in the <a href="{{ '/publication/J36' | relative_url }}"><em>Journal of Process Control</em></a>.</dd></div>
</dl>

## Selected publications

<ul class="pub-list" style="list-style:none;padding-left:0">
{% assign selected = site.publications | where: "selected", true | sort: "date" | reverse %}{% for pub in selected %}{% include pub-item.html %}{% endfor %}
</ul>

[All publications]({{ '/publications/' | relative_url }})
