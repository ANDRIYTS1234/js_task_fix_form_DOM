"use strict";var inputs=document.querySelectorAll("form input");inputs.forEach(function(e){var t=document.createElement("label");t.classList.add("field-label"),t.htmlFor=e.id,t.textContent=e.name[0].toUpperCase()+e.name.slice(1),e.placeholder=e.name[0].toUpperCase()+e.name.slice(1),e.parentElement.append(t)});
//# sourceMappingURL=js_task_fix_form_DOM.3ec21e59.js.map
