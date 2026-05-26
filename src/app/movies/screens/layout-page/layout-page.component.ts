import { Component, inject, OnInit } from '@angular/core';
import { MenuService } from '@app/services/menu-services';
import { MenuItem } from 'primeng/api';


@Component({
  selector: 'app-layout-page',
  templateUrl: './layout-page.component.html',
  styleUrl: './layout-page.component.css'
})
export class LayoutPageComponent implements OnInit {

  private itemMenu = inject(MenuService);

  itemsMenu: MenuItem[] = [];

  ngOnInit(): void {
    this.itemsMenu = this.itemMenu.getMenu();
  }
}

