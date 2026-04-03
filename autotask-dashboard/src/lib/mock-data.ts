// ============================================================
// AutoTask AI — Mock HVAC Lead Data
// ============================================================
//
// PURPOSE: Provides realistic initial data for UI development.
//
// PRODUCTION REPLACEMENT:
//   Replace mockLeads with results from Google Places Text Search API:
//
//   const res = await fetch(
//     `https://maps.googleapis.com/maps/api/place/textsearch/json` +
//     `?query=HVAC+contractor+in+${encodeURIComponent(city+','+state)}` +
//     `&key=${process.env.GOOGLE_PLACES_API_KEY}`
//   );
//   const data = await res.json();
//   const leads = data.results.map(result => ({
//     id: result.place_id,
//     placeId: result.place_id,
//     name: result.name,
//     address: result.formatted_address,
//     rating: result.rating,
//     reviewCount: result.user_ratings_total,
//     lat: result.geometry.location.lat,
//     lng: result.geometry.location.lng,
//     // phone requires a separate Place Details call:
//     // &fields=formatted_phone_number
//   }));
//
//   For Nearby Search (radius-based):
//   `https://maps.googleapis.com/maps/api/place/nearbysearch/json` +
//   `?location=${lat},${lng}&radius=${radiusMeters}` +
//   `&type=plumber&keyword=HVAC&key=${API_KEY}`
//
// NOTE: placeId values here are stubs ("ChIJ_MOCK_XXX").
//   In production they will be real 27-char Google place IDs
//   used to fetch real reviews via Place Details API.
// ============================================================

import type { Lead } from "@/types";

export const mockLeads: Lead[] = [
  {
    id: "1",
    placeId: "ChIJ_MOCK_001",
    name: "Comfort King HVAC",
    phone: "(512) 555-0182",
    address: "1847 Oak Creek Dr",
    city: "Austin",
    state: "TX",
    zip: "78701",
    rating: 4.2,
    reviewCount: 87,
    lat: 30.2672,
    lng: -97.7431,
    website: "https://comfortkinghvac.com",
  },
  {
    id: "2",
    placeId: "ChIJ_MOCK_002",
    name: "Texas Air Solutions",
    phone: "(512) 555-0247",
    address: "3021 Burnet Rd Suite 110",
    city: "Austin",
    state: "TX",
    zip: "78757",
    rating: 3.8,
    reviewCount: 42,
    lat: 30.3382,
    lng: -97.7364,
  },
  {
    id: "3",
    placeId: "ChIJ_MOCK_003",
    name: "Cool Breeze Heating & Air",
    phone: "(713) 555-0091",
    address: "5504 Westheimer Rd",
    city: "Houston",
    state: "TX",
    zip: "77056",
    rating: 4.7,
    reviewCount: 213,
    lat: 29.7355,
    lng: -95.4675,
    website: "https://coolbreezehouston.com",
  },
  {
    id: "4",
    placeId: "ChIJ_MOCK_004",
    name: "Premier Climate Control",
    phone: "(713) 555-0338",
    address: "2200 Space Park Dr",
    city: "Houston",
    state: "TX",
    zip: "77058",
    rating: 4.1,
    reviewCount: 56,
    lat: 29.5487,
    lng: -95.1019,
  },
  {
    id: "5",
    placeId: "ChIJ_MOCK_005",
    name: "Desert Cool HVAC",
    phone: "(480) 555-0174",
    address: "9812 E McDowell Rd",
    city: "Phoenix",
    state: "AZ",
    zip: "85256",
    rating: 3.9,
    reviewCount: 31,
    lat: 33.4734,
    lng: -111.9002,
  },
  {
    id: "6",
    placeId: "ChIJ_MOCK_006",
    name: "Arizona Air Masters",
    phone: "(602) 555-0562",
    address: "1445 N 44th St",
    city: "Phoenix",
    state: "AZ",
    zip: "85008",
    rating: 4.5,
    reviewCount: 178,
    lat: 33.4573,
    lng: -111.9823,
    website: "https://azairmasters.com",
  },
  {
    id: "7",
    placeId: "ChIJ_MOCK_007",
    name: "Sunshine HVAC Services",
    phone: "(407) 555-0293",
    address: "6771 Narcoossee Rd",
    city: "Orlando",
    state: "FL",
    zip: "32822",
    rating: 4.3,
    reviewCount: 95,
    lat: 28.4816,
    lng: -81.2799,
  },
  {
    id: "8",
    placeId: "ChIJ_MOCK_008",
    name: "Florida Comfort Systems",
    phone: "(407) 555-0441",
    address: "1890 Lee Rd",
    city: "Orlando",
    state: "FL",
    zip: "32810",
    rating: 3.6,
    reviewCount: 24,
    lat: 28.6164,
    lng: -81.4108,
  },
  {
    id: "9",
    placeId: "ChIJ_MOCK_009",
    name: "Mile High HVAC Pros",
    phone: "(303) 555-0127",
    address: "3840 York St",
    city: "Denver",
    state: "CO",
    zip: "80205",
    rating: 4.8,
    reviewCount: 302,
    lat: 39.7733,
    lng: -104.9564,
    website: "https://milehighhvac.com",
  },
  {
    id: "10",
    placeId: "ChIJ_MOCK_010",
    name: "Rocky Mountain Air Care",
    phone: "(720) 555-0385",
    address: "7200 E Hampden Ave",
    city: "Denver",
    state: "CO",
    zip: "80224",
    rating: 4.0,
    reviewCount: 68,
    lat: 39.6565,
    lng: -104.9024,
  },
  {
    id: "11",
    placeId: "ChIJ_MOCK_011",
    name: "Southside Air & Heat",
    phone: "(404) 555-0219",
    address: "2155 Flat Shoals Rd SE",
    city: "Atlanta",
    state: "GA",
    zip: "30316",
    rating: 4.4,
    reviewCount: 141,
    lat: 33.7078,
    lng: -84.3443,
  },
  {
    id: "12",
    placeId: "ChIJ_MOCK_012",
    name: "Georgia HVAC Experts",
    phone: "(678) 555-0073",
    address: "4500 Buford Hwy NE",
    city: "Atlanta",
    state: "GA",
    zip: "30341",
    rating: 3.7,
    reviewCount: 19,
    lat: 33.8769,
    lng: -84.2995,
  },
  {
    id: "13",
    placeId: "ChIJ_MOCK_013",
    name: "Lone Star Heating & Cooling",
    phone: "(214) 555-0461",
    address: "8900 N Central Expy",
    city: "Dallas",
    state: "TX",
    zip: "75231",
    rating: 4.6,
    reviewCount: 256,
    lat: 32.8998,
    lng: -96.7731,
    website: "https://lonestarheatingcooling.com",
  },
  {
    id: "14",
    placeId: "ChIJ_MOCK_014",
    name: "DFW Climate Control",
    phone: "(972) 555-0332",
    address: "1001 W Airport Fwy",
    city: "Irving",
    state: "TX",
    zip: "75062",
    rating: 3.5,
    reviewCount: 15,
    lat: 32.8140,
    lng: -97.0147,
  },
  {
    id: "15",
    placeId: "ChIJ_MOCK_015",
    name: "Sunbelt Air Systems",
    phone: "(602) 555-0788",
    address: "2345 W Glendale Ave",
    city: "Phoenix",
    state: "AZ",
    zip: "85021",
    rating: 4.2,
    reviewCount: 112,
    lat: 33.5385,
    lng: -112.1219,
  },
  {
    id: "16",
    placeId: "ChIJ_MOCK_016",
    name: "Gulf Coast HVAC",
    phone: "(813) 555-0094",
    address: "5600 N Dale Mabry Hwy",
    city: "Tampa",
    state: "FL",
    zip: "33614",
    rating: 4.3,
    reviewCount: 88,
    lat: 27.9962,
    lng: -82.5068,
  },
  {
    id: "17",
    placeId: "ChIJ_MOCK_017",
    name: "Carolina Air Comfort",
    phone: "(704) 555-0356",
    address: "7220 E Independence Blvd",
    city: "Charlotte",
    state: "NC",
    zip: "28227",
    rating: 4.1,
    reviewCount: 73,
    lat: 35.1852,
    lng: -80.7432,
  },
  {
    id: "18",
    placeId: "ChIJ_MOCK_018",
    name: "Peak Performance HVAC",
    phone: "(303) 555-0622",
    address: "12200 W Jewell Ave",
    city: "Lakewood",
    state: "CO",
    zip: "80228",
    rating: 4.9,
    reviewCount: 418,
    lat: 39.6783,
    lng: -105.1271,
    website: "https://peakperformancehvac.com",
  },
  {
    id: "19",
    placeId: "ChIJ_MOCK_019",
    name: "Rapid Response Heating & Air",
    phone: "(469) 555-0511",
    address: "4455 Trinity Mills Rd",
    city: "Carrollton",
    state: "TX",
    zip: "75010",
    rating: 3.4,
    reviewCount: 11,
    lat: 33.0043,
    lng: -96.9074,
  },
  {
    id: "20",
    placeId: "ChIJ_MOCK_020",
    name: "Patriot Air HVAC",
    phone: "(888) 555-0248",
    address: "900 Veterans Memorial Pkwy",
    city: "Warwick",
    state: "RI",
    zip: "02886",
    rating: 4.6,
    reviewCount: 189,
    lat: 41.7001,
    lng: -71.4162,
    website: "https://patriotairhvac.com",
  },
];

// ============================================================
// Mock review data for demo purposes
// ============================================================
// IMPORTANT: In production, these would come EXCLUSIVELY from
// the Google Places API via /api/places/reviews route.
// These mock reviews simulate what real reviews might look like,
// including pain signals (unanswered calls, after-hours issues)
// that AutoTask AI directly addresses.
//
// NEVER use this mock review text in personalized scripts.
// Scripts must only reference reviews returned from the real API.
// ============================================================

import type { Review } from "@/types";

export const mockReviewsByPlaceId: Record<string, Review[]> = {
  ChIJ_MOCK_001: [
    {
      author: "Sarah M.",
      rating: 4,
      text: "Good service overall. The tech was knowledgeable and fixed our AC unit quickly. My only complaint is I called three times before someone answered. Once I got through, everything was great.",
      time: 1709251200,
      relativeTime: "2 months ago",
    },
    {
      author: "James R.",
      rating: 5,
      text: "Excellent work! Had a complete system replacement and they were professional from start to finish. Highly recommend.",
      time: 1706745600,
      relativeTime: "3 months ago",
    },
    {
      author: "Linda P.",
      rating: 3,
      text: "Work was fine but I left a voicemail on a Saturday night when our AC went out and didn't hear back until Monday morning. In Texas heat that's tough. Wish they had after-hours coverage.",
      time: 1704067200,
      relativeTime: "4 months ago",
    },
  ],
  ChIJ_MOCK_003: [
    {
      author: "Michael T.",
      rating: 5,
      text: "These guys are fantastic! Responsive, professional, and fairly priced. Best HVAC company in Houston.",
      time: 1711929600,
      relativeTime: "1 month ago",
    },
    {
      author: "Angela B.",
      rating: 5,
      text: "Fixed our system the same day we called. Amazing service.",
      time: 1709337600,
      relativeTime: "2 months ago",
    },
    {
      author: "David K.",
      rating: 4,
      text: "Very professional. Pricing was transparent and the tech explained everything clearly.",
      time: 1706832000,
      relativeTime: "3 months ago",
    },
    {
      author: "Carla J.",
      rating: 5,
      text: "I've used Cool Breeze for 5 years. Never let me down. Great annual maintenance plan.",
      time: 1704153600,
      relativeTime: "4 months ago",
    },
  ],
  ChIJ_MOCK_009: [
    {
      author: "Tom H.",
      rating: 5,
      text: "Mile High HVAC Pros is the gold standard. On time, priced right, and exceptional work. They installed our new Carrier system in one day.",
      time: 1712016000,
      relativeTime: "1 month ago",
    },
    {
      author: "Rebecca S.",
      rating: 5,
      text: "Couldn't be happier. Called Monday morning, had a tech out by noon. Problem diagnosed and fixed in 2 hours.",
      time: 1709424000,
      relativeTime: "2 months ago",
    },
    {
      author: "Frank D.",
      rating: 4,
      text: "Great company. Only reason for 4 stars is I had to call twice to get a callback initially.",
      time: 1706918400,
      relativeTime: "3 months ago",
    },
  ],
  ChIJ_MOCK_013: [
    {
      author: "Patricia W.",
      rating: 5,
      text: "Lone Star is incredible. Our heat went out on a cold night and they had someone here within 2 hours. Truly 24/7 service.",
      time: 1712102400,
      relativeTime: "1 month ago",
    },
    {
      author: "Carlos M.",
      rating: 4,
      text: "Good technicians. The scheduling process could be smoother — I called and got a voicemail the first time but they called back within 30 minutes.",
      time: 1709510400,
      relativeTime: "2 months ago",
    },
    {
      author: "Susan B.",
      rating: 5,
      text: "5 stars across the board. Professional, clean, and thorough.",
      time: 1707004800,
      relativeTime: "3 months ago",
    },
  ],
  ChIJ_MOCK_019: [
    {
      author: "Kevin L.",
      rating: 2,
      text: "Called multiple times and couldn't reach anyone. Left messages that were never returned. Finally tried a different company. Very disappointing.",
      time: 1712188800,
      relativeTime: "3 weeks ago",
    },
    {
      author: "Mary A.",
      rating: 3,
      text: "The actual repair work was decent but getting them on the phone is nearly impossible. I tried calling after 5pm and the call just rang. No voicemail even.",
      time: 1709596800,
      relativeTime: "2 months ago",
    },
    {
      author: "Tony R.",
      rating: 4,
      text: "When they showed up, the tech was excellent. Getting the appointment was the hard part.",
      time: 1707091200,
      relativeTime: "3 months ago",
    },
  ],
};

export const US_STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
  "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
  "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
  "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
  "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY",
];
