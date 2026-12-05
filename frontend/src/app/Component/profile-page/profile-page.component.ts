import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

export interface SavedTripItem {
  tin: string;
  pnr: string;
  operatorName: string;
  busType: string;
  fromCity: string;
  toCity: string;
  journeyDate: string;
  departureTime: string;
  arrivalTime: string;
  boardingPoint: string;
  droppingPoint: string;
  seats: string[];
  passengerNames: string[];
  totalPaid: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  bookedOn: string;
}

export interface CoTraveller {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
}

export interface WalletTransaction {
  id: string;
  title: string;
  date: string;
  amount: number;
  type: 'credit' | 'debit';
}

@Component({
  selector: 'app-profile-page',
  templateUrl: './profile-page.component.html',
  styleUrls: ['./profile-page.component.css']
})
export class ProfilePageComponent implements OnInit, OnDestroy {

  isDarkMode: boolean = false;
  activeTab: 'trips' | 'profile' | 'wallet' | 'travellers' | 'payments' | 'help' = 'trips';
  tripFilter: 'upcoming' | 'completed' | 'cancelled' = 'upcoming';
  toastMessage: string = '';

  // Editable Profile State
  isEditingProfile: boolean = false;
  userProfile = {
    fullName: 'Aditya Chavan',
    dob: '2006-08-05',
    gender: 'Male' as 'Male' | 'Female' | 'Other',
    mobile: '9632712034',
    email: 'aditya.chavan@redbus.in',
    state: 'Karnataka',
    city: 'Bengaluru'
  };

  indianStatesList: string[] = [
    'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi NCR (UT)',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Odisha',
    'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh',
    'Uttarakhand', 'West Bengal'
  ];

  // Wallet & Rewards
  walletBalance: number = 500;
  walletTransactions: WalletTransaction[] = [
    { id: 'TXN9081', title: 'Welcome Primo Cashback Bonus', date: '25 Nov, 2026', amount: 300, type: 'credit' },
    { id: 'TXN9044', title: 'On-Time Guarantee Reward (VRL Travels)', date: '18 Nov, 2026', amount: 250, type: 'credit' },
    { id: 'TXN8992', title: 'Redeemed on Bengaluru → Humnabad Ticket', date: '10 Nov, 2026', amount: 50, type: 'debit' }
  ];

  // Saved Co-Travellers
  coTravellers: CoTraveller[] = [
    { id: 'CT-1', name: 'Aditya Chavan', age: 20, gender: 'Male' },
    { id: 'CT-2', name: 'Rohan Kulkarni', age: 21, gender: 'Male' }
  ];
  showAddTravellerForm: boolean = false;
  newTravellerName: string = '';
  newTravellerAge: number | null = null;
  newTravellerGender: 'Male' | 'Female' | 'Other' = 'Male';

  // Saved Payment Methods
  savedUpiIds: string[] = ['aditya9632@okaxis', '9632712034@ybl'];
  newUpiInput: string = '';

  // Trips List
  tripsList: SavedTripItem[] = [
    {
      tin: 'TIN84920174',
      pnr: 'RB649201',
      operatorName: 'VRL Travels',
      busType: 'Volvo 9600 Multi-Axle A/C Sleeper (2+1)',
      fromCity: 'Bengaluru',
      toCity: 'Humnabad',
      journeyDate: '30 Nov, 2026',
      departureTime: '09:00 PM',
      arrivalTime: '07:45 AM',
      boardingPoint: 'Anand Rao Circle Terminal',
      droppingPoint: 'Humnabad NH-65 Bypass Cross',
      seats: ['L4 (Lower)', 'L5 (Lower)'],
      passengerNames: ['Aditya Chavan', 'Rohan Kulkarni'],
      totalPaid: 2490,
      status: 'upcoming',
      bookedOn: '28 Nov, 2026'
    },
    {
      tin: 'TIN73819204',
      pnr: 'RB512089',
      operatorName: 'Orange Tours & Travels',
      busType: 'Mercedes-Benz Multi-Axle A/C Sleeper (2+1)',
      fromCity: 'Hyderabad',
      toCity: 'Mumbai',
      journeyDate: '14 Nov, 2026',
      departureTime: '10:00 PM',
      arrivalTime: '09:15 AM',
      boardingPoint: 'Ameerpet Value Zone Hyper Mart',
      droppingPoint: 'Vashi Plaza Signal Junction',
      seats: ['U2 (Upper)'],
      passengerNames: ['Aditya Chavan'],
      totalPaid: 1450,
      status: 'completed',
      bookedOn: '11 Nov, 2026'
    },
    {
      tin: 'TIN61904412',
      pnr: 'RB390112',
      operatorName: 'Zingbus',
      busType: 'Zingbus Maxx Volvo Multi-Axle A/C Sleeper (2+1)',
      fromCity: 'Bengaluru',
      toCity: 'Mumbai',
      journeyDate: '02 Nov, 2026',
      departureTime: '08:15 PM',
      arrivalTime: '08:45 AM',
      boardingPoint: 'Yeshwantpur Govardhan Theater',
      droppingPoint: 'Andheri East Bisleri Compound',
      seats: ['L7 (Lower)'],
      passengerNames: ['Aditya Chavan'],
      totalPaid: 1620,
      status: 'cancelled',
      bookedOn: '29 Oct, 2026'
    }
  ];

  // Help & FAQ
  openFaqIndex: number | null = 0;
  faqs = [
    {
      q: 'Do I need a physical printout of my bus ticket?',
      a: 'No. All operators on our platform accept mTickets. Simply show your digital e-Ticket PDF or SMS along with a valid Government Photo ID during boarding.'
    },
    {
      q: 'How quickly are refunds processed after cancellation?',
      a: 'Instant UPI refunds are credited within 2–4 hours. Bank card or netbanking refunds reflect within 3–5 business days.'
    },
    {
      q: 'How does the WOMEN10 discount & female seat lock work?',
      a: 'Enabling Women Booking Mode applies 10% OFF (code WOMEN10) on eligible partner operators and reserves berths adjacent to female passengers exclusively for female travellers.'
    }
  ];

  private globalEventsListener: any;

  constructor(private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.syncTheme();
    this.loadSavedAccountData();
    this.globalEventsListener = () => {
      this.syncTheme();
      this.cdr.detectChanges();
    };
    window.addEventListener('themeChanged', this.globalEventsListener);
    window.addEventListener('storage', this.globalEventsListener);
  }

  ngOnDestroy(): void {
    if (this.globalEventsListener) {
      window.removeEventListener('themeChanged', this.globalEventsListener);
      window.removeEventListener('storage', this.globalEventsListener);
    }
  }

  syncTheme(): void {
    const savedTheme = localStorage.getItem('rb_dark_mode');
    this.isDarkMode = savedTheme === 'true' || document.body.classList.contains('dark-mode');
  }

  loadSavedAccountData(): void {
    const savedProfile = localStorage.getItem('rb_user_profile');
    if (savedProfile) {
      try {
        this.userProfile = { ...this.userProfile, ...JSON.parse(savedProfile) };
      } catch {}
    }

    const savedTravellers = localStorage.getItem('rb_co_travellers');
    if (savedTravellers) {
      try {
        this.coTravellers = JSON.parse(savedTravellers);
      } catch {}
    }
  }

  get filteredTrips(): SavedTripItem[] {
    return this.tripsList.filter(t => t.status === this.tripFilter);
  }

  get userInitials(): string {
    return (this.userProfile.fullName || 'U')
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  showToast(msg: string): void {
    this.toastMessage = msg;
    setTimeout(() => {
      this.toastMessage = '';
    }, 3000);
  }

  saveProfileChanges(): void {
    localStorage.setItem('rb_user_profile', JSON.stringify(this.userProfile));
    this.isEditingProfile = false;
    this.showToast('Profile details updated successfully!');
  }

  addCoTraveller(): void {
    if (!this.newTravellerName.trim() || !this.newTravellerAge || this.newTravellerAge < 1) {
      this.showToast('Please enter a valid name and age');
      return;
    }
    this.coTravellers.push({
      id: 'CT-' + Date.now(),
      name: this.newTravellerName.trim(),
      age: this.newTravellerAge,
      gender: this.newTravellerGender
    });
    localStorage.setItem('rb_co_travellers', JSON.stringify(this.coTravellers));
    this.newTravellerName = '';
    this.newTravellerAge = null;
    this.showAddTravellerForm = false;
    this.showToast('Co-traveller saved to your profile');
  }

  removeCoTraveller(id: string): void {
    this.coTravellers = this.coTravellers.filter(c => c.id !== id);
    localStorage.setItem('rb_co_travellers', JSON.stringify(this.coTravellers));
    this.showToast('Co-traveller removed');
  }

  addUpiId(): void {
    const clean = this.newUpiInput.trim();
    if (!clean || !clean.includes('@')) {
      this.showToast('Enter a valid UPI ID (e.g. name@okaxis)');
      return;
    }
    this.savedUpiIds.push(clean);
    this.newUpiInput = '';
    this.showToast('UPI ID linked successfully');
  }

  removeUpiId(upi: string): void {
    this.savedUpiIds = this.savedUpiIds.filter(u => u !== upi);
    this.showToast('UPI ID removed');
  }

  copyPromoCode(code: string): void {
    navigator.clipboard?.writeText(code);
    this.showToast(`Promo code ${code} copied! Apply at checkout.`);
  }

  cancelUpcomingTrip(trip: SavedTripItem): void {
    trip.status = 'cancelled';
    const refundAmt = Math.round(trip.totalPaid * 0.75);
    this.walletBalance += refundAmt;
    this.walletTransactions.unshift({
      id: 'TXN' + Math.floor(1000 + Math.random() * 9000),
      title: `75% Refund: ${trip.fromCity} → ${trip.toCity} (${trip.pnr})`,
      date: '28 Nov, 2026',
      amount: refundAmt,
      type: 'credit'
    });
    this.showToast(`Ticket ${trip.pnr} cancelled. ₹${refundAmt} refunded to redBus Wallet.`);
  }

  bookAgain(trip: SavedTripItem): void {
    this.router.navigate(['/select-bus'], {
      queryParams: { from: trip.fromCity, to: trip.toCity, date: '2026-11-29' }
    });
  }

  downloadTripPdf(trip: SavedTripItem): void {
    const win = window.open('', '_blank', 'width=820,height=900');
    if (!win) {
      this.showToast('Allow pop-ups to view your e-Ticket PDF.');
      return;
    }
    win.document.write(`
      <html>
        <head><title>redBus_eTicket_${trip.tin}</title></head>
        <body style="font-family:Segoe UI,Arial,sans-serif;padding:24px;background:#f8fafc;">
          <div style="max-width:680px;margin:0 auto;background:#fff;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;">
            <div style="background:#d84e55;color:#fff;padding:18px 24px;display:flex;justify-content:space-between;">
              <strong style="font-size:22px;">redBus e-TICKET</strong>
              <span>TIN: ${trip.tin} | PNR: ${trip.pnr}</span>
            </div>
            <div style="padding:20px 24px;">
              <h2 style="margin:0 0 6px;">${trip.fromCity} ➔ ${trip.toCity}</h2>
              <p style="color:#64748b;margin:0 0 16px;">${trip.journeyDate} • ${trip.departureTime} - ${trip.arrivalTime}</p>
              <p><strong>Operator:</strong> ${trip.operatorName} (${trip.busType})</p>
              <p><strong>Boarding:</strong> ${trip.boardingPoint}</p>
              <p><strong>Dropping:</strong> ${trip.droppingPoint}</p>
              <p><strong>Seats:</strong> ${trip.seats.join(', ')}</p>
              <p><strong>Passengers:</strong> ${trip.passengerNames.join(', ')}</p>
              <hr style="border:none;border-top:1px dashed #cbd5e1;margin:16px 0;" />
              <strong style="color:#15803d;font-size:18px;">Total Fare Paid: ₹${trip.totalPaid}</strong>
            </div>
          </div>
          <script>window.onload = function(){ window.print(); };</script>
        </body>
      </html>
    `);
    win.document.close();
  }
}