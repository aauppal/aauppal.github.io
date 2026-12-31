---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: true
---
* [Home]({{ '/' | relative_url }})
{% for link in site.data.navigation.main %}{% unless link.url contains 'http' %}* [{{ link.title }}]({{ link.url | relative_url }})
{% endunless %}{% endfor %}
There is also an [XML version]({{ '/sitemap.xml' | relative_url }}) for search engines.
