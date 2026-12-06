var script_gogle = document.createElement('script');
script_gogle.async = true;
script_gogle.src = '/js/google_analytics.js';

var head_tag_google = document.getElementsByTagName('head');

head_tag_google.item(0).appendChild(script_gogle);

//document.write('<div class="banner2"><span class="banner_image"><script src="https://adm.shinobi.jp/s/9da97e83241c682253fcfe03fb4bef24"></script></span></div>');
