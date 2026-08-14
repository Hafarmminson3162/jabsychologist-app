import React from 'react';

interface GaugeProps {
  value: number; // 0 to 100
  label?: string;
  sublabel?: string;
  size?: number;
  strokeWidth?: number;
  color?: string;
}

export const Gauge: React.FC<GaugeProps> = ({
  value,
  label = 'Đồng hồ Thuật toán Bayes',
  sublabel = '(Đo độ tin cậy tương thích)',
  size = 140,
  strokeWidth = 12,
  color = '#4CAF50'
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedValue = Math.min(100, Math.max(0, value));
  const strokeDashoffset = circumference - (clampedValue / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          className="w-full h-full transform -rotate-90"
          viewBox={`0 0 ${size} ${size}`}
        >
          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E2EADF"
            strokeWidth={strokeWidth}
          />
          {/* Animated Fill Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-2xl font-bold text-[#20301F]">
            {clampedValue}%
          </span>
        </div>
      </div>
      {label && (
        <div className="text-center mt-2">
          <div className="text-sm font-bold text-[#4F6350]">{label}</div>
          {sublabel && (
            <div className="text-xs font-medium text-[#8A9A85]">{sublabel}</div>
          )}
        </div>
      )}
    </div>
  );
};
