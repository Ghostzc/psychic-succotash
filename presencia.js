(function () {
  var id = new URLSearchParams(location.search).get('id');
  if (!id || typeof firebase === 'undefined') return;

  var ref = firebase.database().ref('logins/' + id);
  var con = firebase.database().ref('.info/connected');

  con.on('value', function (s) {
    if (s.val() !== true) return;

    ref.onDisconnect().update({
      online: false,
      salida: Date.now(),
      ultimaSenal: Date.now()
    }).then(function () {
      ref.update({
        online: true,
        entrada: Date.now(),
        ultimaSenal: Date.now(),
        pagina: location.pathname.split('/').pop()
      });
    });
  });

  // latido cada 8 segundos
  setInterval(function () {
    ref.update({ online: true, ultimaSenal: Date.now() });
  }, 8000);

  // por si acaso
  window.addEventListener('pagehide', function () {
    ref.update({ online: false, salida: Date.now() });
  });
})();