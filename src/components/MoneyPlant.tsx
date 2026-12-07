import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  RadialGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

export default function MoneyPlant({ size = 96 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Defs>
        <LinearGradient id="gold" x1="0" y1="0" x2="0.8" y2="1">
          <Stop offset="0" stopColor="#FFEFB4" />
          <Stop offset="0.42" stopColor="#F6C43F" />
          <Stop offset="1" stopColor="#C9871A" />
        </LinearGradient>
        <LinearGradient id="goldDeep" x1="0" y1="0" x2="0.6" y2="1">
          <Stop offset="0" stopColor="#F2BE43" />
          <Stop offset="1" stopColor="#A46C16" />
        </LinearGradient>
        <LinearGradient id="leaf" x1="0" y1="0" x2="0.9" y2="1">
          <Stop offset="0" stopColor="#B6F07F" />
          <Stop offset="1" stopColor="#2C8A44" />
        </LinearGradient>
        <LinearGradient id="blue" x1="0" y1="1" x2="1" y2="0">
          <Stop offset="0" stopColor="#2B5FD0" />
          <Stop offset="1" stopColor="#86BBF5" />
        </LinearGradient>
        <RadialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
          <Stop offset="0" stopColor="#F6C43F" stopOpacity="0.3" />
          <Stop offset="1" stopColor="#F6C43F" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      <Circle cx={58} cy={48} r={50} fill="url(#glow)" />

      {/* blue swoosh behind the coin */}
      <Path
        d="M40 92c-16-24-8-52 20-70"
        stroke="url(#blue)"
        strokeWidth={6.5}
        strokeLinecap="round"
        fill="none"
      />
      <Path d="M56 18.5l16 1.5-9.5 11.5z" fill="#86BBF5" />

      {/* coin pile */}
      <Ellipse cx={88} cy={106} rx={24} ry={7.4} fill="url(#goldDeep)" />
      <Ellipse cx={84} cy={98} rx={22} ry={6.8} fill="url(#gold)" />
      <Ellipse cx={94} cy={90} rx={17} ry={5.4} fill="url(#goldDeep)" />

      {/* stem + leaves */}
      <Path d="M58 88c-1-10-3-18-7-25" stroke="#3F9B4F" strokeWidth={5} strokeLinecap="round" fill="none" />
      <Path d="M53 74c-12 0-19-9-18-19 11-1 19 8 18 19z" fill="url(#leaf)" />
      <Path d="M56 64c6-12 19-15 25-8-3 11-15 16-25 8z" fill="url(#leaf)" />

      {/* main coin */}
      <Circle cx={56} cy={40} r={20} fill="url(#gold)" />
      <Circle cx={56} cy={40} r={15.4} stroke="rgba(255,255,255,0.5)" strokeWidth={1.1} fill="none" />
      <SvgText x={56} y={47.5} fontSize={18} fontWeight="700" fill="#FFF9E4" textAnchor="middle">
        $
      </SvgText>
      {/* circular arrow on the coin */}
      <Path
        d="M64.5 31.5a9 9 0 1 0 2 9"
        stroke="#FFFFFF"
        strokeWidth={1.9}
        strokeLinecap="round"
        fill="none"
        opacity={0.95}
      />
      <Path d="M66.6 27.6l1.6 5.4-5.5.2z" fill="#FFFFFF" />

      {/* scattered coins */}
      <Circle cx={22} cy={50} r={5.6} fill="url(#gold)" />
      <Circle cx={99} cy={50} r={5} fill="url(#goldDeep)" />
      <Circle cx={100} cy={72} r={6.2} fill="url(#gold)" />
      <Circle cx={34} cy={30} r={4.2} fill="url(#goldDeep)" />
    </Svg>
  );
}
