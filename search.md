---
layout: default
title: Search
permalink: /search/
---

# Search the topics

Type a concept, tag, or keyword. Filter by GAAP or IFRS.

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
