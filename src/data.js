import goldCat from '/assets/gold-cat.png';
import silverCat from '/assets/silver-cat.png';
import artificialCat from '/assets/artificial-cat.png';
import bridalCat from '/assets/bridal-cat.png';
import prod1 from '/assets/prod1.png';

export const categories = [
  {
    id: 'gold',
    name: 'Gold Jewellery',
    image: goldCat,
    description: 'Timeless elegance in 22k and 24k gold.'
  },
  {
    id: 'silver',
    name: 'Silver Jewellery',
    image: silverCat,
    description: 'Modern designs crafted in pure sterling silver.'
  },
  {
    id: 'artificial',
    name: 'Artificial Jewellery',
    image: artificialCat,
    description: 'Stunning fashion pieces for every style.'
  },
  {
    id: 'bridal',
    name: 'Bridal Collection',
    image: bridalCat,
    description: 'Exquisite bridal sets for your special day.'
  }
];

export const products = [
  {
    id: 1,
    name: 'Royal Heritage Gold Necklace',
    category: 'Gold',
    price: 125000,
    image: prod1,
    description: 'A masterpiece of craftsmanship, this heritage necklace features intricate filigree work.'
  },
  {
    id: 2,
    name: 'Diamond Solitaire Silver Ring',
    category: 'Silver',
    price: 45000,
    image: prod1,
    description: 'Elegant sterling silver ring featuring a brilliant-cut certified diamond.'
  },
  {
    id: 3,
    name: 'Emerald Green Bridal Set',
    category: 'Bridal',
    price: 250000,
    image: prod1,
    description: 'Complete bridal set with Choker, Earrings, and Maang Tikka.'
  },
  {
    id: 4,
    name: 'Modern Artifice Earring Set',
    category: 'Artificial',
    price: 2500,
    image: prod1,
    description: 'Contemporary design with vibrant stones for a modern look.'
  },
  {
    id: 5,
    name: 'Temple Style Gold Bangle',
    category: 'Gold',
    price: 85000,
    image: prod1,
    description: 'Traditional temple jewellery design in pure gold.'
  },
  {
    id: 6,
    name: 'Moonlight Silver Anklets',
    category: 'Silver',
    price: 5500,
    image: prod1,
    description: 'Delicate silver anklets with a moonlight shimmer.'
  }
];

export const reviews = [
  {
    id: 1,
    name: 'Ananya Sharma',
    rating: 5,
    comment: 'The quality of craftsmanship at Gopal Jeweller is unmatched. I bought my bridal set from here and I felt like royalty.',
    date: '2 months ago'
  },
  {
    id: 2,
    name: 'Rahul Verma',
    rating: 5,
    comment: 'Excellent service and very trustworthy. The designs are modern and the gold purity is guaranteed.',
    date: '1 month ago'
  },
  {
    id: 3,
    name: 'Priya Singh',
    rating: 4,
    comment: 'Beautiful collection of artificial jewellery. Perfect for gifting and daily wear.',
    date: '3 weeks ago'
  },
  {
    id: 4,
    name: 'Suresh Patel',
    rating: 5,
    comment: 'Highly recommended for anyone looking for authentic gold jewellery. The staff is very helpful.',
    date: 'Recent'
  }
];
