<script lang="ts">
  let {
    variant = 'primary',
    size = 'md',
    class: className = '',
    onclick = () => {},
    children
  }: {
    variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    class?: string;
    onclick?: () => void;
    children?: any;
  } = $props();

  const baseClasses = 'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-colors cursor-pointer border';

  const variantClasses = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white border-transparent',
    secondary: 'bg-white hover:bg-gray-50 text-gray-700 border-gray-300',
    success: 'bg-green-600 hover:bg-green-700 text-white border-transparent',
    warning: 'bg-orange-500 hover:bg-orange-600 text-white border-transparent',
    danger: 'bg-red-600 hover:bg-red-700 text-white border-transparent',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-700 border-transparent'
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  const classes = $derived(`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`);
</script>

<button class={classes} {onclick}>
  {@render children?.()}
</button>
