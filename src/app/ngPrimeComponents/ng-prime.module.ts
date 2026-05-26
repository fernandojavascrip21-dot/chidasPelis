import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenubarModule } from 'primeng/menubar';
import { RippleModule } from 'primeng/ripple';
import { BadgeModule } from 'primeng/badge';
import { AvatarModule } from 'primeng/avatar';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CarouselModule } from 'primeng/carousel';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MenubarModule,
    RippleModule,
    BadgeModule,
    AvatarModule,
    InputTextModule,
    CardModule,
    ButtonModule,
    TagModule,
    CarouselModule


  ],
  exports:[
    MenubarModule,
    RippleModule,
    BadgeModule,
    AvatarModule,
    InputTextModule,
    CardModule,
    ButtonModule,
    TagModule,
    CarouselModule
  ]
})
export class NgPrimeModule { }
