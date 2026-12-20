export default function CollectivePhoto({ hero = false }: { hero?: boolean }) {
  return (
    <picture>
      {hero && (
        <source
          media="(max-width: 600px)"
          srcSet="/images/association/collectif-breton-mobile.webp"
        />
      )}
      <img
        className="collective-photo"
        src="/images/association/collectif-breton-1280.webp"
        srcSet="/images/association/collectif-breton-640.webp 640w, /images/association/collectif-breton-1280.webp 1280w, /images/association/collectif-breton-1920.webp 1920w"
        sizes={hero ? '(min-width: 900px) 65vw, 100vw' : '(min-width: 900px) 50vw, 100vw'}
        width="1920"
        height="1280"
        alt="Un collectif réuni autour du drapeau breton lors d’une rencontre JCI"
        loading={hero ? 'eager' : 'lazy'}
        fetchPriority={hero ? 'high' : 'auto'}
      />
    </picture>
  );
}
