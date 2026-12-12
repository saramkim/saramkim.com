import Image from 'next/image';

export function Wordmark() {
  return (
    <span className='wordmark'>
      <BrandIcon />
      <Image src='/brand/wordmark.svg' alt='saramkim' width={122} height={21} className='brand-light' />
    </span>
  );
}

export function BrandIcon() {
  return <Image src='/brand/icon.svg' alt='' width={112} height={96} className='brand-cat' />;
}
