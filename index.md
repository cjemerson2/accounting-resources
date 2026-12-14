---
layout: default
title: Home
---

# {{ site.title }}

## The problem

<div class="problem" markdown="1">

**The problem I'm solving is** the loss of time and focus that comes from finding clear, relevant, and current resources while studying and reviewing accounting concepts, **for** myself as an accounting student.

**How I know:** When I study, I can spend up to 15 to 20 minutes looking for a resource that fits my topic. It has to follow US GAAP rather than IFRS (the standards used internationally), and I have to make sure it's up to date and still in practice. Even a search that only takes a couple of minutes makes me lose the focus I started with. It's also easier to get distracted while searching the web.

**Fixed when** I can find a resource I trust for a concept in under [2] minutes, without leaving my study or review flow.

</div>

## The solution

A searchable guide to accounting concepts. Each topic says whether it follows GAAP, IFRS, or both, links to its sources, and shows when it was last checked. Search below, or see which topics are [due for a re-check]({{ '/needs-review/' | relative_url }}).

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

## Did it work?

<div class="problem" markdown="1">

**How it was used, and by whom:** [Add in your own words after testing.]

**Did it fix the problem? How do you know:** Yes and no. The initial problem of finding resources is not solved, and the site is too bare-bones right now to be an entirely helpful solution. However, if I continue to add to and refine it, it will become a better solution. I think the issue isn't the concept; I just haven't had enough time to add content yet. This solution isn't an instantaneous fix but a continual process that will show its effectiveness over time.

**What I changed after testing:** [Add in your own words after testing.]

</div>

<script src="{{ '/assets/search.js' | relative_url }}"></script>
