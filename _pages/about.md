---
permalink: /
layout: home
title: "Home"
excerpt: "Ali Arshad (Ali Arshad Uppal) is a Tenured Associate Professor of Electrical Engineering at COMSATS University Islamabad. He works on nonlinear, predictive and learning-based control of batteries and energy systems."
redirect_from:
  - /about/
  - /about.html
---
{% assign journal = site.publications | where: "pubtype", "journal" %}{% assign conference = site.publications | where: "pubtype", "conference" %}
<div class="hero"><div class="wrap">
<div class="hero__text">
<div class="who"><img src="{{ '/images/portrait.jpg' | relative_url }}" alt="Portrait of Ali Arshad" width="112" height="112"><p><strong>Dr. Ali Arshad</strong><br>Tenured Associate Professor, Electrical Engineering<br>COMSATS University Islamabad</p></div>
<h1>Helping batteries deliver more of the energy they store</h1>
<p>Dr. Ali Arshad is a control systems engineer. He develops nonlinear, predictive and learning-based control for energy conversion and storage systems, and heads the <a href="https://cesrg-lab.github.io/">Control and Energy Systems Research Group</a>.</p>
<p class="buttons"><a class="btn" href="{{ '/ResearchProjects/' | relative_url }}">See the research</a><a class="btn btn--line" href="{{ '/files/CV_aauppal.pdf' | relative_url }}">Download CV</a></p>
</div>
{% include packs.html %}
</div></div>

<div class="facts"><dl class="wrap">
<div><dt>{{ journal.size }}</dt><dd>journal articles</dd></div>
<div><dt>{{ conference.size }}</dt><dd>conference papers</dd></div>
<div><dt>19.54 million</dt><dd>rupees (PKR) in grants as Principal Investigator</dd></div>
<div><dt>15</dt><dd>graduate students supervised or co-supervised (6 Ph.D., 9 M.S.)</dd></div>
</dl></div>

<section class="section"><div class="wrap">
<h2>Research</h2>
<div class="area"><div><h3>Battery systems for electric vehicles</h3>
<p>A battery pack is limited by its weakest cell. We design predictive controllers that move charge between cells so that more of the stored energy can be used, while accounting for the power lost in the balancing circuit. A PSF–TÜBİTAK grant supports this work.</p>
<p><a href="{{ '/ResearchProjects/' | relative_url }}">See the battery project</a></p></div>
<div class="area__pic">{% include art/scooter.svg %}</div></div>
<div class="area"><div><h3>Underground coal gasification</h3>
<p>The reaction takes place deep below the surface, with few measurements available. We build control-oriented models of the process and controllers that hold the heating value of the product gas at its target.</p>
<p><a href="{{ '/ResearchProjects/#underground-coal-gasification' | relative_url }}">See the models and simulator</a></p></div>
<div class="area__pic">{% include art/gasifier.svg %}</div></div>
<div class="area"><div><h3>Other energy and biomedical systems</h3>
<p>We apply the same methods to fuel cells, airborne wind energy, boiler-turbine systems, microgrids and the p53 pathway in cancer treatment.</p>
<p><a href="{{ '/publications/' | relative_url }}">See all publications</a></p></div>
<div class="area__pic">{% include art/kite.svg %}</div></div>
</div></section>

<section class="section pale"><div class="wrap two">
<div><h2>Selected publications</h2>
<ul class="selected">{% assign selected = site.publications | where: "selected", true | sort: "date" | reverse %}{% for pub in selected %}{% include pub-item.html %}{% endfor %}</ul>
<p><a class="btn" href="{{ '/publications/' | relative_url }}">All publications</a></p></div>
<div><h2>News</h2>
<ul class="news">{% for item in site.data.news %}<li><time>{{ item.date }}</time>{{ item.text | markdownify }}</li>{% endfor %}</ul></div>
</div></section>

<section class="section"><div class="wrap two">
<div><h2>About</h2>
<p class="bio">He received his Ph.D. in Electrical Engineering from CUI in 2016. He was a Visiting Scholar at The Ohio State University, USA (2015–2016), where he worked with the late Prof. Vadim Utkin, one of the founders of sliding mode control. He then held a postdoctoral position at the University of Porto, Portugal (2020–2021). He is a Senior Member of the IEEE and an Associate Editor of IEEE Access.</p>
<p class="bio">He publishes as <strong>Ali Arshad Uppal</strong>.</p></div>
<div><h2>More</h2><ul class="news"><li><p><a href="{{ '/supervision/' | relative_url }}">Students and their topics</a></p></li><li><p><a href="{{ '/MyTeaching/' | relative_url }}">Courses and workshops</a></p></li><li><p><a href="{{ '/cv/' | relative_url }}">Experience, awards and service</a></p></li></ul></div>
</div></section>
