---
layout: default
title: Home
---

# {{ site.title }}

<div class="problem" markdown="1">

**The problem I'm solving is** the loss of time and focus that comes from finding clear, relevant, and current resources while studying and reviewing accounting concepts, **for** myself as an accounting student.

**How I know:** [Add your evidence here, e.g. "Over N study sessions I logged M interruptions averaging X minutes each."]

**Fixed when** I can find a resource I trust for a concept in under [2] minutes, without leaving my study or review flow.

</div>

<div class="search-row">
  <input type="search" id="search-box" placeholder="Search concepts, tags, or keywords" data-index="{{ '/search.json' | relative_url }}" aria-label="Search topics">
  <select id="framework-filter" aria-label="Filter by framework">
    <option value="">GAAP and IFRS</option>
    <option value="GAAP">GAAP</option>
    <option value="IFRS">IFRS</option>
  </select>
</div>
<p id="result-count"></p>
<ul id="topic-list"></ul>

<noscript>
<ul>
{% assign sorted = site.topics | sort: "title" %}
{% for t in sorted %}
  <li><a href="{{ t.url | relative_url }}">{{ t.title }}</a> ({{ t.framework }})</li>
{% endfor %}
</ul>
</noscript>

<script src="{{ '/assets/search.js' | relative_url }}"></script>
