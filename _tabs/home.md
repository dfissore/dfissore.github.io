---
layout: post
# the default layout is 'page'
icon: fas fas fa-home
order: 1
---


## About me

{{ site.data.cv-data.career-profile.summary | markdownify }}

## A short list of my projects

During my experience as a computer scientist, I have realized different
projects. I would like to list some of them:

<style>
  .proj-item p {
    display: contents;
  }
</style>
{% assign projects = site.data.cv-data.projects %}
<ul>
{% for project in projects.assignments %}
    <li class="proj-item">
      {% if project.link %} <a href="{{ project.link }}">{{ project.title }}</a>
      {% else %} <li>{{ project.title }}</li>
      {% endif %}:
      {{ project.tagline | markdownify }}
    </li>
{% endfor %}
</ul>
