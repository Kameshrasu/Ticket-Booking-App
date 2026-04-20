import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-navbar',
  imports: [CommonModule ,FormsModule ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
      
selectedCity: string = 'Delhi-NCR';
  isLocationModalOpen: boolean = false;
  isProfileOpen: boolean = false;
 
  popularCities = [
    { name: 'Mumbai',     img: 'https://in.bmscdn.com/m6/images/common-modules/regions/mumbai.png' },
    { name: 'Delhi-NCR',  img: 'https://in.bmscdn.com/m6/images/common-modules/regions/ncr.png'    },
    { name: 'Bengaluru',  img: 'https://in.bmscdn.com/m6/images/common-modules/regions/bang.png'   },
    { name: 'Hyderabad',  img: 'https://in.bmscdn.com/m6/images/common-modules/regions/hyd.png'    },
    { name: 'Ahmedabad',  img: 'https://in.bmscdn.com/m6/images/common-modules/regions/ahd.png'    },
    { name: 'Chandigarh', img: 'https://in.bmscdn.com/m6/images/common-modules/regions/chd.png'    },
    { name: 'Pune',       img: 'https://in.bmscdn.com/m6/images/common-modules/regions/pune.png'   },
    { name: 'Chennai',    img: 'https://in.bmscdn.com/m6/images/common-modules/regions/chen.png'   },
    { name: 'Kolkata',    img: 'https://in.bmscdn.com/m6/images/common-modules/regions/kolk.png'   },
    { name: 'Kochi',      img: 'https://in.bmscdn.com/m6/images/common-modules/regions/koch.png'   },
  ];
 
  toggleLocationModal(): void {
    this.isLocationModalOpen = !this.isLocationModalOpen;
    this.isProfileOpen = false;
  }
 
  toggleProfile(): void {
    this.isProfileOpen = !this.isProfileOpen;
    this.isLocationModalOpen = false;
  }
 
  selectCity(city: string): void {
    this.selectedCity = city;
    this.isLocationModalOpen = false;
  }

}
