import { createElement } from 'react';
import { createRoot } from 'react-dom/client'

const element = createElement('h3', { className: 'title' }, '"Я не потерпел неудачу. Я просто нашёл 10 тыс. вариантов, которые не работают. © Томас Эдисон');
const root = createRoot(document.getElementById('root'))
root.render(element)
