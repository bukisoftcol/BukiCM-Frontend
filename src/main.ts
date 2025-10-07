import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault(); // Prevenir la aparición del banner de instalación predeterminado
  // Puedes almacenar el evento en una variable global para usarlo posteriormente
  window['deferredPrompt'] = event;
});

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
