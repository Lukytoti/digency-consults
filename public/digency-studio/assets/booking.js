(() => {
  const host = document.getElementById('cal-booker');
  const status = document.querySelector('.booking-status');
  if (!host || !status) return;
  const origin = 'https://app.cal.com';
  const namespace = 'digency-booking';
  const showStatus = text => { status.textContent = text; status.hidden = !text; };
  function mount() {
    showStatus('Loading available times…');
    const script = document.createElement('script');
    script.src = origin + '/embed/embed.js';
    script.async = true;
    function unavailable() {
      showStatus('The embedded calendar couldn’t load. Use “Open the calendar on Cal.com” above.');
    }
    let timer = setTimeout(unavailable, 10000);
    script.onerror = () => { clearTimeout(timer); unavailable(); };
    // Cal.com’s inline embed queue. Only load the vendor script near the calendar.
    const queue = [];
    const cal = window.Cal = (...args) => {
      if (args[0] !== 'init') { queue.push(args); return; }
      const api = (...command) => api.q.push(command);
      api.q = [args];
      cal.ns[args[1]] = api;
      queue.push(['initNamespace', args[1]]);
    };
    cal.loaded = true;
    cal.ns = {};
    cal.q = queue;
    cal('init', namespace, {origin});
    const widget = cal.ns[namespace];
    widget('on', {action:'linkReady', callback:() => {clearTimeout(timer); showStatus('');}});
    widget('inline', {
      elementOrSelector:'#cal-booker',
      calLink:host.dataset.bookingPath,
      config:{theme:'light', layout:'month_view', useSlotsViewOnSmallScreen:true}
    });
    document.head.appendChild(script);
  }
  if (!('IntersectionObserver' in window)) return mount();
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    mount();
  }, {rootMargin:'400px 0px'});
  observer.observe(document.getElementById('booking'));
})();
