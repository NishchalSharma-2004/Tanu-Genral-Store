import React from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useTheme } from '../../context/ThemeContext';

export function ProductGridSkeleton({ count = 8 }) {
  const { isDark } = useTheme();
  return (
    <SkeletonTheme
      baseColor={isDark ? '#111625' : '#e5e7eb'}
      highlightColor={isDark ? '#1e2942' : '#f3f4f6'}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="glass-panel rounded-2xl p-4 space-y-3">
            <Skeleton height={160} borderRadius={12} />
            <Skeleton width="40%" height={14} />
            <Skeleton width="85%" height={18} />
            <div className="flex justify-between items-center pt-2">
              <Skeleton width={60} height={22} />
              <Skeleton width={90} height={34} borderRadius={10} />
            </div>
          </div>
        ))}
      </div>
    </SkeletonTheme>
  );
}

export function DashboardSkeleton() {
  const { isDark } = useTheme();
  return (
    <SkeletonTheme
      baseColor={isDark ? '#111625' : '#e5e7eb'}
      highlightColor={isDark ? '#1e2942' : '#f3f4f6'}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass-panel rounded-2xl p-4">
              <Skeleton width="50%" height={14} />
              <Skeleton width="70%" height={28} className="mt-2" />
            </div>
          ))}
        </div>
        <Skeleton height={280} borderRadius={16} />
      </div>
    </SkeletonTheme>
  );
}
