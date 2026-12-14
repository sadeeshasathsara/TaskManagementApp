import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Path, Polyline, Rect } from 'react-native-svg';
import { COLORS } from '../../theme';
import styles from './style';

export type IconName =
  | 'home'
  | 'profile'
  | 'plus'
  | 'minus'
  | 'search'
  | 'close'
  | 'back'
  | 'edit'
  | 'trash'
  | 'check'
  | 'checkCircle'
  | 'users'
  | 'user'
  | 'userPlus'
  | 'chevronRight'
  | 'eye'
  | 'eyeOff'
  | 'logout'
  | 'alert'
  | 'clock'
  | 'comment'
  | 'layers'
  | 'currency'
  | 'building'
  | 'shield'
  | 'clipboard';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export default function Icon({
  name,
  size = 20,
  color = COLORS.ink,
  strokeWidth = 1.85,
}: IconProps) {
  const c = {
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <View style={styles.wrapper}>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        {name === 'home' && (
          <>
            <Rect x="3.5" y="3.5" width="7" height="7" rx="1.6" {...c} />
            <Rect x="13.5" y="3.5" width="7" height="7" rx="1.6" {...c} />
            <Rect x="3.5" y="13.5" width="7" height="7" rx="1.6" {...c} />
            <Rect x="13.5" y="13.5" width="7" height="7" rx="1.6" {...c} />
          </>
        )}
        {name === 'profile' && (
          <>
            <Circle cx="12" cy="8.2" r="3.8" {...c} />
            <Path d="M4.5 20c0-3.8 3.4-6.2 7.5-6.2s7.5 2.4 7.5 6.2" {...c} />
          </>
        )}
        {name === 'plus' && (
          <>
            <Line x1="12" y1="5" x2="12" y2="19" {...c} />
            <Line x1="5" y1="12" x2="19" y2="12" {...c} />
          </>
        )}
        {name === 'minus' && <Line x1="5" y1="12" x2="19" y2="12" {...c} />}
        {name === 'search' && (
          <>
            <Circle cx="11" cy="11" r="6.8" {...c} />
            <Path d="M20 20l-4.1-4.1" {...c} />
          </>
        )}
        {name === 'close' && (
          <>
            <Line x1="18" y1="6" x2="6" y2="18" {...c} />
            <Line x1="6" y1="6" x2="18" y2="18" {...c} />
          </>
        )}
        {name === 'back' && (
          <>
            <Path d="M15 18l-6-6 6-6" {...c} />
          </>
        )}
        {name === 'edit' && (
          <>
            <Path d="M11 4H4.8A1.8 1.8 0 0 0 3 5.8v13.4A1.8 1.8 0 0 0 4.8 21h13.4a1.8 1.8 0 0 0 1.8-1.8V13" {...c} />
            <Path d="M18.5 3.5a2.12 2.12 0 0 1 3 3L12 16l-4 1 1-4 9.5-9.5z" {...c} />
          </>
        )}
        {name === 'trash' && (
          <>
            <Polyline points="3 6 5 6 21 6" {...c} />
            <Path d="M19 6l-1 13.2a2 2 0 0 1-2 1.8H8a2 2 0 0 1-2-1.8L5 6" {...c} />
            <Path d="M10 11v6" {...c} />
            <Path d="M14 11v6" {...c} />
            <Path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" {...c} />
          </>
        )}
        {name === 'check' && <Polyline points="20 6 9 17 4 12" {...c} />}
        {name === 'checkCircle' && (
          <>
            <Circle cx="12" cy="12" r="9.2" {...c} />
            <Polyline points="8.5 12.2 11 14.7 15.8 9.6" {...c} />
          </>
        )}
        {name === 'users' && (
          <>
            <Path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" {...c} />
            <Circle cx="9" cy="7" r="3.5" {...c} />
            <Path d="M22 21v-2a4 4 0 0 0-3-3.87" {...c} />
            <Path d="M16 3.13a3.5 3.5 0 0 1 0 6.75" {...c} />
          </>
        )}
        {name === 'user' && (
          <>
            <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" {...c} />
            <Circle cx="12" cy="7" r="3.8" {...c} />
          </>
        )}
        {name === 'userPlus' && (
          <>
            <Path d="M16 21v-2a4 4 0 0 0-4-4H5.5a4 4 0 0 0-4 4v2" {...c} />
            <Circle cx="8.75" cy="7" r="3.5" {...c} />
            <Line x1="19" y1="8" x2="19" y2="14" {...c} />
            <Line x1="16" y1="11" x2="22" y2="11" {...c} />
          </>
        )}
        {name === 'chevronRight' && <Path d="M9.5 6l6 6-6 6" {...c} />}
        {name === 'eye' && (
          <>
            <Path d="M1.8 12S5.6 5 12 5s10.2 7 10.2 7-3.8 7-10.2 7S1.8 12 1.8 12z" {...c} />
            <Circle cx="12" cy="12" r="2.8" {...c} />
          </>
        )}
        {name === 'eyeOff' && (
          <>
            <Path d="M17.9 17.9A10.1 10.1 0 0 1 12 19C5.6 19 1.8 12 1.8 12a18 18 0 0 1 4.8-5.5M9.9 5.2A9 9 0 0 1 12 5c6.4 0 10.2 7 10.2 7a18 18 0 0 1-2.2 3.1M14.1 14.1a2.8 2.8 0 1 1-4.2-4.2" {...c} />
            <Line x1="3" y1="3" x2="21" y2="21" {...c} />
          </>
        )}
        {name === 'logout' && (
          <>
            <Path d="M9.5 20.5H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h3.5" {...c} />
            <Polyline points="16 16.5 20.5 12 16 7.5" {...c} />
            <Line x1="20.5" y1="12" x2="9.5" y2="12" {...c} />
          </>
        )}
        {name === 'alert' && (
          <>
            <Circle cx="12" cy="12" r="9.2" {...c} />
            <Line x1="12" y1="8" x2="12" y2="12.5" {...c} />
            <Line x1="12" y1="16" x2="12.01" y2="16" {...c} />
          </>
        )}
        {name === 'clock' && (
          <>
            <Circle cx="12" cy="12" r="9.2" {...c} />
            <Polyline points="12 7 12 12 15.5 13.8" {...c} />
          </>
        )}
        {name === 'comment' && (
          <>
            <Path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" {...c} />
          </>
        )}
        {name === 'layers' && (
          <>
            <Path d="M12 2.8L2.5 7.8L12 12.8L21.5 7.8L12 2.8Z" {...c} />
            <Path d="M2.5 12.5L12 17.5L21.5 12.5" {...c} />
            <Path d="M2.5 17.2L12 22.2L21.5 17.2" {...c} />
          </>
        )}
        {name === 'currency' && (
          <>
            <Rect x="2.8" y="5.5" width="18.4" height="13" rx="2.2" {...c} />
            <Circle cx="12" cy="12" r="2.6" {...c} />
            <Line x1="6.2" y1="12" x2="6.3" y2="12" {...c} />
            <Line x1="17.7" y1="12" x2="17.8" y2="12" {...c} />
          </>
        )}
        {name === 'building' && (
          <>
            <Rect x="4" y="3" width="16" height="18" rx="1.8" {...c} />
            <Line x1="9" y1="8" x2="9.01" y2="8" {...c} />
            <Line x1="15" y1="8" x2="15.01" y2="8" {...c} />
            <Line x1="9" y1="12" x2="9.01" y2="12" {...c} />
            <Line x1="15" y1="12" x2="15.01" y2="12" {...c} />
            <Path d="M10 21v-4.5h4V21" {...c} />
          </>
        )}
        {name === 'shield' && (
          <>
            <Path d="M12 3l7.5 3.2v5.3c0 4.6-3.2 8.6-7.5 9.8-4.3-1.2-7.5-5.2-7.5-9.8V6.2L12 3z" {...c} />
            <Polyline points="9 12 11.2 14.2 15.3 9.8" {...c} />
          </>
        )}
        {name === 'clipboard' && (
          <>
            <Rect x="5" y="4.5" width="14" height="16.5" rx="2" {...c} />
            <Path d="M9 4.5V3.8A1.3 1.3 0 0 1 10.3 2.5h3.4A1.3 1.3 0 0 1 15 3.8v.7" {...c} />
            <Line x1="8.5" y1="10.5" x2="15.5" y2="10.5" {...c} />
            <Line x1="8.5" y1="14.5" x2="13.5" y2="14.5" {...c} />
          </>
        )}
      </Svg>
    </View>
  );
}
