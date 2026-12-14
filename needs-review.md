---
layout: default
title: Needs review
permalink: /needs-review/
---

# Needs review

Topics sorted by the date they were last checked for currency, oldest first. Re-check the top of this list next. "Days ago" is counted as of the last time the site was rebuilt.

{% assign now_s = 'now' | date: '%s' | plus: 0 %}
{% assign by_age = site.topics | sort: "last_verified" %}
<ol class="review-list">
{% for t in by_age %}
  {% assign v_s = t.last_verified | date: '%s' | plus: 0 %}
  {% assign days = now_s | minus: v_s | divided_by: 86400 %}
  <li>
    <a href="{{ t.url | relative_url }}">{{ t.title }}</a>
    <span class="badge fw">{{ t.framework }}</span>
    <span class="badge {% if t.status == 'verified' %}ok{% else %}warn{% endif %}">{% if t.status == 'verified' %}Verified{% else %}My notes{% endif %}</span>
    <br><span class="muted">Last checked {{ t.last_verified | date: "%B %-d, %Y" }} ({{ days }} days ago)</span>
  </li>
{% endfor %}
</ol>
