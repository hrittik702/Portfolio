document.documentElement.classList.remove('no-js');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('await-identity');
  window.identityDeadline = performance.now() + 1800;
  window.identityFailsafe = setTimeout(
    () => document.documentElement.classList.remove('await-identity'),
    1800
  );
}

document.addEventListener('DOMContentLoaded', initializePortfolio, { once: true });

function initializePortfolio() {
  function mountPortrait(hero, image) {
    const canvas = hero.querySelector('.portrait-canvas');
    const scrollLayer = hero.querySelector('.portrait-scroll');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const desktop = matchMedia('(min-width: 769px)');
    const lifetime = new AbortController();
    const listener = { passive: true, signal: lifetime.signal };
    const target = [0.5, 0.5];
    const mouse = [0.5, 0.5];
    const trail = new Float32Array(18).fill(0.5);
    const clamp = (n) => Math.max(0, Math.min(1, n));
    const started = performance.now();
    let strength = 0;
    let interacting = false;
    let frame = 0;
    let onScreen = true;
    let dirtyLayout = true;
    let dirtyImage = true;
    let failed = false;
    let gl, program, buffer, texture, uniforms;
    const shaders = [];
    let observer, resizeObserver;
    const visible = () =>
      onScreen && !document.hidden && !document.body.classList.contains('modal-open');
    const enabled = () => !motion.matches && fine.matches;
    const shaderEnabled = () => enabled() && desktop.matches && !failed;

    const vertexSource = `attribute vec2 position; varying vec2 vUv;
      void main( ){vUv=position*.5+.5;gl_Position=vec4(position,0.,1.);}`;
    const fragmentSource = `precision highp float;
      varying vec2 vUv;
      uniform sampler2D image; uniform vec2 resolution,imageSize,mouse,trail[9];
      uniform float strength,time;
      vec2 coverUv(vec2 uv){
        float rs=resolution.x/resolution.y;
        float ims=imageSize.x/imageSize.y;
        vec2 scale=rs<ims?vec2(rs/ims,1.):vec2(1.,ims/rs);
        return (uv-.5)*scale+.5;
      }
      void main(){
        vec2 uv=vUv;
        vec2 aspect=vec2(resolution.x/resolution.y,1.);
        vec2 delta=(uv-mouse)*aspect;
        float dist=length(delta);
        float radius=.47;
        float falloff=(1.-smoothstep(0.,radius,dist))*strength;
        vec2 dir=delta/(dist+.0001);
        vec2 tangent=vec2(-dir.y,dir.x);
        float wave=sin(dist*38.-time*2.15)*falloff;
        float secondary=sin(dist*19.+time*.7)*falloff;
        vec2 displacement=dir*(wave*.00525+falloff*.004);
        displacement+=tangent*secondary*.001875;
        vec2 sampleUv=coverUv(uv+displacement);
        float aberration=(falloff*.0016+abs(wave)*.0012);
        vec2 rgbShift=dir*aberration;
        float r=texture2D(image,sampleUv+rgbShift).r;
        float g=texture2D(image,sampleUv).g;
        float b=texture2D(image,sampleUv-rgbShift).b;
        vec3 color=vec3(r,g,b);
        vec3 orange=vec3(1.,.22,.025);
        float glow=falloff*(.10+.08*(sin(dist*28.-time*1.5)*.5+.5));
        float trailGlow=0.;
        for(int i=0;i<9;i++){
          vec2 trailDelta=(uv-trail[i])*aspect;
          float trailDistance=length(trailDelta);
          float age=1.-float(i)/9.;
          float halo=exp(-trailDistance*trailDistance*145.);
          float core=exp(-trailDistance*trailDistance*420.);
          float shimmer=.82+.18*sin(time*2.-float(i)*.72);
          trailGlow+=(halo*.48+core*.28)*age*age*shimmer;
        }
        float headProtection=smoothstep(.035,.105,dist);
        trailGlow=min(trailGlow,1.35)*strength*headProtection;
        vec3 trailOrange=vec3(1.,.31,.045);
        vec3 trailGold=vec3(1.,.58,.20);
        color+=orange*glow;
        color+=trailOrange*trailGlow*.46;
        color+=trailGold*pow(trailGlow,1.65)*.11;
        gl_FragColor=vec4(color,1.);
      }`;

    function releaseGL() {
      hero.classList.remove('gl-ready');
      if (gl && !gl.isContextLost()) {
        gl.useProgram(null);
        if (texture) gl.deleteTexture(texture);
        if (buffer) gl.deleteBuffer(buffer);
        if (program) gl.deleteProgram(program);
        for (const shader of shaders) gl.deleteShader(shader);
      }
      shaders.length = 0;
      gl = program = buffer = texture = uniforms = null;
    }

    function compile(type, source) {
      const shader = gl.createShader(type);
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
        throw new Error('Portrait shader unavailable');
      return shader;
    }

    function prepareGL() {
      try {
        gl = canvas.getContext('webgl', { alpha: true, antialias: false });
        if (!gl || gl.isContextLost()) throw new Error('WebGL unavailable');
        const highp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
        const fragment =
          highp && highp.precision ? fragmentSource : fragmentSource.replace('highp', 'mediump');
        program = gl.createProgram();
        gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
        gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS))
          throw new Error('Portrait program unavailable');
        gl.useProgram(program);
        buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
          gl.STATIC_DRAW
        );
        const position = gl.getAttribLocation(program, 'position');
        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

        texture = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
        if (gl.getError() !== gl.NO_ERROR) throw new Error('Portrait texture unavailable');
        const uniform = (name) => gl.getUniformLocation(program, name);
        uniforms = Object.fromEntries(
          ['resolution', 'mouse', 'strength', 'time'].map((name) => [name, uniform(name)])
        );
        uniforms.trail = uniform('trail[0]');
        gl.uniform1i(uniform('image'), 0);
        gl.uniform2f(uniform('imageSize'), image.naturalWidth, image.naturalHeight);
        dirtyLayout = dirtyImage = true;
      } catch {
        failed = true;
        releaseGL();
      }
    }

    function updateLayout() {
      const rect = hero.getBoundingClientRect();
      const progress = enabled() ? clamp(-rect.top / rect.height) : 0;
      hero.style.setProperty('--scroll-scale', String(1 + progress * 0.2));
      hero.style.setProperty('--scroll-shift', progress * -7 + '%');
      if (gl) {
        const ratio = Math.min(window.devicePixelRatio || 1, 2.25);
        const width = Math.max(1, Math.round(rect.width * ratio));
        const height = Math.max(1, Math.round(rect.height * ratio));
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
          dirtyImage = true;
        }
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.uniform2f(uniforms.resolution, gl.drawingBufferWidth, gl.drawingBufferHeight);
      }
      dirtyLayout = false;
    }

    function render(now) {
      frame = 0;
      if (!visible() || !enabled()) return;
      if (!gl && shaderEnabled()) prepareGL();
      if (dirtyLayout) updateLayout();
      if (!gl) return;
      if (!interacting && !strength && !dirtyImage) return;

      for (let axis = 0; axis < 2; axis++) mouse[axis] += (target[axis] - mouse[axis]) * 0.075;
      for (let i = 0; i < 9; i++) {
        const follow = 0.19 - i * 0.009;
        for (let axis = 0; axis < 2; axis++) {
          const k = i * 2 + axis;
          const predecessor = i === 0 ? mouse[axis] : trail[k - 2];
          trail[k] += (predecessor - trail[k]) * follow;
        }
      }
      strength += ((interacting ? 1 : 0) - strength) * (interacting ? 0.07 : 0.028);
      if (!interacting && strength < 0.001) strength = 0;
      gl.uniform2f(uniforms.mouse, mouse[0], mouse[1]);
      gl.uniform2fv(uniforms.trail, trail);
      gl.uniform1f(uniforms.strength, strength);
      gl.uniform1f(uniforms.time, (now - started) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!hero.classList.contains('gl-ready')) {
        if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) {
          failed = true;
          releaseGL();
          return;
        }
        hero.classList.remove('glow-active');
        hero.classList.add('gl-ready');
      }
      dirtyImage = false;
      if (interacting || strength > 0) kick();
    }

    function kick() {
      if (!frame && enabled() && visible()) frame = requestAnimationFrame(render);
    }

    function stopPointer() {
      interacting = false;
      hero.classList.remove('face-hover', 'glow-active');
      kick();
    }

    function pause() {
      cancelAnimationFrame(frame);
      frame = 0;
      interacting = false;
      strength = 0;
      dirtyImage = true;
      target.fill(0.5);
      mouse.fill(0.5);
      trail.fill(0.5);
      hero.classList.remove('face-hover', 'glow-active', 'gl-ready');
    }

    function pointerMove(event) {
      if (
        !enabled() ||
        !visible() ||
        event.pointerType === 'touch' ||
        event.target.closest('a,button,[role="button"]')
      ) {
        stopPointer();
        return;
      }
      const rect = hero.getBoundingClientRect();
      const x = clamp((event.clientX - rect.left) / rect.width);
      const y = clamp((event.clientY - rect.top) / rect.height);
      const layer = scrollLayer.getBoundingClientRect();
      const cover = Math.max(layer.width / image.naturalWidth, layer.height / image.naturalHeight);
      const imageX =
        0.5 + (event.clientX - layer.left - layer.width / 2) / (image.naturalWidth * cover);
      const imageY =
        0.5 + (event.clientY - layer.top - layer.height / 2) / (image.naturalHeight * cover);
      hero.classList.toggle(
        'face-hover',
        imageX >= 0.4 && imageX <= 0.79 && imageY >= 0.075 && imageY <= 0.86
      );
      target[0] = x;
      target[1] = 1 - y;
      interacting = desktop.matches;
      if (!hero.classList.contains('gl-ready') && interacting) {
        hero.style.setProperty('--glow-x', x * 100 + '%');
        hero.style.setProperty('--glow-y', y * 100 + '%');
      }
      hero.classList.toggle('glow-active', interacting && !hero.classList.contains('gl-ready'));
      kick();
    }

    function refresh() {
      pause();
      dirtyLayout = true;
      if (!shaderEnabled() && gl) releaseGL();
      if (!enabled()) updateLayout();
      else kick();
    }

    function scheduleLayout() {
      if (!observer) {
        const bounds = hero.getBoundingClientRect();
        onScreen = bounds.bottom > 0 && bounds.top < window.innerHeight;
        if (!onScreen) pause();
      }
      dirtyLayout = true;
      kick();
    }

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        refresh();
      });
      observer.observe(hero);
    }
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(scheduleLayout);
      resizeObserver.observe(hero);
    }

    hero.addEventListener('pointermove', pointerMove, listener);
    hero.addEventListener('pointerleave', stopPointer, listener);
    hero.addEventListener('pointercancel', stopPointer, listener);
    window.addEventListener('blur', pause, listener);
    window.addEventListener('focus', refresh, listener);
    window.addEventListener('resize', scheduleLayout, listener);
    window.addEventListener('scroll', scheduleLayout, listener);
    document.addEventListener('visibilitychange', refresh, listener);
    document.addEventListener('modalchange', refresh, listener);
    for (const query of [motion, fine, desktop])
      query.addEventListener('change', refresh, listener);
    canvas.addEventListener(
      'webglcontextlost',
      (event) => {
        event.preventDefault();
        failed = true;
        pause();
        releaseGL();
      },
      { signal: lifetime.signal }
    );
    canvas.addEventListener(
      'webglcontextrestored',
      () => {
        failed = false;
        refresh();
      },
      listener
    );
    refresh();

    return () => {
      lifetime.abort();
      observer?.disconnect();
      resizeObserver?.disconnect();
      pause();
      releaseGL();
      for (const key of ['--scroll-scale', '--scroll-shift', '--glow-x', '--glow-y'])
        hero.style.removeProperty(key);
    };
  }

  const hero = document.querySelector('.hero');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const pageController = new AbortController();
  const lifecycle = { signal: pageController.signal };
  const disposePage = [];
  let smoothScroll;

  function configureScrolling() {
    smoothScroll?.destroy();
    smoothScroll = null;
    if (reducedMotion.matches || typeof window.Lenis !== 'function') return;

    smoothScroll = new window.Lenis({ autoRaf: true, lerp: 0.11, syncTouch: false });
    if (document.body.classList.contains('modal-open')) smoothScroll.stop();
  }
  configureScrolling();
  reducedMotion.addEventListener('change', configureScrolling, lifecycle);
  disposePage.push(() => smoothScroll?.destroy());

  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = url;
    });
  }
  async function initializePortrait() {
    const url = getComputedStyle(hero).getPropertyValue('--portrait').trim().slice(5, -2);
    const image = await loadImage(url);
    if (!pageController.signal.aborted) disposePage.push(mountPortrait(hero, image));
  }

  function setModalState(isOpen) {
    document.body.classList.toggle('modal-open', isOpen);
    if (isOpen) smoothScroll?.stop();
    else smoothScroll?.start();
    document.dispatchEvent(new Event('modalchange'));
  }
  function goToSection(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
    if (location.hash !== hash) {
      try {
        history.pushState(null, '', hash);
      } catch {
        location.hash = hash;
      }
    }
    target.focus({ preventScroll: true });
    if (smoothScroll) smoothScroll.scrollTo(target);
    else
      target.scrollIntoView({
        block: 'start',
        behavior: reducedMotion.matches ? 'instant' : 'smooth',
      });
  }

  function setupMenu() {
    const layer = document.querySelector('.nav-layer');
    const panel = document.getElementById('menu-panel');
    const toggle = document.getElementById('menu-toggle');
    const scrim = layer.querySelector('.nav-scrim');
    const outside = document.querySelectorAll(
      'main,.hero-content,.hero-foot,.skip,.nav-line .hero-socials,.nav-line .clock'
    );
    const inMenu = [toggle, ...panel.querySelectorAll('a')];
    function change(open, returnFocus = true) {
      if (open && document.body.classList.contains('modal-open')) return;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (open) {
        layer.setAttribute('role', 'dialog');
        layer.setAttribute('aria-modal', 'true');
        layer.setAttribute('aria-label', 'Portfolio menu');
      } else {
        for (const name of ['role', 'aria-modal', 'aria-label']) layer.removeAttribute(name);
      }
      panel.hidden = scrim.hidden = !open;
      panel.classList.toggle('open', open);
      outside.forEach((node) => {
        node.inert = open;
      });
      setModalState(open);
      if (open || returnFocus) toggle.focus({ preventScroll: true });
    }
    toggle.addEventListener('click', () => change(panel.hidden), lifecycle);
    scrim.addEventListener('click', () => change(false), lifecycle);
    document.addEventListener(
      'keydown',
      (event) => {
        if (panel.hidden) return;
        if (event.key === 'Escape') {
          event.preventDefault();
          change(false);
        }
        if (event.key === 'Tab') {
          const first = inMenu[0],
            last = inMenu[inMenu.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      },
      lifecycle
    );
    document.addEventListener(
      'click',
      (event) => {
        const link = event.target.closest('a[href^="#"]');
        if (
          !link ||
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        const hash = link.getAttribute('href');
        if (!document.getElementById(hash.slice(1))) return;
        event.preventDefault();
        if (!panel.hidden) change(false, false);
        goToSection(hash);
      },
      lifecycle
    );
  }

  function configurePersona() {
    document.getElementById('copyright-year').textContent = new Date().getFullYear();
    let i = 0;
    for (const selector of ['.monogram', '.given', '.surname']) {
      const container = document.querySelector(selector);
      container.replaceChildren(
        ...Array.from(container.textContent, (character) => {
          const span = document.createElement('span');
          span.className = 'letter';
          span.style.setProperty('--i', i++);
          span.textContent = character;
          return span;
        })
      );
    }
  }

  function startClock() {
    const offset = document.getElementById('clock-offset');
    const clock = document.getElementById('clock-time');
    let timer;
    const pad = (n) => String(n).padStart(2, '0');
    function tick() {
      const d = new Date(),
        minutes = -d.getTimezoneOffset(),
        distance = Math.abs(minutes);
      offset.textContent =
        'GMT' +
        (minutes < 0 ? '-' : '+') +
        pad(Math.floor(distance / 60)) +
        ':' +
        pad(distance % 60);
      clock.dateTime = clock.textContent = [d.getHours(), d.getMinutes(), d.getSeconds()]
        .map(pad)
        .join(':');
      timer = setTimeout(tick, 1000 - d.getMilliseconds());
    }
    function sync() {
      clearTimeout(timer);
      if (!document.hidden) tick();
    }
    document.addEventListener('visibilitychange', sync, lifecycle);
    disposePage.push(() => clearTimeout(timer));
    sync();
  }

  function animateIdentity(ready) {
    let initialized = false,
      left = false,
      letterTimer;
    const root = document.documentElement;
    const clear = () => {
      clearTimeout(letterTimer);
      hero.classList.remove('enter');
      root.classList.remove('await-identity');
    };
    function play() {
      clear();
      if (reducedMotion.matches) return;
      void hero.offsetWidth;
      hero.classList.add('enter');
      letterTimer = setTimeout(() => hero.classList.remove('enter'), 1280 + 900);
    }
    let frame = 0;
    function measure() {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const visible = Math.max(0, Math.min(innerHeight, rect.bottom) - Math.max(0, rect.top));
      hero.classList.toggle('paused', document.hidden || !visible);
      if (!visible) left = true;
      else if (initialized && left && visible >= 0.2 * Math.min(rect.height, innerHeight)) {
        left = false;
        play();
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    for (const type of ['scroll', 'resize'])
      window.addEventListener(type, schedule, { passive: true, ...lifecycle });
    document.addEventListener('visibilitychange', measure, lifecycle);
    reducedMotion.addEventListener(
      'change',
      () => {
        clear();
        if (!reducedMotion.matches && hero.getBoundingClientRect().bottom > 0) play();
      },
      lifecycle
    );
    const timeout = setTimeout(
      start,
      Math.max(0, (window.identityDeadline ?? performance.now() + 1800) - performance.now())
    );
    function start() {
      if (initialized || pageController.signal.aborted) return;
      initialized = true;
      clearTimeout(timeout);
      clearTimeout(window.identityFailsafe);
      play();
      measure();
    }
    ready.then(start, start);
    disposePage.push(() => {
      clearTimeout(timeout);
      clear();
      cancelAnimationFrame(frame);
    });
  }
  function setupAbout() {
    const about = document.getElementById('about');
    const statement = about.querySelector('.statement');
    // Keep each word's hit area still while its letters move toward the pointer.
    for (const word of statement.querySelectorAll('.about-word')) {
      const letters = document.createElement('span');
      letters.textContent = word.textContent;
      word.replaceChildren(letters);
    }
    if ('IntersectionObserver' in window && !reducedMotion.matches) {
      about.classList.add('waiting');
      const originalLines = [...statement.childNodes].map((node) => node.cloneNode(true));
      function restoreLines() {
        if (!statement.classList.contains('measured')) return;
        statement.classList.remove('measured');
        statement.replaceChildren(...originalLines);
      }
      function measureLines() {
        const lines = [];
        let previousTop = -Infinity;
        for (const word of statement.querySelectorAll('.about-word')) {
          const top = word.getBoundingClientRect().top;
          if (Math.abs(top - previousTop) > 1) lines.push([]);
          lines[lines.length - 1].push(word);
          previousTop = top;
        }
        const nodes = lines.flatMap((words, index) => {
          const group = document.createElement('span'),
            line = document.createElement('span');
          group.className = 'group';
          line.className = 'line';
          line.style.setProperty('--i', index);
          words.forEach((word, i) => {
            if (i) line.append(' ');
            line.append(word);
          });
          group.append(line);
          return [group, ' '];
        });
        statement.classList.add('measured');
        statement.replaceChildren(...nodes);
        setTimeout(restoreLines, 930 + lines.length * 110);
      }
      window.addEventListener('resize', restoreLines, { passive: true, ...lifecycle });
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].intersectionRatio >= 0.2) {
            if (window.innerWidth <= 900) measureLines();
            about.classList.remove('waiting');
            about.classList.add('revealing');
            observer.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(about);
      const onMotion = () => {
        if (reducedMotion.matches) {
          about.classList.remove('waiting', 'revealing');
          restoreLines();
          observer.disconnect();
        }
      };
      reducedMotion.addEventListener('change', onMotion, lifecycle);
      disposePage.push(() => observer.disconnect());
    }
  }

  function setupCursor() {
    const cursor = document.querySelector('.cursor');
    const statement = document.querySelector('#about .statement');
    const canTrack = () =>
      finePointer.matches &&
      !reducedMotion.matches &&
      !document.hidden &&
      !document.body.classList.contains('modal-open');
    let activeWord = null;
    function setActiveWord(word) {
      if (word === activeWord) return;
      activeWord?.classList.remove('magnetic');
      activeWord = word;
      activeWord?.classList.add('magnetic');
    }
    let cursorFrame = 0,
      cx,
      cy;
    function render() {
      cursorFrame = 0;
      const target = document.elementFromPoint(cx, cy);
      const overText = Boolean(target?.closest('#about .statement .line'));
      const word = overText ? target.closest('.about-word') : null;
      if (word) {
        const rect = word.getBoundingClientRect();
        const pullX = ((cx - rect.left) / rect.width - 0.5) * 10;
        const pullY = ((cy - rect.top) / rect.height - 0.5) * 6;
        word.style.setProperty('--pull-x', pullX.toFixed(2) + 'px');
        word.style.setProperty('--pull-y', pullY.toFixed(2) + 'px');
      }
      setActiveWord(word);
      if (overText) {
        const bounds = statement.getBoundingClientRect();
        statement.style.setProperty('--aura-x', (cx - bounds.left) + 'px');
        statement.style.setProperty('--aura-y', (cy - bounds.top) + 'px');
      }
      statement.classList.toggle('aura-active', overText);
      cursor.classList.toggle('over-about', Boolean(target?.closest('#about')));
      cursor.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0) translate(-50%,-50%)';
      cursor.classList.add('show');
    }

    function schedule() {
      if (cx !== undefined && !cursorFrame) cursorFrame = requestAnimationFrame(render);
    }

    function hide() {
      cancelAnimationFrame(cursorFrame);
      cursorFrame = 0;
      cx = cy = undefined;
      setActiveWord(null);
      statement.classList.remove('aura-active');
      cursor.classList.remove('show', 'over-about');
    }
    document.addEventListener('pointermove', event => {
      if (!canTrack() || event.pointerType === 'touch') {
        hide();
        return;
      }
      cx = event.clientX;
      cy = event.clientY;
      schedule();
    }, {passive: true, ...lifecycle});
    for (const event of ['scroll', 'resize']) {
      window.addEventListener(event, schedule, {passive: true, ...lifecycle});
    }
    document.documentElement.addEventListener('pointerleave', hide, lifecycle);
    for (const event of ['visibilitychange', 'modalchange', 'pointercancel'])
      document.addEventListener(event, hide, lifecycle);
    window.addEventListener('blur', hide, lifecycle);
    [reducedMotion, finePointer].forEach((query) =>
      query.addEventListener('change', hide, lifecycle)
    );
    disposePage.push(hide);
  }

  configurePersona();
  setupMenu();
  startClock();
  setupAbout();
  setupCursor();
  const readyFonts = document.fonts
    ? Promise.all([
        document.fonts.load('500 24px MonaSemi'),
        document.fonts.load('250 24px MonaSemi'),
        document.fonts.ready,
      ])
    : Promise.resolve();
  animateIdentity(Promise.allSettled([initializePortrait(), readyFonts]));
  window.addEventListener(
    'pagehide',
    (event) => {
      if (event.persisted) return;
      pageController.abort();
      disposePage.forEach((dispose) => dispose());
    },
    { once: false }
  );

  // Enhance the same project entries visitors can read without JavaScript.
  (() => {
    const featured = document.getElementById('featured');
    const work = document.getElementById('work');
    const services = document.getElementById('services');
    const dialog = document.getElementById('project-dialog');
    const closeButton = dialog.querySelector('.case-close');
    const projectList = work.querySelector('.project-list');
    const serviceList = services.querySelector('.service-list');
    const records = work.querySelector('.project-records');
    const projects = Array.from(records.querySelectorAll('.project-record'), (record) => ({
      record,
      hash: '#' + record.id,
      title: record.querySelector('h3').textContent,
      discipline: record.querySelector('.discipline').textContent,
      year: record.querySelector('time').textContent,
      stack: record.querySelector('.stack').textContent,
      image: record.dataset.cover,
      alt: record.dataset.coverAlt,
      caption: record.dataset.caption,
    }));
    const first = projects[0];
    const projectTemplate =
      document.getElementById('project-row-template').content.firstElementChild;
    const cover = featured.querySelector('.feature-cover');
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const pointerCapable = matchMedia('(hover: hover) and (pointer: fine)');
    const cursor = document.querySelector('.large-project-cursor');
    let opener = null;
    let activeStudy = null;
    let pointerFrame = 0;
    let pointerOnCover = false;
    let clientX = 0;
    let clientY = 0;
    let backdropDown = false;
    const textAt = (root, selector, value) => {
      root.querySelector(selector).textContent = value;
    };

    function assignArtwork(element, project, alt) {
      element.hidden = !project.image;
      if (project.image) element.src = project.image;
      else element.removeAttribute('src');
      element.alt = alt;
    }

    function makeProjectRow(project, index) {
      const row = projectTemplate.cloneNode(true);
      row.href = project.hash;
      for (const [field, value] of Object.entries({
        index: String(index + 1).padStart(2, '0'),
        name: project.title,
        discipline: project.discipline,
        year: project.year,
      }))
        textAt(row, '.project-' + field, value);
      assignArtwork(row.querySelector('img'), project, '');
      return row;
    }

    const canOpenDialog = typeof dialog.showModal === 'function';
    if (canOpenDialog) {
      projectList.replaceChildren(...projects.map(makeProjectRow));
      records.hidden = true;
    }

    function splitWords(line, start, step) {
      const words = line.textContent.trim().split(/\s+/);
      const contents = document.createDocumentFragment();
      words.forEach((word, index) => {
        if (index) contents.append(' ');
        const group = document.createElement('span');
        group.className = 'work-word';
        for (const character of word) {
          const letter = document.createElement('span');
          letter.className = 'work-letter';
          letter.style.setProperty('--letter-delay', (start++ * step).toFixed(3) + 's');
          letter.textContent = character;
          group.append(letter);
        }
        contents.append(group);
      });
      line.replaceChildren(contents);
      return start;
    }

    if (first) {
      featured.hidden = false;
      const featureTitle = featured.querySelector('.featured-title');
      featureTitle.setAttribute('aria-label', first.title);
      const line = document.createElement('span');
      line.className = 'feature-line';
      line.setAttribute('aria-hidden', 'true');
      line.textContent = first.title.toUpperCase();
      splitWords(line, 0, 0.026);
      featureTitle.replaceChildren(line);
      textAt(featured, '.caption-role', first.stack);
      cover.hidden = !first.image;
      textAt(featured, '.caption-title', first.caption || first.title + ' — ' + first.discipline);
      cover.setAttribute('aria-label', 'View ' + first.title + ' project details');
      assignArtwork(cover.querySelector('img'), first, first.alt || '');
      featured.querySelectorAll('[data-feature-opener]').forEach((link) => {
        link.href = first.hash;
      });
    } else {
      featured.hidden = true;
    }

    const servicesTitle = document.getElementById('services-title');
    const headingLines = [...servicesTitle.children];
    servicesTitle.setAttribute(
      'aria-label',
      headingLines.map((line) => line.textContent).join(' ')
    );
    let serviceLetter = 0;
    headingLines.forEach((line) => {
      line.setAttribute('aria-hidden', 'true');
      serviceLetter = splitWords(line, serviceLetter, 0.018);
    });

    // Let each item enter at its own position, including new portfolio projects.
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            if (!reducedMotion.matches) {
              if (entry.target.matches('.service-item') && window.gsap) {
                gsap.from(entry.target.querySelector('summary').children, {
                  y: 8,
                  opacity: 0,
                  duration: 0.38,
                  stagger: 0.035,
                  ease: 'power2.out',
                  clearProps: 'transform,opacity',
                });
              } else {
                entry.target.classList.add('scroll-enter');
              }
            }
            observer.unobserve(entry.target);
          }
        },
        { rootMargin: '0px 0px -4% 0px' }
      );
      const targets = document.querySelectorAll(
        '.about-meta, .featured-title, .feature-caption, .project-row, ' +
          '.services-heading h2, .service-item, .contact-title, .contact-columns'
      );
      targets.forEach((target) => observer.observe(target));
      function finishToolkitEntrance() {
        window.gsap
          ?.getTweensOf(serviceList.querySelectorAll('summary > *'))
          .forEach((tween) => tween.progress(1));
      }
      reducedMotion.addEventListener(
        'change',
        () => {
          if (reducedMotion.matches) finishToolkitEntrance();
        },
        lifecycle
      );
      disposePage.push(() => {
        observer.disconnect();
        finishToolkitEntrance();
      });
    }

    function resetPointer() {
      cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
      pointerOnCover = false;
      document.body.classList.remove('work-cursor-active');
      cover.style.removeProperty('--tilt-x');
      cover.style.removeProperty('--tilt-y');
    }

    function renderPointer() {
      pointerFrame = 0;
      const rect = featured.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width;
      const y = (clientY - rect.top) / rect.height;
      cover.style.setProperty('--tilt-x', (y - 0.5) * -24.2 + 'deg');
      cover.style.setProperty('--tilt-y', (x - 0.5) * 30.8 + 'deg');
      if (pointerOnCover)
        cursor.style.transform = 'translate3d(' + (clientX - 50) + 'px,' + (clientY - 50) + 'px,0)';
      document.body.classList.toggle('work-cursor-active', pointerOnCover);
    }

    function pointerMove(event) {
      if (
        reduceMotion.matches ||
        !pointerCapable.matches ||
        event.pointerType === 'touch' ||
        document.body.classList.contains('modal-open')
      )
        return;
      clientX = event.clientX;
      clientY = event.clientY;
      pointerOnCover = cover.contains(event.target);
      if (!pointerFrame) pointerFrame = requestAnimationFrame(renderPointer);
    }
    featured.addEventListener('pointermove', pointerMove, { passive: true });
    featured.addEventListener('pointerleave', resetPointer);
    featured.addEventListener('pointercancel', resetPointer);
    window.addEventListener('blur', resetPointer);
    document.addEventListener('modalchange', resetPointer);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) resetPointer();
    });
    reduceMotion.addEventListener('change', () => {
      if (reduceMotion.matches) resetPointer();
    });
    pointerCapable.addEventListener('change', resetPointer);

    for (const row of serviceList.querySelectorAll('details')) {
      const summary = row.querySelector('summary');
      const panel = row.querySelector('.service-panel');
      let hoverOpened = false;
      let targetOpen = row.open;
      let tween = null;
      const isExpanded = () => (tween ? targetOpen : row.open);

      function setExpanded(open) {
        if (isExpanded() === open) return;
        targetOpen = open;
        tween?.kill();
        if (!window.gsap || reducedMotion.matches) {
          row.open = open;
          return;
        }

        // Keep the native disclosure open until its closing animation finishes.
        const wasClosed = !row.open;
        row.open = true;
        panel.style.overflow = 'clip';
        panel.inert = !open;
        if (wasClosed) gsap.set(panel, { height: 0, opacity: 0 });
        tween = gsap.to(panel, {
          height: open ? 'auto' : 0,
          opacity: open ? 1 : 0,
          duration: open ? 0.34 : 0.22,
          ease: open ? 'power3.out' : 'power2.inOut',
          onComplete() {
            row.open = open;
            panel.inert = false;
            gsap.set(panel, { clearProps: 'height,opacity,overflow' });
            tween = null;
          },
        });
      }

      row.addEventListener(
        'pointerenter',
        (event) => {
          if (event.pointerType !== 'mouse' || isExpanded()) return;
          hoverOpened = true;
          setExpanded(true);
        },
        lifecycle
      );

      function collapseAfterHover() {
        if (hoverOpened && !row.matches(':hover, :focus-within')) {
          hoverOpened = false;
          setExpanded(false);
        }
      }
      row.addEventListener('pointerleave', collapseAfterHover, lifecycle);
      row.addEventListener('focusout', () => queueMicrotask(collapseAfterHover), lifecycle);
      summary.addEventListener(
        'click',
        (event) => {
          event.preventDefault();
          hoverOpened = false;
          setExpanded(!isExpanded());
        },
        lifecycle
      );
      row.addEventListener(
        'keydown',
        (event) => {
          if (event.key === 'Escape' && isExpanded()) {
            summary.focus();
            hoverOpened = false;
            setExpanded(false);
          }
        },
        lifecycle
      );
      reducedMotion.addEventListener(
        'change',
        () => {
          if (reducedMotion.matches) tween?.progress(1);
        },
        lifecycle
      );
      disposePage.push(() => tween?.kill());
    }

    function showStudy(project, trigger) {
      if (!canOpenDialog) return;
      textAt(dialog, '#case-title', project.title);
      dialog.querySelector('.case-body').replaceChildren(
        ...Array.from(project.record.children)
          .slice(1)
          .map((node) => node.cloneNode(true))
      );
      activeStudy = project;
      opener = trigger || projectList.querySelector('a[href="' + project.hash + '"]');
      if (!dialog.open) dialog.showModal();
      setModalState(true);
      dialog.scrollTop = 0;
      closeButton.focus({ preventScroll: true });
    }

    function dismissStudy() {
      if (!activeStudy) return;
      dialog.close();
      activeStudy = null;
      setModalState(false);
      opener?.focus({ preventScroll: true });
      opener = null;
    }

    function syncStudy() {
      const project = projects.find((item) => item.hash === location.hash);
      if (project && activeStudy !== project) showStudy(project);
      else if (!project) dismissStudy();
    }

    function visitStudy(event) {
      const link = event.target.closest('a[href^="#study-"]');
      if (
        !link ||
        !canOpenDialog ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const project = projects.find((item) => item.hash === link.hash);
      if (!project) return;
      event.preventDefault();
      if (location.hash !== project.hash)
        history.pushState({ portfolioStudy: true }, '', project.hash);
      showStudy(project, link);
    }

    function closeStudy() {
      if (!activeStudy) return;
      if (history.state?.portfolioStudy) {
        history.back();
      } else {
        history.replaceState(null, '', '#work');
        dismissStudy();
        goToSection('#work');
      }
    }

    featured.addEventListener('click', visitStudy, lifecycle);
    projectList.addEventListener('click', visitStudy, lifecycle);
    window.addEventListener('popstate', syncStudy, lifecycle);
    window.addEventListener('hashchange', syncStudy, lifecycle);
    closeButton.addEventListener('click', closeStudy, lifecycle);
    dialog.addEventListener(
      'cancel',
      (event) => {
        event.preventDefault();
        closeStudy();
      },
      lifecycle
    );
    syncStudy();

    function outside(event) {
      const r = dialog.getBoundingClientRect();
      return (
        event.target === dialog &&
        (event.clientX < r.left ||
          event.clientX > r.right ||
          event.clientY < r.top ||
          event.clientY > r.bottom)
      );
    }
    dialog.addEventListener('pointerdown', (event) => {
      backdropDown = outside(event);
    });
    dialog.addEventListener('click', (event) => {
      if (backdropDown && outside(event)) closeStudy();
      backdropDown = false;
    });
  })();
}
