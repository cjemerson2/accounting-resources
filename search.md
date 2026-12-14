---
layout: default
title: Search
permalink: /search/
---

# Search the topics

Type a concept, tag, or keyword. Filter by GAAP or IFRS, or by the kind of resource you want. Click a result to jump straight to that part of the topic.

<div class="search-row">
  <input type="search" id="search-box" placeholder="Search concepts, tags, or keywords" data-index="{{ '/search.json' | relative_url }}" aria-label="Search topics">
  <select id="framework-filter" aria-label="Filter by framework">
    <option value="">GAAP and IFRS</option>
    <option value="GAAP">GAAP</option>
    <option value="IFRS">IFRS</option>
  </select>
  <select id="type-filter" aria-label="Filter by resource type">
    <option value="">All resource types</option>
    <option value="videos">Videos</option>
    <option value="articles">Articles</option>
    <option value="problem-walkthroughs">Problem walkthroughs</option>
    <option value="practice-problem">Practice problems</option>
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
