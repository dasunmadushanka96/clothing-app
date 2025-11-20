import { Routes } from '@angular/router';


export const routes: Routes = [


    { path: '', loadComponent: () => import('./home/home.component').then(m => m.HomeComponent) },
    { path: 'newarrivals', loadComponent: () => import('./newarrivals/newarrivals.component').then(m => m.NewarrivalsComponent) },
    { path: 'shop', loadComponent: () => import('./shop/shop.component').then(m => m.ShopComponent) },
    { path: 'upcoming', loadComponent: () => import('./upcoming/upcoming.component').then(m => m.UpcomingComponent) },
    { path: '**', redirectTo: '' }

    //  { path: '', loadChildren: () => import('./home/home.component').then(m => m.HomeComponent)},
    //  { path: 'newarrivals', loadComponent: () => import('./newarrivals/newarrivals.component').then(m => m.NewarrivalsComponent) },
    //  { path: 'shop', loadComponent: () => import('./shop/shop.component').then(m => m.ShopComponent) },
    //  { path: 'upcoming', loadComponent: () => import('./upcoming/upcoming.component').then(m => m.UpcomingComponent) },
    //  { path: '**', redirectTo: '' }


    // { path: 'home', loadChildren: () => import('./home/home.component').then(m => m.HomeComponent)},
    // { path: 'party-shop', loadComponent: () => import('./party-shop/party-shop.component').then(m => m.PartyShopComponent) },
    // { path: 'new-arrivals', loadComponent: () => import('./new-arrivals/new-arrivals.component').then(m => m.NewArrivalsComponent) },
    // { path: 'coming-soon', loadComponent: () => import('./coming-soon/coming-soon.component').then(m => m.ComingSoonComponent) },
    // { path: 'gift-cards', loadComponent: () => import('./gift-cards/gift-cards.component').then(m => m.GiftCardsComponent) },
    // { path: 'cart', loadComponent: () => import('./cart/cart.component').then(m => m.CartComponent) },
    // { path: '**', redirectTo: '' }


];




//
