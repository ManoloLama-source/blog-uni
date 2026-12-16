---
layout: page
title: Recursos
cdu: "03"
rotulo: "Obras de referencia"
clase: "pagina--recursos"
description: "Webs, programas y cursos gratuitos para aprender SQL, programación e IA aplicada a la documentación."
permalink: /recursos/
---

Una selección de recursos que de verdad merecen la pena. Casi todos son gratuitos. Si conoces alguno que debería estar aquí, déjalo en los comentarios de cualquier artículo.

{% for g in site.data.recursos %}
<section class="recursos-grupo">
  <h2>{{ g.grupo }} <small>{{ g.cdu }}</small></h2>
  <ul class="recursos">
    {%- for r in g.items -%}
    <li><a class="recurso" href="{{ r.url }}" target="_blank" rel="noopener"><b>{{ r.nombre }}</b><span>{{ r.que }}</span><small>{{ r.tipo }}</small></a></li>
    {%- endfor -%}
  </ul>
</section>
{% endfor %}
