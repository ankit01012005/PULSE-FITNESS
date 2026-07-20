import { ArrowUpRight } from 'lucide-react';

const variants = {
  primary:
    'bg-[#00E676] text-black font-semibold hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(0,230,118,0.5)]',
  outline:
    'border border-white/20 bg-white/5 text-white hover:border-[#00E676]/60 hover:bg-[#00E676]/10',
  ghost: 'text-white hover:bg-white/10',
};

const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-5 text-sm',
  lg: 'h-14 px-6 text-base',
};

function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
  href,
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {children}
      {Icon && <Icon size={size === 'lg' ? 19 : 17} strokeWidth={2.2} />}
    </>
  );

  if (href) {
    return <a href={href} className={classes} {...props}>{content}</a>;
  }

  return <button type={type} className={classes} {...props}>{content}</button>;
}

export function ArrowButton(props) {
  return <Button icon={ArrowUpRight} {...props} />;
}

export default Button;
