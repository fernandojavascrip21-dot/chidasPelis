export class MenuServiceModel {
  icon: string;
  label: string;
  items?: MenuItem[];
  route: string;

  constructor(opt: MenuServiceModel) {
    this.icon = opt.icon;
    this.label = opt.label;
    this.items = opt.items;
    this.route = opt.route;
  }
}

class MenuItem {
  items?: {
    label: string;
    router: string;
  }[];

  constructor(opt?: MenuItem) {
    this.items = opt?.items ?? [];
  }
}

