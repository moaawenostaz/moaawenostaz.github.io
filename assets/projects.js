/* شغلنا — يقرأ projects.json ويرسم الكروت بنفس شكل الصفحة الأصلي.
   لو الملف مش موجود أو فيه مشكلة، الصفحة تفضل زي ما هي بالكروت الثابتة. */
(function () {
  var gallery = document.querySelector('.maawen-gallery');
  if (!gallery || !window.fetch) return;

  var EMOJI = {
    reel: '🎬',
    design: '🎨',
    doc: '📄',
    cert: '🏅',
    print: '🖨️',
    other: '✨'
  };

  function el(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function buildProject(project) {
    if (!project || !project.media) return null;

    var isVideo = project.kind === 'video';
    var item = el('li', 'maawen-project');

    var media = el('div', 'maawen-project-media' + (isVideo ? '' : ' maawen-project-media--contain'));

    if (isVideo) {
      var video = document.createElement('video');
      video.className = 'maawen-project-video';
      video.src = project.media;
      if (project.poster) video.poster = project.poster;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'none';
      media.appendChild(video);
    } else {
      var img = document.createElement('img');
      img.src = project.media;
      img.alt = project.title || '';
      img.loading = 'lazy';
      media.appendChild(img);
    }

    var body = el('div', 'maawen-project-body');

    var title = el('h3', 'maawen-project-title');
    title.textContent = project.title || '';
    body.appendChild(title);

    var caption = el('p', 'maawen-project-caption');
    var emoji = el('span', 'maawen-emoji maawen-emoji--sm');
    emoji.setAttribute('aria-hidden', 'true');
    emoji.textContent = EMOJI[project.type] || EMOJI.other;
    caption.appendChild(emoji);
    caption.appendChild(document.createTextNode(project.desc || ''));
    body.appendChild(caption);

    item.appendChild(media);
    item.appendChild(body);
    return item;
  }

  function render(list) {
    var frag = document.createDocumentFragment();
    var count = 0;
    for (var i = 0; i < list.length; i++) {
      var node = buildProject(list[i]);
      if (node) {
        frag.appendChild(node);
        count++;
      }
    }
    if (!count) return;
    gallery.textContent = '';
    gallery.appendChild(frag);
  }

  fetch('./projects.json?v=' + Date.now(), { cache: 'no-store' })
    .then(function (response) {
      if (!response.ok) throw new Error('http ' + response.status);
      return response.json();
    })
    .then(function (data) {
      var list = Array.isArray(data) ? data : (data && data.projects) || [];
      if (list.length) render(list);
    })
    .catch(function () {
      /* سيب الكروت الثابتة زي ما هي */
    });
})();
