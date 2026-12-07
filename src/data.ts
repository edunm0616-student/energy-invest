import { ImageSourcePropType } from 'react-native';

export type Asset = {
  id: string;
  title: string;
  change: string;
  subtitle: string;
  image: ImageSourcePropType;
  detailImage?: ImageSourcePropType;
  headline: string;
  body: string;
  kind: 'stock' | 'investment';
};

const BODY =
  'Cooling towers push out plumes that carry heat high into the atmosphere. ' +
  'Across the basin, wind farms and solar arrays are being stacked on the same grid, ' +
  'turning what used to be waste heat into a tradable commodity.';

export const stocks: Asset[] = [
  {
    id: 'millmando-1',
    title: 'Millmando',
    change: '0.523',
    subtitle: '15.8% returns in 3 months',
    image: require('../assets/img/stock1.jpg'),
    detailImage: require('../assets/img/hero.jpg'),
    headline: 'Creating\nenergy\nhurricanes in\nthe\nenvironment.',
    body: BODY,
    kind: 'stock',
  },
  {
    id: 'millmando-2',
    title: 'Millmando',
    change: '0.267',
    subtitle: '7.5% returns in 9 months',
    image: require('../assets/img/stock2.jpg'),
    headline: 'Solar corridors, stacked into a single yield curve.',
    body: BODY,
    kind: 'stock',
  },
  {
    id: 'millmando-3',
    title: 'Millmando',
    change: '0.184',
    subtitle: '4.2% returns in 6 months',
    image: require('../assets/img/stock3.jpg'),
    headline: 'Wind, priced by the hour instead of the season.',
    body: BODY,
    kind: 'stock',
  },
];

export const investments: Asset[] = [
  {
    id: 'inv-1',
    title: 'Skyline Grid',
    change: '0.412',
    subtitle: '12.4% returns in 4 months',
    image: require('../assets/img/active1.jpg'),
    headline: 'Every tower is a battery if you meter it properly.',
    body: BODY,
    kind: 'investment',
  },
  {
    id: 'inv-2',
    title: 'Rooftop One',
    change: '0.219',
    subtitle: '9.1% returns in 7 months',
    image: require('../assets/img/active2.jpg'),
    headline: 'Rooftops are the cheapest power plant you already own.',
    body: BODY,
    kind: 'investment',
  },
  {
    id: 'inv-3',
    title: 'Turbine Row',
    change: '0.096',
    subtitle: '3.6% returns in 2 months',
    image: require('../assets/img/stock3.jpg'),
    headline: 'Six turbines, one substation, zero excuses.',
    body: BODY,
    kind: 'investment',
  },
];
