---
layout: page
# the default layout is 'page'
title: Home
icon: fas fa-home
order: 1
permalink: /
---


## Hi, I am Davide

I recently completed a PhD at INRIA and Université Côte d’Azur, working on type
theory, logic programming, proof assistants, and static program analysis.

My research focuses on the **Rocq proof assistant** and **Elpi**, developing
extensible type-class systems and tools for formal reasoning.

[View my CV](/cv/) · [GitHub](https://github.com/dfissore)

## Selected projects

<style>
  .proj-item p {
    display: contents;
  }
</style>

{% assign projects = site.data.cv-data.projects %}
<ul>
{% for project in projects.assignments %}
  {% if project.title contains "Elpi Formalization" or project.title contains "tc —" or project.title contains "Learning-and-More" or project.title contains "All Interval Series" %}
    <li class="proj-item">
      {% if project.link %}<a href="{{ project.link }}">{{ project.title }}</a>{% else %}{{ project.title }}{% endif %}:
      {{ project.tagline | markdownify }}
    </li>
  {% endif %}
{% endfor %}
</ul>

## Selected publications

- **Determinacy Checking for Elpi** — Davide Fissore and Enrico Tassi, PADL'26.
- **Higher-Order unification for free!** — Davide Fissore and Enrico Tassi, PPDP'24.
- **A new Type-Class solver for Coq in Elpi** — Davide Fissore and Enrico Tassi, The Coq Workshop 2023.

View all [publications](/publications) and my [full CV](/cv/)
