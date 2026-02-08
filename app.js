(function () {
  const views = {
    landing: document.getElementById('landing'),
    start: document.getElementById('view-start'),
    ende: document.getElementById('view-ende'),
    geothermie: document.getElementById('view-geothermie'),
    'pv-stromspeicher': document.getElementById('view-pv-stromspeicher'),
    'pyrolyse-standort': document.getElementById('view-pyrolyse-standort'),
    wbi: document.getElementById('view-wbi'),
    'geothermie-details': document.getElementById('view-geothermie-details'),
    'pv-stromspeicher-details': document.getElementById('view-pv-stromspeicher-details'),
    'pyrolyse-standort-details': document.getElementById('view-pyrolyse-standort-details'),
    'wbi-details': document.getElementById('view-wbi-details')
  };

  function show(view) {
    Object.values(views).forEach(function (el) {
      if (el) el.classList.toggle('active', el === view);
    });
  }

  document.addEventListener('click', function (e) {
    const go = e.target.closest('[data-go]');
    if (go) {
      e.preventDefault();
      var id = go.dataset.go;
      if (views[id]) show(views[id]);
      return;
    }
    var backTo = e.target.closest('[data-back-to]');
    if (backTo) {
      e.preventDefault();
      var id = backTo.dataset.backTo;
      if (views[id]) show(views[id]);
      return;
    }
    if (e.target.closest('[data-back]')) {
      e.preventDefault();
      show(views.landing);
    }
  });
})();
