import { FileX, Search, FilterX } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: 'default' | 'search' | 'filter';
  title?: string;
  description?: string;
  className?: string;
}

const icons = {
  default: FileX,
  search: Search,
  filter: FilterX,
};

/**
 * 空状态组件
 */
export function EmptyState({
  icon = 'default',
  title = '暂无数据',
  description = '没有找到相关内容',
  className,
}: EmptyStateProps) {
  const Icon = icons[icon];

  return (
    <div className={cn('flex flex-col items-center justify-center py-12 text-center', className)}>
      <div className="mb-4 rounded-full bg-gray-100 p-4">
        <Icon className="h-8 w-8 text-gray-400" />
      </div>
      <h3 className="mb-2 text-lg font-medium text-gray-900">{title}</h3>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );
}
