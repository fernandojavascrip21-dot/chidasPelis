import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  getMenu(): MenuItem[] {
    const menu: MenuItem[] = [
      {
        label: 'Inicio',
        icon: 'pi pi-home',
        routerLink: '/',
      },
      {
        label: 'Series',
        icon: 'pi pi-desktop',
        routerLink: '/series',
        items: [
          { label: 'Acción', icon: 'pi pi-bolt' },
          { label: 'Ciencia Ficción', icon: 'pi pi-globe' },
          { label: 'Terror', icon: 'pi pi-exclamation-triangle' },
          { label: 'Romance', icon: 'pi pi-heart' },
          { label: 'Anime', icon: 'pi pi-star-fill' },
        ],
      },
      {
        label: 'Documentales',
        icon: 'pi pi-book',
        routerLink: '/documentales',
      },
      {
        label: 'Deportes',
        icon: 'pi pi-flag',
        routerLink: '/deportes',
      },
      {
        label: 'Películas',
        icon: 'pi pi-video',
        items: [
          { label: 'Acción', icon: 'pi pi-bolt' },
          { label: 'Ciencia Ficción', icon: 'pi pi-globe' },
          { label: 'Terror', icon: 'pi pi-exclamation-triangle' },
          { label: 'Romance', icon: 'pi pi-heart' },
          { label: 'Anime', icon: 'pi pi-star-fill' },
        ],
      },
      {
        label: 'Recomendaciones',
        icon: 'pi pi-star',
        routerLink: '/recomendaciones',
        badge: '3',
      },
    ];

    return menu;
  }
}
