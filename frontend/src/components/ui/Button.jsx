import { forwardRef } from 'react';

/*
|--------------------------------------------------------------------------
| Button
|--------------------------------------------------------------------------
| Props:
|   variant   — 'primary' | 'secondary' | 'ghost' | 'danger'
|   size      — 'sm' | 'md' | 'lg'
|   full      — boolean (full width)
|   loading   — boolean (shows spinner + disables)
|   as        — 'button' | 'a' (renders as anchor if needed)
|   ...rest   — all native button/anchor props
*/

const Button = forwardRef(function Button({
  children,
  variant  = 'primary',
  size     = 'md',
  full     = false,
  loading  = false,
  as:      Tag = 'button',
  className = '',
  disabled,
  ...rest
}, ref) {
  const classes = [
    'btn',
    `btn-${variant}`,
    size === 'sm' ? 'btn-sm' : size === 'lg' ? 'btn-lg' : '',
    full     ? 'btn-full'  : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <Tag
      ref={ref}
      className={classes}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && <span className="spinner spinner-sm" />}
      {children}
    </Tag>
  );
});

export default Button;