import NextLink from 'next/link';

export interface LinkProps {
  href: string;
  as?: string;
  children?: React.ReactNode;
}

export function Link({ href, as, children }: LinkProps) {
  return (
    <NextLink href={href} as={as}>
      {children ?? 'Link'}
    </NextLink>
  );
}