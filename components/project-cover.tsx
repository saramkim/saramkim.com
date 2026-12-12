import Image from 'next/image';

export function ProjectCover({ slug }: { slug: string }) {
  return (
    <div className={`project-cover cover-${slug}`}>
      <Image src={`/illustrations/${slug}.webp`} alt='' fill />
    </div>
  );
}
